import { Chess } from 'chess.js';
import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sfPath = path.join(rootDir, 'node_modules/stockfish/bin/stockfish-19-lite-single.js');

const TARGET_PLIES = 26;
const EVAL_DEPTH = Number(process.argv[2] || 13);
const MASTERS_MIN_GAMES = 5;
const MAX_DROP_CP = 65;
const WORKERS = Math.min(6, Math.max(2, os.cpus().length - 2));
const MASTERS_MIN_GAP_MS = 100;

const TARGET_FILES = [
  'src/data/openings/extraWhiteOpenings.ts',
  'src/data/openings/extraBlackOpenings.ts',
  'src/data/openings/newPdfOpenings.ts',
];

function normFen(fen) {
  return fen.split(' ').slice(0, 4).join(' ');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// ============================================================================
// Stockfish 19 Worker Pool
// ============================================================================
function createStockfishWorker() {
  const sf = spawn('node', [sfPath]);
  let buf = '';
  let resolver = null;
  let lastCp = 0;

  sf.stdout.on('data', (chunk) => {
    buf += chunk.toString();
    const rows = buf.split('\n');
    buf = rows.pop();
    for (const row of rows) {
      if (row.startsWith('info ') && row.includes(' score ')) {
        const cp = row.match(/score cp (-?\d+)/);
        const mt = row.match(/score mate (-?\d+)/);
        if (mt) lastCp = Number(mt[1]) > 0 ? 9999 : -9999;
        else if (cp) lastCp = Number(cp[1]);
      }
      if ((row === 'readyok' || row.startsWith('bestmove ')) && resolver) {
        const fn = resolver;
        resolver = null;
        const bestMove = row.startsWith('bestmove ') ? row.split(/\s+/)[1] : '';
        fn({ rawCp: lastCp, bestMove });
      }
    }
  });

  const send = (cmd) => sf.stdin.write(`${cmd}\n`);
  const waitReady = () =>
    new Promise((r) => {
      resolver = r;
      send('isready');
    });

  return {
    async init() {
      send('uci');
      await waitReady();
      send('setoption name Hash value 32');
      await waitReady();
    },
    async analyze(fen, depth) {
      lastCp = 0;
      send(`position fen ${fen}`);
      const res = await new Promise((r) => {
        resolver = r;
        send(`go depth ${depth}`);
      });
      const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
      return { cpWhite: res.rawCp * sign, bestUci: res.bestMove };
    },
    close() {
      try {
        send('quit');
      } catch {
        // ignore
      }
      sf.kill();
    },
  };
}

class StockfishPool {
  constructor(size) {
    this.size = size;
    this.workers = [];
    this.idle = [];
    this.queue = [];
    this.cache = new Map();
  }

  async init() {
    for (let i = 0; i < this.size; i++) {
      const w = createStockfishWorker();
      await w.init();
      this.workers.push(w);
      this.idle.push(w);
    }
  }

  async analyze(fen, depth = EVAL_DEPTH) {
    const key = `${normFen(fen)}|d${depth}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const p = (async () => {
      const w = await this._acquire();
      try {
        return await w.analyze(fen, depth);
      } finally {
        this._release(w);
      }
    })();
    this.cache.set(key, p);
    return p;
  }

  _acquire() {
    if (this.idle.length > 0) return Promise.resolve(this.idle.pop());
    return new Promise((r) => this.queue.push(r));
  }

  _release(w) {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next(w);
    } else {
      this.idle.push(w);
    }
  }

  close() {
    for (const w of this.workers) w.close();
  }
}

// ============================================================================
// Polite Lichess Masters Explorer API Client with Cache & 429 Backoff
// ============================================================================
const mastersCache = new Map();
let lastMastersFetchAt = 0;
let mastersCooldownUntil = 0;
let consecutive429 = 0;
let mastersRequests = 0;
let mastersHits = 0;
let mastersSkippedCooldown = 0;

async function queryMasters(fen) {
  const key = normFen(fen);
  if (mastersCache.has(key)) return mastersCache.get(key);

  const now = Date.now();
  if (now < mastersCooldownUntil) {
    mastersSkippedCooldown += 1;
    return [];
  }

  const waitMs = Math.max(0, lastMastersFetchAt + MASTERS_MIN_GAP_MS - now);
  if (waitMs > 0) await sleep(waitMs);
  lastMastersFetchAt = Date.now();
  mastersRequests += 1;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const url = `https://explorer.lichess.ovh/masters?fen=${encodeURIComponent(fen)}&topGames=0&moves=5`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);

    if (res.status === 429) {
      consecutive429 += 1;
      const cooldownMs = Math.min(60000, 15000 * consecutive429);
      mastersCooldownUntil = Date.now() + cooldownMs;
      console.log(`  [Masters 429] cooldown ${cooldownMs / 1000}s`);
      return [];
    }
    if (!res.ok) {
      mastersCache.set(key, []);
      return [];
    }
    consecutive429 = 0;
    const data = await res.json();
    const moves = (data.moves || [])
      .map((m) => ({
        san: m.san,
        uci: m.uci,
        games: (m.white || 0) + (m.draws || 0) + (m.black || 0),
      }))
      .filter((m) => m.games >= MASTERS_MIN_GAMES)
      .slice(0, 3);
    if (moves.length > 0) mastersHits += 1;
    mastersCache.set(key, moves);
    return moves;
  } catch {
    mastersCache.set(key, []);
    return [];
  }
}

// ============================================================================
// Source File Parser & Formatter
// ============================================================================
function parseMoveEntries(inner, isMvFormat) {
  const entries = [];
  if (isMvFormat) {
    for (const m of inner.matchAll(/\['([^']+)'\s*,\s*(-?\d+)\]/g)) {
      entries.push({ san: m[1], evalCp: Number(m[2]) });
    }
  } else {
    for (const m of inner.matchAll(/\{\s*san:\s*'([^']+)'\s*,\s*evalCp:\s*(-?\d+)\s*\}/g)) {
      entries.push({ san: m[1], evalCp: Number(m[2]) });
    }
  }
  return entries;
}

function formatMoveEntries(moves, isMvFormat, indent) {
  if (isMvFormat) {
    const rows = [];
    for (let i = 0; i < moves.length; i += 6) {
      const slice = moves
        .slice(i, i + 6)
        .map((m) => `['${m.san}', ${m.evalCp}]`)
        .join(', ');
      rows.push(`${indent}  ${slice},`);
    }
    return `mv([\n${rows.join('\n')}\n${indent}])`;
  }
  const rows = moves.map((m) => `${indent}  { san: '${m.san}', evalCp: ${m.evalCp} },`);
  return `[\n${rows.join('\n')}\n${indent}]`;
}

// ============================================================================
// Main Extension Pipeline
// ============================================================================
async function extendLine(lineId, initialMoves, pool) {
  const chess = new Chess();
  const seenFens = new Set([normFen(chess.fen())]);

  for (let i = 0; i < initialMoves.length; i++) {
    const mv = chess.move(initialMoves[i].san);
    if (!mv) throw new Error(`Illegal prefix move "${initialMoves[i].san}" in ${lineId} at ply ${i}`);
    seenFens.add(normFen(chess.fen()));
  }

  const moves = [...initialMoves];
  let fromMasters = 0;
  let fromStockfish = 0;

  while (moves.length < TARGET_PLIES && !chess.isGameOver()) {
    const fen = chess.fen();
    const turn = chess.turn();
    const sign = turn === 'w' ? 1 : -1;

    // Fetch Masters candidates + Stockfish evaluation in parallel
    const [mastersCands, sfCur] = await Promise.all([
      queryMasters(fen),
      pool.analyze(fen, EVAL_DEPTH),
    ]);

    let chosen = null;

    // 1. Try top Masters theory candidates verified by Stockfish 19
    if (mastersCands.length > 0) {
      for (const cand of mastersCands) {
        const probe = new Chess(fen);
        let mv = null;
        try {
          mv = probe.move(cand.san);
        } catch {
          continue;
        }
        if (!mv) continue;
        const nextFen = probe.fen();
        if (seenFens.has(normFen(nextFen))) continue;

        const sfNext = await pool.analyze(nextFen, EVAL_DEPTH);
        const dropForMover = (sfCur.cpWhite - sfNext.cpWhite) * sign;
        if (dropForMover <= MAX_DROP_CP) {
          chosen = { san: mv.san, evalCp: sfNext.cpWhite, source: 'masters', nextFen };
          break;
        }
      }
    }

    // 2. Fallback to Stockfish 19 best move
    if (!chosen) {
      const uci = sfCur.bestUci;
      if (uci && uci.length >= 4) {
        const probe = new Chess(fen);
        let mv = null;
        try {
          mv = probe.move({
            from: uci.slice(0, 2),
            to: uci.slice(2, 4),
            promotion: uci.length === 5 ? uci[4] : undefined,
          });
        } catch {
          mv = null;
        }
        if (mv) {
          const nextFen = probe.fen();
          if (!seenFens.has(normFen(nextFen))) {
            chosen = { san: mv.san, evalCp: sfCur.cpWhite, source: 'stockfish', nextFen };
          }
        }
      }
    }

    // 3. Last resort if SF best move repeated a prior position: pick any best non-repeating legal move
    if (!chosen) {
      const legals = chess.moves({ verbose: true });
      let bestAlt = null;
      for (const lm of legals.slice(0, 12)) {
        const probe = new Chess(fen);
        const mv = probe.move(lm.san);
        if (!mv) continue;
        const nextFen = probe.fen();
        if (seenFens.has(normFen(nextFen))) continue;
        const sfNext = await pool.analyze(nextFen, Math.max(10, EVAL_DEPTH - 2));
        const scoreForMover = sfNext.cpWhite * sign;
        if (!bestAlt || scoreForMover > bestAlt.scoreForMover) {
          bestAlt = { san: mv.san, evalCp: sfNext.cpWhite, scoreForMover, nextFen };
        }
      }
      if (!bestAlt) break;
      chosen = { san: bestAlt.san, evalCp: bestAlt.evalCp, source: 'stockfish', nextFen: bestAlt.nextFen };
    }

    chess.move(chosen.san);
    seenFens.add(normFen(chess.fen()));
    moves.push({ san: chosen.san, evalCp: chosen.evalCp });
    if (chosen.source === 'masters') fromMasters += 1;
    else fromStockfish += 1;
  }

  return { moves, fromMasters, fromStockfish };
}

async function main() {
  const started = Date.now();
  const pool = new StockfishPool(WORKERS);
  console.log(`Initializing ${WORKERS} Stockfish 19 workers (depth ${EVAL_DEPTH}, target ${TARGET_PLIES} plies)...`);
  await pool.init();

  let totalLinesExtended = 0;
  let totalPliesAdded = 0;
  let totalMastersPlies = 0;
  let totalSfPlies = 0;
  const shortAfter = [];

  // Process all 3 files
  for (const rel of TARGET_FILES) {
    const abs = path.join(rootDir, rel);
    const original = fs.readFileSync(abs, 'utf8');
    console.log(`\nProcessing ${rel}...`);

    // Match each blueprint block with its id and verifiedMoves section
    const regex = /(id:\s*'([^']+)'[\s\S]*?([ \t]*)verifiedMoves:\s*)(mv\(\[([\s\S]*?)\]\)|\[([\s\S]*?)\])(,)/g;
    const matches = [...original.matchAll(regex)];
    console.log(`  Found ${matches.length} blueprints`);

    let updated = '';
    let cursor = 0;

    for (let idx = 0; idx < matches.length; idx++) {
      const m = matches[idx];
      const fullMatchStart = m.index;
      const prefix = m[1];
      const lineId = m[2];
      const indent = m[3];
      const isMvFormat = m[5] !== undefined;
      const inner = isMvFormat ? m[5] : m[6];
      const trailingComma = m[7];

      const existing = parseMoveEntries(inner, isMvFormat);
      if (existing.length === 0) {
        throw new Error(`Could not parse verifiedMoves for ${lineId} in ${rel}`);
      }

      if (existing.length >= TARGET_PLIES) {
        continue;
      }

      const res = await extendLine(lineId, existing, pool);
      const added = res.moves.length - existing.length;
      totalLinesExtended += 1;
      totalPliesAdded += added;
      totalMastersPlies += res.fromMasters;
      totalSfPlies += res.fromStockfish;
      if (res.moves.length < 22) {
        shortAfter.push({ id: lineId, len: res.moves.length });
      }

      const formatted = formatMoveEntries(res.moves, isMvFormat, indent);
      updated += original.slice(cursor, fullMatchStart) + prefix + formatted + trailingComma;
      cursor = fullMatchStart + m[0].length;

      if ((idx + 1) % 10 === 0 || idx === matches.length - 1) {
        console.log(
          `  [${idx + 1}/${matches.length}] ${lineId}: ${existing.length} -> ${res.moves.length} plies (Masters +${res.fromMasters}, SF +${res.fromStockfish})`,
        );
      }
    }

    updated += original.slice(cursor);
    fs.writeFileSync(abs, updated, 'utf8');
    console.log(`  Saved ${rel}`);
  }

  pool.close();
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log('\n========================================');
  console.log(`DONE in ${secs}s`);
  console.log(`Lines extended: ${totalLinesExtended}`);
  console.log(`Plies added: ${totalPliesAdded} (Masters: ${totalMastersPlies}, Stockfish 19: ${totalSfPlies})`);
  console.log(`Masters API requests: ${mastersRequests}, hits: ${mastersHits}, cooldown skips: ${mastersSkippedCooldown}`);
  console.log(`Lines still < 22 plies: ${shortAfter.length}`, shortAfter);
  console.log('========================================');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
