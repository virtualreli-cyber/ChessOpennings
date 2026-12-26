import { Chess } from 'chess.js';
import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sfPath = path.join(rootDir, 'node_modules/stockfish/bin/stockfish-19-lite-single.js');

const DEPTH = Number(process.argv[2] || 14);
const WORKERS = Math.min(8, Math.max(2, os.cpus().length - 2));

function extractAll180Lines() {
  const lines = [];

  // 1. 7 manual Caro-Kann lines
  for (const rel of [
    'src/data/openings/caroKannAdvance.ts',
    'src/data/openings/caroKannClassical.ts',
    'src/data/openings/caroKannSystems.ts',
  ]) {
    const text = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    const matches = [
      ...text.matchAll(
        /id:\s*'(ck-[^']+)',\s*\n\s*repertoireId:\s*'caro-kann',[\s\S]*?shortName:\s*'([^']+)'[\s\S]*?plies:\s*\[([\s\S]*?)\],\s*chunks:/g,
      ),
    ];
    for (const m of matches) {
      const plies = [...m[3].matchAll(/san:\s*'([^']+)'[\s\S]*?evalCp:\s*(-?\d+)/g)].map((p) => ({
        san: p[1],
        evalCp: Number(p[2]),
      }));
      lines.push({ id: m[1], source: rel, shortName: m[2], plies });
    }
  }

  // 2. 53 verified53.json lines
  const v53 = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/data/openings/verified53.json'), 'utf8'),
  );
  for (const [id, obj] of Object.entries(v53)) {
    lines.push({
      id,
      source: 'src/data/openings/verified53.json',
      shortName: obj.opening || id,
      plies: obj.plies.map((p) => ({ san: p.san, evalCp: Number(p.evalCp) })),
    });
  }

  // 3. 120 extraWhiteOpenings.ts + extraBlackOpenings.ts lines
  for (const rel of [
    'src/data/openings/extraWhiteOpenings.ts',
    'src/data/openings/extraBlackOpenings.ts',
  ]) {
    const text = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    // Match both `verifiedMoves: [{ san: '...', evalCp: 10 }, ...]` AND `verifiedMoves: mv([['d4', 25], ...])`
    const blocks = [
      ...text.matchAll(
        /id:\s*'([^']+)',\s*\n\s*repertoireId:\s*'([^']+)',[\s\S]*?shortName:\s*'([^']+)'[\s\S]*?verifiedMoves:\s*(?:mv\(\[([\s\S]*?)\]\)|\[([\s\S]*?)\]),/g,
      ),
    ];
    for (const b of blocks) {
      const inner = b[4] ?? b[5] ?? '';
      let plies = [...inner.matchAll(/san:\s*'([^']+)'\s*,\s*evalCp:\s*(-?\d+)/g)].map((p) => ({
        san: p[1],
        evalCp: Number(p[2]),
      }));
      if (plies.length === 0) {
        plies = [...inner.matchAll(/\['([^']+)'\s*,\s*(-?\d+)\]/g)].map((p) => ({
          san: p[1],
          evalCp: Number(p[2]),
        }));
      }
      if (plies.length === 0) throw new Error(`0 plies parsed for ${b[1]} in ${rel}`);
      lines.push({ id: b[1], source: rel, shortName: b[3], repertoireId: b[2], plies });
    }
  }

  return lines;
}

function createStockfishWorker() {
  const sf = spawn('node', [sfPath]);
  let buf = '';
  let resolver = null;
  let lastCp = 0;
  let bestMove = '';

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
      if (row === 'readyok' && resolver) {
        const fn = resolver;
        resolver = null;
        fn({ ready: true });
      } else if (row.startsWith('bestmove ') && resolver) {
        bestMove = row.split(' ')[1] || '';
        const fn = resolver;
        resolver = null;
        fn({ cp: lastCp, bestMove });
      }
    }
  });

  const send = (cmd) => sf.stdin.write(`${cmd}\n`);
  const waitReady = () => new Promise((r) => { resolver = r; send('isready'); });
  const init = async () => {
    send('uci');
    await waitReady();
    send('setoption name Hash value 32');
    await waitReady();
  };
  const evalFen = async (fen, depth) => {
    lastCp = 0;
    bestMove = '';
    send(`position fen ${fen}`);
    const res = await new Promise((r) => {
      resolver = r;
      send(`go depth ${depth}`);
    });
    const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
    return { evalCp: res.cp * sign, bestMove: res.bestMove };
  };
  const close = () => {
    send('quit');
    sf.kill();
  };

  return { init, evalFen, close };
}

const lines = extractAll180Lines();
console.log(`Loaded ${lines.length} opening lines. Collecting unique FENs...`);

const uniqueFens = new Map(); // normKey -> fullFen
const linePositions = [];

