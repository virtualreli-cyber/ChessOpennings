import { Chess } from 'chess.js';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

/**
 * Extracts all `san: '...'` move arrays per OpeningLine from src/data/openings/*.ts
 * and verifies every position deterministically with chess.js + Stockfish 19 NNUE.
 */
function loadLinesFromSource() {
  const files = [
    'src/data/openings/caroKannAdvance.ts',
    'src/data/openings/caroKannClassical.ts',
    'src/data/openings/caroKannSystems.ts',
  ];

  const lines = [];
  for (const rel of files) {
    const text = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    const idMatches = [...text.matchAll(/id:\s*'(ck-[^']+)',\s*\n\s*repertoireId:\s*'caro-kann',[\s\S]*?name:\s*'([^']+)'[\s\S]*?plies:\s*\[([\s\S]*?)\],\s*chunks:/g)];
    for (const m of idMatches) {
      const id = m[1];
      const name = m[2];
      const pliesBlock = m[3];
      const sans = [...pliesBlock.matchAll(/san:\s*'([^']+)'/g)].map((s) => s[1]);
      lines.push({ id, name, sans });
    }
  }
  return lines;
}

const lines = loadLinesFromSource();
if (lines.length !== 7) {
  console.error(`Expected 7 Caro-Kann lines, found ${lines.length}`);
  process.exit(1);
}

const sfPath = path.join(rootDir, 'node_modules/stockfish/bin/stockfish-19-lite-single.js');
const sf = spawn('node', [sfPath]);

let buffer = '';
let resolver = null;
let lastScore = 0;

sf.stdout.on('data', (chunk) => {
  buffer += chunk.toString();
  const rows = buffer.split('\n');
  buffer = rows.pop();
  for (const row of rows) {
    if (row.startsWith('info ') && row.includes(' score ')) {
      const cp = row.match(/score cp (-?\d+)/);
      const mt = row.match(/score mate (-?\d+)/);
      if (mt) lastScore = Number(mt[1]) > 0 ? 9999 : -9999;
      else if (cp) lastScore = Number(cp[1]);
    }
    if ((row === 'readyok' || row.startsWith('bestmove ')) && resolver) {
      const fn = resolver;
      resolver = null;
      fn(lastScore);
    }
  }
});

const send = (s) => sf.stdin.write(`${s}\n`);
const waitReady = () => new Promise((r) => { resolver = r; send('isready'); });
async function evalFen(fen, depth = 13) {
  lastScore = 0;
  send(`position fen ${fen}`);
  const raw = await new Promise((r) => { resolver = r; send(`go depth ${depth}`); });
  const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
  return raw * sign;
}

send('uci');
await waitReady();

let totalBlunders = 0;
for (const line of lines) {
  const chess = new Chess();
  let prev = 25;
  const issues = [];
  for (let i = 0; i < line.sans.length; i++) {
    const mv = chess.move(line.sans[i]);
    if (!mv) {
      console.error(`ILLEGAL MOVE in ${line.id} ply ${i + 1}: ${line.sans[i]}`);
      process.exit(1);
    }
    const cp = await evalFen(chess.fen(), 13);
    const mover = i % 2 === 0 ? 'w' : 'b';
    const drop = mover === 'w' ? prev - cp : cp - prev;
    if (drop > 150) {
      issues.push(`${Math.floor(i / 2) + 1}${mover === 'w' ? '.' : '...'}${line.sans[i]} (drop ${drop}cp)`);
      totalBlunders += 1;
    }
    prev = cp;
  }
  console.log(`✓ ${line.id.padEnd(24)} | ${line.sans.length} plies | final ${(prev / 100).toFixed(2)} | blunders: ${issues.length}`);
}

send('quit');
sf.kill();

if (totalBlunders > 0) {
  console.error(`Audit failed with ${totalBlunders} severe drops!`);
  process.exit(1);
}
console.log('\nALL 7 CARO-KANN LINES PASSED STOCKFISH 19 NNUE AUDIT (0 BLUNDERS).');
