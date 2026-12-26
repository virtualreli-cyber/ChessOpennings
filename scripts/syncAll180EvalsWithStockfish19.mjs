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
        fn(lastCp);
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
    send(`position fen ${fen}`);
    const raw = await new Promise((r) => {
      resolver = r;
      send(`go depth ${depth}`);
    });
    const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
    return raw * sign;
  };
  const close = () => {
    send('quit');
    sf.kill();
  };

  return { init, evalFen, close };
}

// Collect ALL unique FENs across every opening source file
const uniqueFens = new Map();
const collectFromSans = (sans, id) => {
  const chess = new Chess();
  const keys = [];
  for (const san of sans) {
    const mv = chess.move(san);
    if (!mv) throw new Error(`Illegal SAN "${san}" in ${id}`);
    const fen = chess.fen();
    const key = fen.split(' ').slice(0, 4).join(' ');
    if (!uniqueFens.has(key)) uniqueFens.set(key, fen);
    keys.push(key);
  }
  return keys;
};

// 1. verified53.json
const v53Path = path.join(rootDir, 'src/data/openings/verified53.json');
const v53 = JSON.parse(fs.readFileSync(v53Path, 'utf8'));
for (const [id, obj] of Object.entries(v53)) {
  collectFromSans(obj.plies.map((p) => p.san), id);
}

// 2. Manual Caro-Kann TS files
const ckFiles = [
  'src/data/openings/caroKannAdvance.ts',
  'src/data/openings/caroKannClassical.ts',
  'src/data/openings/caroKannSystems.ts',
];
for (const rel of ckFiles) {
  const txt = fs.readFileSync(path.join(rootDir, rel), 'utf8');
  for (const m of txt.matchAll(/id:\s*'(ck-[^']+)'[\s\S]*?plies:\s*\[([\s\S]*?)\],\s*chunks:/g)) {
    const sans = [...m[2].matchAll(/san:\s*'([^']+)'/g)].map((x) => x[1]);
    collectFromSans(sans, m[1]);
  }
}

// 3. Extra White & Black TS files
const extraFiles = [
  'src/data/openings/extraWhiteOpenings.ts',
  'src/data/openings/extraBlackOpenings.ts',
];
for (const rel of extraFiles) {
  const txt = fs.readFileSync(path.join(rootDir, rel), 'utf8');
  for (const b of txt.matchAll(
    /id:\s*'([^']+)'[\s\S]*?verifiedMoves:\s*(?:mv\(\[([\s\S]*?)\]\)|\[([\s\S]*?)\]),/g,
  )) {
    const inner = b[2] ?? b[3] ?? '';
    let sans = [...inner.matchAll(/san:\s*'([^']+)'/g)].map((x) => x[1]);
    if (sans.length === 0) sans = [...inner.matchAll(/\['([^']+)'\s*,\s*-?\d+\]/g)].map((x) => x[1]);
    collectFromSans(sans, b[1]);
  }
}

const keys = [...uniqueFens.keys()];
console.log(`Evaluating ${keys.length} unique FENs across 180 lines with Stockfish 19 NNUE (depth ${DEPTH}, ${WORKERS} workers)...`);

const workers = Array.from({ length: WORKERS }, () => createStockfishWorker());
await Promise.all(workers.map((w) => w.init()));

const evalMap = new Map();
let cursor = 0;
const t0 = Date.now();
await Promise.all(
  workers.map(async (w) => {
    while (true) {
      const idx = cursor++;
      if (idx >= keys.length) break;
      const key = keys[idx];
      const cp = await w.evalFen(uniqueFens.get(key), DEPTH);
      evalMap.set(key, cp);
      if ((idx + 1) % 300 === 0 || idx + 1 === keys.length) {
        console.log(`  ${idx + 1}/${keys.length} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    }
  }),
);
workers.forEach((w) => w.close());

// Helper to compute SF19 eval array for a list of SANs
const getEvals = (sans) => {
  const chess = new Chess();
  return sans.map((san) => {
    chess.move(san);
    const key = chess.fen().split(' ').slice(0, 4).join(' ');
    return evalMap.get(key);
  });
};

let updatedPliesTotal = 0;

// Update 1: verified53.json
for (const obj of Object.values(v53)) {
  const evals = getEvals(obj.plies.map((p) => p.san));
  obj.plies.forEach((p, idx) => {
    p.evalCp = evals[idx];
    updatedPliesTotal++;
  });
}
fs.writeFileSync(v53Path, JSON.stringify(v53, null, 2) + '\n');

// Update 2: Caro-Kann manual TS files
for (const rel of ckFiles) {
  const fullPath = path.join(rootDir, rel);
  const txt = fs.readFileSync(fullPath, 'utf8');
  const next = txt.replace(
    /(id:\s*'ck-[^']+'[\s\S]*?plies:\s*\[)([\s\S]*?)(\],\s*chunks:)/g,
    (_, head, pliesBlock, tail) => {
      const sans = [...pliesBlock.matchAll(/san:\s*'([^']+)'/g)].map((x) => x[1]);
      const evals = getEvals(sans);
      let idx = 0;
      const newBlock = pliesBlock.replace(
        /(san:\s*'[^']+',\s*\n\s*evalCp:\s*)(-?\d+)/g,
        (__, pre) => {
          const val = evals[idx++];
          updatedPliesTotal++;
          return `${pre}${val}`;
        },
      );
      return `${head}${newBlock}${tail}`;
    },
  );
  fs.writeFileSync(fullPath, next);
}

// Update 3: extraWhiteOpenings.ts & extraBlackOpenings.ts
for (const rel of extraFiles) {
  const fullPath = path.join(rootDir, rel);
  const txt = fs.readFileSync(fullPath, 'utf8');
  const next = txt.replace(
    /(verifiedMoves:\s*)(mv\(\[[\s\S]*?\]\)|\[[\s\S]*?\])(,)/g,
    (_, head, body, tail) => {
      const isObj = body.includes("san:");
      const sans = isObj
        ? [...body.matchAll(/san:\s*'([^']+)'/g)].map((x) => x[1])
        : [...body.matchAll(/\['([^']+)'\s*,\s*-?\d+\]/g)].map((x) => x[1]);
      if (sans.length === 0) return `${head}${body}${tail}`;
      const evals = getEvals(sans);
      let idx = 0;
      const newBody = isObj
        ? body.replace(/(san:\s*'[^']+'\s*,\s*evalCp:\s*)(-?\d+)/g, (__, pre) => {
            updatedPliesTotal++;
            return `${pre}${evals[idx++]}`;
          })
        : body.replace(/(\['[^']+'\s*,\s*)(-?\d+)(\])/g, (__, pre, _old, suf) => {
            updatedPliesTotal++;
            return `${pre}${evals[idx++]}${suf}`;
          });
      return `${head}${newBody}${tail}`;
    },
  );
  fs.writeFileSync(fullPath, next);
}

console.log(`\n✓ Synchronized ALL ${updatedPliesTotal} opening plies across 180 lines with Stockfish 19 NNUE (depth ${DEPTH})!`);