for (const line of lines) {
  const chess = new Chess();
  const fens = [];
  for (const p of line.plies) {
    const mv = chess.move(p.san);
    if (!mv) throw new Error(`Illegal SAN ${p.san} in ${line.id}`);
    const fen = chess.fen();
    const key = fen.split(' ').slice(0, 4).join(' ');
    if (!uniqueFens.has(key)) uniqueFens.set(key, fen);
    fens.push({ san: p.san, storedCp: p.evalCp, key, fen });
  }
  linePositions.push({ ...line, fens });
}

const keys = [...uniqueFens.keys()];
console.log(`Unique positions to evaluate with Stockfish 19 NNUE (depth ${DEPTH}, ${WORKERS} workers): ${keys.length}`);

const workers = Array.from({ length: WORKERS }, () => createStockfishWorker());
await Promise.all(workers.map((w) => w.init()));

const evalResults = new Map();
let cursor = 0;
const startMs = Date.now();

await Promise.all(
  workers.map(async (w) => {
    while (true) {
      const idx = cursor++;
      if (idx >= keys.length) break;
      const key = keys[idx];
      const fen = uniqueFens.get(key);
      const res = await w.evalFen(fen, DEPTH);
      evalResults.set(key, res);
      if ((idx + 1) % 250 === 0 || idx + 1 === keys.length) {
        const sec = ((Date.now() - startMs) / 1000).toFixed(1);
        console.log(`  Progress: ${idx + 1}/${keys.length} (${sec}s)`);
      }
    }
  }),
);

workers.forEach((w) => w.close());

// Analyze discrepancies & tactical drops
const reportLines = [];
let totalAbsDiff = 0;
let totalPlies = 0;
let largeEvalMismatch = 0;
const blunders = [];

for (const line of linePositions) {
  let prevCp = 25;
  const lineIssues = [];
  const updatedPlies = [];

  for (let i = 0; i < line.fens.length; i++) {
    const item = line.fens[i];
    const sf = evalResults.get(item.key);
    const diff = Math.abs(item.storedCp - sf.evalCp);
    totalAbsDiff += diff;
    totalPlies += 1;
    if (diff >= 80) largeEvalMismatch += 1;

    const mover = i % 2 === 0 ? 'w' : 'b';
    const drop = mover === 'w' ? prevCp - sf.evalCp : sf.evalCp - prevCp;
    if (drop >= 110) {
      const issue = {
        lineId: line.id,
        source: line.source,
        shortName: line.shortName,
        ply: i + 1,
        moveLabel: `${Math.floor(i / 2) + 1}${mover === 'w' ? '.' : '...'}${item.san}`,
        prevCp,
        afterCp: sf.evalCp,
        drop,
        storedCp: item.storedCp,
        bestReplyFromPrev: sf.bestMove,
      };
      lineIssues.push(issue);
      blunders.push(issue);
    }

    updatedPlies.push({ san: item.san, evalCp: sf.evalCp, oldEvalCp: item.storedCp });
    prevCp = sf.evalCp;
  }

  reportLines.push({
    id: line.id,
    source: line.source,
    shortName: line.shortName,
    finalStoredCp: line.fens[line.fens.length - 1].storedCp,
    finalSf19Cp: prevCp,
    issues: lineIssues,
    plies: updatedPlies,
  });
}

const outPath = path.join(rootDir, 'scripts/sf19-audit-report.json');
fs.writeFileSync(
  outPath,
  JSON.stringify(
    {
      depth: DEPTH,
      totalLines: lines.length,
      totalPlies,
      uniquePositions: keys.length,
      meanAbsEvalDiffCp: Number((totalAbsDiff / totalPlies).toFixed(1)),
      pliesWithMismatchOver80Cp: largeEvalMismatch,
      severeDropsOver140Cp: blunders.length,
      blunders,
      lines: reportLines,
    },
    null,
    2,
  ),
);

console.log('\n=== STOCKFISH 19 NNUE AUDIT SUMMARY ===');
console.log(`Lines audited: ${lines.length} (${totalPlies} plies, ${keys.length} unique FENs)`);
console.log(`Mean |stored - SF19| diff: ${(totalAbsDiff / totalPlies).toFixed(1)} cp`);
console.log(`Plies with >=80cp mismatch vs SF19: ${largeEvalMismatch}/${totalPlies}`);
console.log(`Moves with >=140cp eval drop: ${blunders.length}`);
for (const b of blunders.slice(0, 40)) {
  console.log(
    `  [DROP ${b.drop}cp] ${b.lineId.padEnd(26)} ${b.moveLabel.padEnd(10)} (${(b.prevCp / 100).toFixed(2)} -> ${(b.afterCp / 100).toFixed(2)})`,
  );
}
if (blunders.length > 40) console.log(`  ... and ${blunders.length - 40} more (see scripts/sf19-audit-report.json)`);
