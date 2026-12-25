import { Chess } from 'chess.js';
import type { MultiPvLine, PositionAnalysis } from '../types/chess';

interface PendingTask<T> {
  run: () => Promise<T>;
  resolve: (value: T) => void;
  reject: (err: unknown) => void;
}

/**
 * Deterministic queued Web Worker wrapper around Stockfish 19 NNUE (Lite Single-Threaded WASM).
 * Uses `import.meta.env.BASE_URL` so it runs identically in dev and on GitHub Pages (/ChessOpennings/).
 * Zero COOP/COEP headers required and 100% offline-ready via PWA precaching.
 */
export class StockfishService {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private lineListeners: Set<(line: string) => void> = new Set();
  private queue: PendingTask<unknown>[] = [];
  private busy = false;
  private activeSearchToken = 0;

  public async init(): Promise<void> {
    if (this.readyPromise) return this.readyPromise;

    this.readyPromise = new Promise<void>((resolve, reject) => {
      try {
        const base = import.meta.env.BASE_URL || '/';
        const workerUrl = `${base.endsWith('/') ? base : `${base}/`}engine/stockfish-19-lite-single.js`;
        const worker = new Worker(workerUrl);
        this.worker = worker;

        const onInitMessage = (ev: MessageEvent) => {
          const line = typeof ev.data === 'string' ? ev.data : String(ev.data ?? '');
          if (line === 'uciok') {
            worker.postMessage('isready');
          } else if (line === 'readyok') {
            worker.removeEventListener('message', onInitMessage);
            worker.addEventListener('message', this.handleWorkerMessage);
            resolve();
          }
        };

        worker.addEventListener('message', onInitMessage);
        worker.addEventListener('error', (err) => {
          this.readyPromise = null;
          reject(new Error(`Error iniciando Stockfish 19 WASM: ${err.message}`));
        });

        worker.postMessage('uci');
      } catch (err) {
        this.readyPromise = null;
        reject(err);
      }
    });

    return this.readyPromise;
  }

  private handleWorkerMessage = (ev: MessageEvent) => {
    const line = typeof ev.data === 'string' ? ev.data : String(ev.data ?? '');
    for (const listener of this.lineListeners) {
      listener(line);
    }
  };

  private send(cmd: string) {
    this.worker?.postMessage(cmd);
  }

  private enqueue<T>(run: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      this.queue.push({
        run: run as () => Promise<unknown>,
        resolve: resolve as (v: unknown) => void,
        reject,
      });
      void this.drain();
    });
  }

  private async drain() {
    if (this.busy) return;
    this.busy = true;
    while (this.queue.length > 0) {
      const task = this.queue.shift()!;
      try {
        const result = await task.run();
        task.resolve(result);
      } catch (err) {
        task.reject(err);
      }
    }
    this.busy = false;
  }

  private waitForReady(): Promise<void> {
    return new Promise((resolve) => {
      const listener = (line: string) => {
        if (line === 'readyok') {
          this.lineListeners.delete(listener);
          resolve();
        }
      };
      this.lineListeners.add(listener);
      this.send('isready');
    });
  }

  public stopCurrent(): void {
    this.activeSearchToken += 1;
    this.send('stop');
  }

  /**
   * Full-strength Stockfish 19 MultiPV analysis of any FEN, normalized to White's perspective.
   * Supports optional streaming `onProgress` callback for responsive live UI updates.
   */
  public analyzePosition(
    fen: string,
    options: {
      depth?: number;
      multiPv?: number;
      movetimeMs?: number;
      onProgress?: (partial: PositionAnalysis) => void;
    } = {},
  ): Promise<PositionAnalysis> {
    const depth = options.depth ?? 16;
    const multiPv = options.multiPv ?? 3;
    const movetimeMs = options.movetimeMs;
    const myToken = ++this.activeSearchToken;

    // Immediately interrupt any previous search so new board clicks feel instantaneous
    this.send('stop');

    return this.enqueue(async () => {
      await this.init();

      const chess = new Chess(fen);
      if (chess.isGameOver()) {
        const isMate = chess.isCheckmate();
        const turn = chess.turn();
        return {
          fen,
          depth: 0,
          scoreCp: isMate ? (turn === 'w' ? -10000 : 10000) : 0,
          mate: isMate ? (turn === 'w' ? -0 : 0) : null,
          bestMove: '',
          lines: [],
        };
      }

      // If superseded before even starting, skip cleanly
      if (myToken !== this.activeSearchToken) {
        return { fen, depth: 0, scoreCp: 0, mate: null, bestMove: '', lines: [] };
      }

      const sideToMove = fen.split(' ')[1] === 'b' ? 'b' : 'w';
      const sign: 1 | -1 = sideToMove === 'w' ? 1 : -1;

      this.send('setoption name UCI_LimitStrength value false');
      this.send('setoption name Skill Level value 20');
      this.send(`setoption name MultiPV value ${multiPv}`);
      await this.waitForReady();

      const linesByPv = new Map<number, MultiPvLine>();
      let maxDepth = 0;
      let lastProgressDepth = 0;

      const bestMove = await new Promise<string>((resolve) => {
        const listener = (line: string) => {
          if (line.startsWith('info ') && line.includes(' pv ')) {
            const parsed = parseInfoLine(line, sign);
            if (parsed) {
              const existing = linesByPv.get(parsed.multipv);
              if (!existing || parsed.depth >= existing.depth) {
                linesByPv.set(parsed.multipv, parsed);
              }
              if (parsed.depth > maxDepth) maxDepth = parsed.depth;

              if (
                options.onProgress &&
                myToken === this.activeSearchToken &&
                parsed.multipv === 1 &&
                parsed.depth >= 6 &&
                parsed.depth > lastProgressDepth
              ) {
                lastProgressDepth = parsed.depth;
                const sorted = Array.from(linesByPv.values()).sort((a, b) => a.multipv - b.multipv);
                const top = sorted[0];
                if (top) {
                  options.onProgress({
                    fen,
                    depth: top.depth,
                    scoreCp: top.scoreCp,
                    mate: top.mate,
                    bestMove: top.pv[0] ?? '',
                    lines: sorted,
                  });
                }
              }
            }
          } else if (line.startsWith('bestmove ')) {
            this.lineListeners.delete(listener);
            const mv = line.split(/\s+/)[1] ?? '';
            resolve(mv === '(none)' ? '' : mv);
          }
        };

        this.lineListeners.add(listener);
        this.send(`position fen ${fen}`);
        if (movetimeMs) {
          this.send(`go movetime ${movetimeMs}`);
        } else {
          this.send(`go depth ${depth}`);
        }
      });

      const lines = Array.from(linesByPv.values()).sort((a, b) => a.multipv - b.multipv);
      const top = lines[0];

      return {
        fen,
        depth: top?.depth ?? maxDepth,
        scoreCp: top?.scoreCp ?? 0,
        mate: top?.mate ?? null,
        bestMove: bestMove || top?.pv[0] || '',
        lines,
      };
    });
  }

  /**
   * Selects a legal bot move calibrated to targetElo (1000 - 2500) using Stockfish 19.
   */
  public chooseBotMove(fen: string, targetElo: number): Promise<string> {
    return this.enqueue(async () => {
      await this.init();

      const chess = new Chess(fen);
      const legalMoves = chess.moves({ verbose: true });
      if (legalMoves.length === 0) return '';
      if (legalMoves.length === 1) {
        const m = legalMoves[0];
        return `${m.from}${m.to}${m.promotion ?? ''}`;
      }

      const clamped = Math.max(1000, Math.min(2500, targetElo));

      if (clamped >= 1320) {
        this.send('setoption name MultiPV value 1');
        this.send('setoption name UCI_LimitStrength value true');
        this.send(`setoption name UCI_Elo value ${clamped}`);
        await this.waitForReady();

        return new Promise<string>((resolve) => {
          const listener = (line: string) => {
            if (line.startsWith('bestmove ')) {
              this.lineListeners.delete(listener);
              const mv = line.split(/\s+/)[1] ?? '';
              resolve(mv === '(none)' ? '' : mv);
            }
          };
          this.lineListeners.add(listener);
          this.send(`position fen ${fen}`);
          this.send('go movetime 360');
        });
      }

      // 1000..1319 Elo: realistic candidate selection from MultiPV 4
      const sideToMove = fen.split(' ')[1] === 'b' ? 'b' : 'w';
      const sign: 1 | -1 = sideToMove === 'w' ? 1 : -1;

      this.send('setoption name UCI_LimitStrength value false');
      this.send('setoption name Skill Level value 3');
      this.send('setoption name MultiPV value 4');
      await this.waitForReady();

      const candidates = new Map<number, MultiPvLine>();
      const fallbackBest = await new Promise<string>((resolve) => {
        const listener = (line: string) => {
          if (line.startsWith('info ') && line.includes(' pv ')) {
            const parsed = parseInfoLine(line, sign);
            if (parsed) candidates.set(parsed.multipv, parsed);
          } else if (line.startsWith('bestmove ')) {
            this.lineListeners.delete(listener);
            const mv = line.split(/\s+/)[1] ?? '';
            resolve(mv === '(none)' ? '' : mv);
          }
        };
        this.lineListeners.add(listener);
        this.send(`position fen ${fen}`);
        this.send('go depth 7');
      });

      const sorted = Array.from(candidates.values())
        .filter((l) => l.pv.length > 0)
        .sort((a, b) => a.multipv - b.multipv);

      if (sorted.length === 0) return fallbackBest;
      const topScore = sorted[0].scoreCp * sign;
      const viable = sorted.filter((l) => topScore - l.scoreCp * sign <= 190);
      const pool = viable.length > 0 ? viable : [sorted[0]];
      const pick = Math.random() < 0.65 ? 0 : Math.floor(Math.random() * pool.length);
      return pool[pick].pv[0];
    });
  }

  public newGame(): void {
    this.send('ucinewgame');
  }
}

export function parseInfoLine(line: string, whiteSign: 1 | -1): MultiPvLine | null {
  const depthMatch = line.match(/\bdepth (\d+)/);
  if (!depthMatch) return null;
  const depth = Number(depthMatch[1]);

  const multipvMatch = line.match(/\bmultipv (\d+)/);
  const multipv = multipvMatch ? Number(multipvMatch[1]) : 1;

  const cpMatch = line.match(/\bscore cp (-?\d+)/);
  const mateMatch = line.match(/\bscore mate (-?\d+)/);

  let scoreCp = 0;
  let mate: number | null = null;

  if (mateMatch) {
    const rawMate = Number(mateMatch[1]);
    mate = rawMate * whiteSign;
    scoreCp = mate > 0 ? 10000 - Math.abs(mate) * 10 : -10000 + Math.abs(mate) * 10;
  } else if (cpMatch) {
    scoreCp = Number(cpMatch[1]) * whiteSign;
  } else {
    return null;
  }

  const pvMatch = line.match(/\bpv (.+)$/);
  if (!pvMatch) return null;

  const pv = pvMatch[1]
    .trim()
    .split(/\s+/)
    .filter((m) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m));

  if (pv.length === 0) return null;

  return { multipv, scoreCp, mate, depth, pv };
}

export const stockfish = new StockfishService();
