import { Chess } from 'chess.js';
import { formatMoveNumber, toSpanishSan } from '../engine/chessNotation';
import { buildWhatIfCacheKey, type WhatIfBranch } from '../engine/whatIfEngine';
import {
  cleanSpanglish,
  describeEvalInSpanish,
  hasEvalSignInversion,
  sanitizeGroqStepVisuals,
  type GroqNarrationResult,
  type GroqStepVisuals,
} from './groqNarratorService';
import type { PieceColor, StrategicPlans, UserCustomLine } from '../types/chess';

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const CACHE_KEY = 'chessopennings_gemini_cache_v2';
const MAX_CACHE_ENTRIES = 250;
const MODEL_DISCOVERY_TTL_MS = 10 * 60 * 1000;
const EXCLUDED_MODEL_RE = /embedding|imagen|veo|tts|audio|robotics|computer-use|aqa|vision-only|gemma/i;

const CAPTURED_PIECE_ES: Record<string, string> = {
  p: 'peón',
  n: 'caballo',
  b: 'alfil',
  r: 'torre',
  q: 'dama',
};

const PIECE_VALUE: Record<string, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
};

function computeSideMaterial(chess: Chess, color: PieceColor): number {
  let total = 0;
  for (const row of chess.board()) {
    for (const sq of row) {
      if (sq && sq.color === color) {
        total += PIECE_VALUE[sq.type] ?? 0;
      }
    }
  }
  return total;
}

function getMaterialBalanceForColor(fen: string, color: PieceColor): number {
  try {
    const chess = new Chess(fen);
    const opp: PieceColor = color === 'w' ? 'b' : 'w';
    return computeSideMaterial(chess, color) - computeSideMaterial(chess, opp);
  } catch {
    return 0;
  }
}

function countDoubledPawnsByColor(fen: string): { w: number; b: number } {
  const counts = { w: 0, b: 0 };
  try {
    const chess = new Chess(fen);
    const filesW = new Map<string, number>();
    const filesB = new Map<string, number>();
    for (const row of chess.board()) {
      for (const sq of row) {
        if (!sq || sq.type !== 'p') continue;
        const file = sq.square[0];
        const map = sq.color === 'w' ? filesW : filesB;
        map.set(file, (map.get(file) ?? 0) + 1);
      }
    }
    for (const n of filesW.values()) if (n > 1) counts.w += n - 1;
    for (const n of filesB.values()) if (n > 1) counts.b += n - 1;
  } catch {
    // keep zeros
  }
  return counts;
}

function getCastlingRights(fen: string): { w: boolean; b: boolean } {
  const field = fen.trim().split(/\s+/)[2] ?? '-';
  return {
    w: field.includes('K') || field.includes('Q'),
    b: field.includes('k') || field.includes('q'),
  };
}

function describeMaterialDelta(delta: number): string {
  const abs = Math.abs(delta);
  if (abs === 1) return '1 punto (≈ un peón)';
  if (abs === 2) return '2 puntos (≈ pieza menor por peón o dos peones)';
  if (abs === 3) return '3 puntos (≈ una pieza menor: caballo o alfil)';
  if (abs === 4) return '4 puntos (≈ pieza menor y peón)';
  if (abs === 5) return '5 puntos (≈ una torre)';
  if (abs === 9) return '9 puntos (≈ una dama)';
  return `${abs} puntos`;
}

export interface GeminiBranchDiagnostics {
  materialSummary: string;
  evalSwingSummary: string;
  kingSafetySummary: string;
  pawnStructureSummary: string;
  netMaterialDeltaForDeviator: number;
}

/**
 * Deterministic chess.js + Stockfish telemetry injected into Gemini prompts so the AI
 * gives direct, concrete coaching focused on material, positional edge, king safety,
 * or missed opportunities instead of generic filler.
 */
export function buildGeminiBranchDiagnostics(branch: WhatIfBranch): GeminiBranchDiagnostics {
  const deviator = branch.deviator;
  const moverSign = deviator === 'w' ? 1 : -1;
  const deviatorEs = deviator === 'w' ? 'blancas' : 'negras';
  const opponentEs = deviator === 'w' ? 'negras' : 'blancas';

  const startBal = getMaterialBalanceForColor(branch.triggerFenBefore, deviator);
  const afterTrigFen = branch.steps[0]?.fenAfter ?? branch.triggerFenBefore;
  const endFen = branch.steps[branch.steps.length - 1]?.fenAfter ?? afterTrigFen;
  const trigBal = getMaterialBalanceForColor(afterTrigFen, deviator);
  const endBal = getMaterialBalanceForColor(endFen, deviator);
  const netDelta = endBal - startBal;
  const immediateDelta = trigBal - startBal;

  let materialSummary: string;
  if (netDelta > 0) {
    materialSummary = `GANANCIA DE MATERIAL para ${deviatorEs}: +${describeMaterialDelta(netDelta)} al final de la secuencia${immediateDelta > 0 ? ` (inmediata: +${describeMaterialDelta(immediateDelta)})` : ''}.`;
  } else if (netDelta < 0) {
    materialSummary = `PÉRDIDA DE MATERIAL para ${deviatorEs}: -${describeMaterialDelta(netDelta)} al final de la secuencia${immediateDelta > 0 ? ' (aunque empezó capturando, la réplica lo recupera y sale ganando)' : ''}.`;
  } else {
    materialSummary =
      'Sin cambio neto de material al final de la secuencia (la ventaja o desventaja es posicional, de iniciativa o de seguridad del rey).';
  }

  const baseForMover = branch.baselineEvalCp * moverSign;
  const deltaCp = branch.evalDeltaMoverCp;
  const mateAgainstMover = branch.mateAfter !== null && branch.mateAfter * moverSign < 0;
  const mateForMover = branch.mateAfter !== null && branch.mateAfter * moverSign > 0;
  const deltaPawns = `${deltaCp >= 0 ? '+' : ''}${(deltaCp / 100).toFixed(2)}`;

  let evalSwingSummary: string;
  if (mateAgainstMover) {
    evalSwingSummary = `ERROR GRAVE: permite mate forzado en contra (${Math.abs(branch.mateAfter!)} jugadas).`;
  } else if (mateForMover) {
    evalSwingSummary = `VENTAJA DECISIVA: mantiene o fuerza mate a favor (${Math.abs(branch.mateAfter!)} jugadas).`;
  } else if (baseForMover >= 75 && deltaCp <= -55) {
    evalSwingSummary = `OPORTUNIDAD PERDIDA: ${deviatorEs} tenían ventaja clara y ceden ${Math.abs(deltaCp / 100).toFixed(2)} puntos (${deltaPawns} para quien mueve), dejando escapar ocasión de ampliar o consolidar la ventaja.`;
  } else if (deltaCp <= -180) {
    evalSwingSummary = `ERROR GRAVE: caída de ${deltaPawns} puntos para ${deviatorEs}.`;
  } else if (deltaCp <= -80) {
    evalSwingSummary = `ERROR: concesión clara de ${deltaPawns} puntos para ${deviatorEs}.`;
  } else if (deltaCp <= -35) {
    evalSwingSummary = `IMPRECISIÓN: pierde ${Math.abs(deltaCp / 100).toFixed(2)} puntos (${deltaPawns}) — cede iniciativa, tiempo o precisión posicional.`;
  } else {
    evalSwingSummary = `JUGADA PRECISA / VÁLIDA (cambio para ${deviatorEs}: ${deltaPawns}): mantiene o mejora su evaluación.`;
  }

  const startCastle = getCastlingRights(branch.triggerFenBefore);
  const endCastle = getCastlingRights(endFen);
  const checksAgainstDev: string[] = [];
  const checksByDev: string[] = [];
  for (const st of branch.steps) {
    try {
      const c = new Chess(st.fenAfter);
      if (c.inCheck()) {
        const lbl = `${formatMoveNumber(st.plyIndex)}${st.sanEs}`;
        if (st.color === deviator) checksByDev.push(lbl);
        else checksAgainstDev.push(lbl);
      }
    } catch {
      // ignore invalid fen
    }
  }
  const kingNotes: string[] = [];
  if (startCastle[deviator] && !endCastle[deviator]) {
    const devCastled = branch.steps.some((s) => s.color === deviator && s.san.startsWith('O-O'));
    if (devCastled) {
      kingNotes.push(`el rey de ${deviatorEs} se enroca a salvo`);
    } else {
      kingNotes.push(`${deviatorEs} pierden el derecho de enroque (riesgo en seguridad del rey)`);
    }
  }
  const opp: PieceColor = deviator === 'w' ? 'b' : 'w';
  if (startCastle[opp] && !endCastle[opp]) {
    const oppCastled = branch.steps.some((s) => s.color === opp && s.san.startsWith('O-O'));
    if (oppCastled) {
      kingNotes.push(`el rey de ${opponentEs} se enroca a salvo`);
    } else {
      kingNotes.push(`${opponentEs} pierden el derecho de enroque`);
    }
  }
  if (checksAgainstDev.length > 0) {
    kingNotes.push(`el rey de ${deviatorEs} recibe jaque en ${checksAgainstDev.join(', ')}`);
  }
  if (checksByDev.length > 0) {
    kingNotes.push(`${deviatorEs} dan jaque en ${checksByDev.join(', ')}`);
  }
  const kingSafetySummary =
    kingNotes.length > 0
      ? `Seguridad del rey: ${kingNotes.join('; ')}.`
      : 'Seguridad del rey: sin cambios drásticos de enroque ni jaques en esta secuencia.';

  const startDoubled = countDoubledPawnsByColor(branch.triggerFenBefore);
  const endDoubled = countDoubledPawnsByColor(endFen);
  const pawnNotes: string[] = [];
  if (endDoubled.w > startDoubled.w) {
    pawnNotes.push(`las blancas acumulan ${endDoubled.w - startDoubled.w} peón(es) doblado(s) nuevo(s)`);
  }
  if (endDoubled.b > startDoubled.b) {
    pawnNotes.push(`las negras acumulan ${endDoubled.b - startDoubled.b} peón(es) doblado(s) nuevo(s)`);
  }
  const pawnStructureSummary =
    pawnNotes.length > 0
      ? `Estructura de peones: ${pawnNotes.join('; ')}.`
      : 'Estructura de peones: sin nuevos peones doblados.';

  return {
    materialSummary,
    evalSwingSummary,
    kingSafetySummary,
    pawnStructureSummary,
    netMaterialDeltaForDeviator: netDelta,
  };
}

export function buildGeminiWhatIfPrompt(
  branch: WhatIfBranch,
  openingName?: string,
  repertoireColor?: PieceColor,
): { systemText: string; userPrompt: string; diagnostics: GeminiBranchDiagnostics } {
  const diagnostics = buildGeminiBranchDiagnostics(branch);
  const deviatorLabel = branch.deviator === 'w' ? 'Blancas' : 'Negras';
  const studentTestingOpponent = Boolean(repertoireColor && repertoireColor !== branch.deviator);
  const perspectiveRule = studentTestingOpponent
    ? `Perspectiva OBLIGATORIA: el alumno estudia con ${repertoireColor === 'w' ? 'BLANCAS' : 'NEGRAS'} y prueba qué ocurre si su RIVAL (${deviatorLabel}) juega ${branch.triggerSanEs}. Habla como "Si las ${deviatorLabel.toLowerCase()} juegan ${branch.triggerSanEs}…".`
    : `Perspectiva: el alumno juega con ${deviatorLabel} y explora ${branch.triggerSanEs}. Habla directo ("Con ${branch.triggerSanEs}…" o "Si juegas ${branch.triggerSanEs}…").`;

  const startBal = getMaterialBalanceForColor(branch.triggerFenBefore, branch.deviator);
  const linesSummary = branch.steps
    .map((s, idx) => {
      const label = `${formatMoveNumber(s.plyIndex)} ${s.sanEs} (${s.from}->${s.to})`;
      const capStr = s.captured ? ` | Captura: ${CAPTURED_PIECE_ES[s.captured] ?? 'pieza'} en ${s.to}` : '';
      let chkStr = '';
      try {
        if (new Chess(s.fenAfter).inCheck()) chkStr = ' | JAQUE';
      } catch {
        // ignore
      }
      const balDiff = getMaterialBalanceForColor(s.fenAfter, branch.deviator) - startBal;
      const matStr =
        balDiff !== 0 ? ` | Balance mat. vs inicio (${deviatorLabel}): ${balDiff > 0 ? '+' : ''}${balDiff}` : '';
      const nextStep = branch.steps[idx + 1];
      const nextStr = nextStep
        ? ` | Siguiente respuesta exacta de Stockfish: ${formatMoveNumber(nextStep.plyIndex)} ${nextStep.sanEs}`
        : '';
      const cueStr = s.boardVisualCue ? ` | Flecha en tablero: ${s.boardVisualCue}` : '';
      const factsStr = s.facts.length > 0 ? s.facts.join('; ') : 'continuación precisa del motor';
      return `${idx}. ${label}${capStr}${chkStr}${matStr}${nextStr}${cueStr} | FEN tras jugar: ${s.fenAfter} | Hechos verificados: ${factsStr}`;
    })
    .join('\n');

  const systemText =
    'Eres un maestro y entrenador español de ajedrez muy directo (explicando a un jugador amateur de 1200–1800 Elo). Ve al grano: cero relleno y cero frases genéricas. Tu prioridad #1 es dejar cristalina la VENTAJA o DESVENTAJA concreta de la jugada (gana/pierde material, debilidad o ventaja posicional, seguridad del rey, iniciativa, o pierde ocasión de ganar ventaja) basándote estrictamente en Stockfish 19 y chess.js. Responde SIEMPRE en JSON estricto, español natural y notación española (C, A, T, D, R).';

  const userPrompt = [
    openingName ? `Apertura en estudio: ${openingName}.` : '',
    perspectiveRule,
    `Veredicto EXACTO de Stockfish 19 (prof. ${branch.depth}): ${branch.verdictLabel}.`,
    `Evaluación ANTES: ${describeEvalInSpanish(branch.baselineEvalCp, null)}.`,
    `Evaluación DESPUÉS: ${describeEvalInSpanish(branch.evalAfterCp, branch.mateAfter)}.`,
    `Diagnóstico objetivo:`,
    `- ${diagnostics.evalSwingSummary}`,
    `- ${diagnostics.materialSummary}`,
    `- ${diagnostics.kingSafetySummary}`,
    `- ${diagnostics.pawnStructureSummary}`,
    `Secuencia verificada (hechos cerrados — prohibido inventar piezas o planes falsos):`,
    linesSummary,
    ``,
    `Devuelve ÚNICAMENTE un JSON válido con este esquema:`,
    `{"summary":"1-2 frases directas: nombra la jugada, di EXACTAMENTE qué ventaja o desventaja produce (material, posicional, seguridad del rey, iniciativa u ocasión perdida) y cuál es la réplica o consecuencia clave","steps":[${branch.steps.map((_, i) => `{"text":"1-2 frases directas del paso ${i}: ${i === 0 ? 'ventaja/desventaja concreta de la jugada probada' : 'cómo castiga Stockfish el fallo, consolida la ventaja o neutraliza la amenaza'}","arrows":[{"from":"e4","to":"f5","brush":"red"}],"highlights":[{"square":"f7","brush":"yellow"}],"zones":[{"square":"d5","tone":"green"}]}`).join(',')}]}`,
    `REGLAS OBLIGATORIAS:`,
    `1. Directo al grano: indica SIEMPRE el motivo real de la evaluación (material perdido/ganado, peón débil/doblado, pérdida de enroque/rey expuesto, control del centro, desarrollo/iniciativa, u oportunidad perdida de sacar ventaja).`,
    `2. Prohibidas frases vacías ("es una jugada sólida", "desarrolla una pieza", "mantiene la posición", "sigue la teoría") si no van acompañadas de la ventaja/desventaja y casillas concretas.`,
    `3. 100% español natural (nunca uses "White", "Black", "fork", "pin", "blunder").`,
    `4. '+' SIEMPRE favorece a las blancas; '-' SIEMPRE favorece a las negras. Jamás contradigas el diagnóstico objetivo.`,
    `5. Si incluyes flechas/highlights/zones, las casillas deben aparecer literalmente en el "text" de ese mismo paso.`,
    `6. Exactamente ${branch.steps.length} elementos en "steps".`,
  ]
    .filter(Boolean)
    .join('\n');

  return { systemText, userPrompt, diagnostics };
}

let discoveredCache: { keyPrefix: string; models: string[]; fetchedAt: number } | null = null;

interface CachedEntry {
  summary: string;
  stepExplanations: string[];
  stepVisuals?: GroqStepVisuals[];
  modelUsed: string;
  ts: number;
}

function loadCache(): Record<string, CachedEntry> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CachedEntry>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveCache(cache: Record<string, CachedEntry>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const entries = Object.entries(cache);
    if (entries.length > MAX_CACHE_ENTRIES) {
      entries.sort((a, b) => b[1].ts - a[1].ts);
      cache = Object.fromEntries(entries.slice(0, MAX_CACHE_ENTRIES));
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Ranks discovered Gemini models favoring current, fast, free-tier Flash models
 * over lite/legacy/pro variants. Lower score = higher priority.
 */
export function rankGeminiModel(modelId: string): number {
  const id = modelId.toLowerCase();
  if (/gemini-3(\.\d+)?-flash(?!.*lite)/.test(id)) return 10;
  if (/gemini-2\.5-flash(?!.*lite)/.test(id)) return 20;
  if (/gemini-flash-latest/.test(id)) return 25;
  if (/gemini-2\.0-flash(?!.*lite)/.test(id)) return 30;
  if (/flash-lite/.test(id)) return 40;
  if (/flash/.test(id)) return 45;
  if (/gemini-3(\.\d+)?-pro/.test(id)) return 55;
  if (/gemini-2\.5-pro/.test(id)) return 60;
  if (/pro/.test(id)) return 70;
  return 90;
}

interface RawGeminiModelList {
  models?: Array<{
    name?: string;
    supportedGenerationMethods?: string[];
  }>;
}

/**
 * Queries the user's Gemini API key for currently active generateContent models.
 */
export async function discoverActiveGeminiModels(apiKey: string): Promise<string[]> {
  const key = apiKey.trim();
  if (!key) return [];
  const keyPrefix = key.slice(0, 12);
  if (
    discoveredCache &&
    discoveredCache.keyPrefix === keyPrefix &&
    Date.now() - discoveredCache.fetchedAt < MODEL_DISCOVERY_TTL_MS
  ) {
    return discoveredCache.models;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${GEMINI_BASE}/models?key=${encodeURIComponent(key)}`, {
      method: 'GET',
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = (await res.json()) as RawGeminiModelList;
    const list = (data.models ?? [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map((m) => (m.name ?? '').replace(/^models\//, '').trim())
      .filter((id) => id.length > 0 && id.includes('gemini') && !EXCLUDED_MODEL_RE.test(id))
      .sort((a, b) => rankGeminiModel(a) - rankGeminiModel(b) || a.localeCompare(b));

    discoveredCache = { keyPrefix, models: list, fetchedAt: Date.now() };
    return list;
  } catch {
    clearTimeout(timer);
    return [];
  }
}

function extractJsonObject(raw: string): { summary?: unknown; steps?: unknown } | null {
  const cleaned = raw
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  const tryParse = (s: string) => {
    try {
      return JSON.parse(s) as { summary?: unknown; steps?: unknown };
    } catch {
      return null;
    }
  };
  const direct = tryParse(cleaned);
  if (direct) return direct;
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return tryParse(cleaned.slice(firstBrace, lastBrace + 1));
  }
  return null;
}

async function callGeminiJson(
  key: string,
  modelId: string,
  systemText: string,
  userPrompt: string,
): Promise<{ ok: boolean; authError?: boolean; content?: string; status?: number }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 16000);
  try {
    const res = await fetch(
      `${GEMINI_BASE}/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 2200,
            responseMimeType: 'application/json',
          },
        }),
        signal: controller.signal,
      },
    );
    clearTimeout(timer);

    if (res.status === 400 || res.status === 401 || res.status === 403) {
      const errText = await res.text().catch(() => '');
      if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(errText) || res.status === 401 || res.status === 403) {
        return { ok: false, authError: true, status: res.status };
      }
      return { ok: false, status: res.status };
    }
    if (!res.ok) return { ok: false, status: res.status };

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const content = parts.map((p) => p.text ?? '').join('\n').trim();
    return content ? { ok: true, content } : { ok: false, status: res.status };
  } catch {
    clearTimeout(timer);
    return { ok: false };
  }
}

/**
 * Generates human-quality Spanish coaching explanations for Stockfish-verified «¿Y si...?»
 * deviations using Google AI Studio's free-tier Gemini API. Returns `null` cleanly when
 * no key is configured, offline, rate-limited, or if output violates factual sign checks.
 */
export async function enhanceWhatIfWithGemini(
  branch: WhatIfBranch,
  apiKey?: string,
  preferredModel?: string,
  openingName?: string,
  repertoireColor?: PieceColor,
): Promise<GroqNarrationResult | null> {
  const key = apiKey?.trim();
  if (!key) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  if (typeof fetch !== 'function') return null;

  const cacheKey = buildWhatIfCacheKey(branch.triggerFenBefore, branch.triggerUci);
  const cache = loadCache();
  const cached = cache[cacheKey];
  if (cached && cached.stepExplanations.length === branch.steps.length) {
    return {
      summary: cleanSpanglish(cached.summary),
      stepExplanations: cached.stepExplanations.map(cleanSpanglish),
      stepVisuals: cached.stepVisuals,
      modelUsed: cached.modelUsed,
      fromCache: true,
    };
  }

  const { systemText, userPrompt } = buildGeminiWhatIfPrompt(
    branch,
    openingName,
    repertoireColor,
  );

  const discovered = await discoverActiveGeminiModels(key);
  const candidates: string[] = [];
  if (preferredModel?.trim()) candidates.push(preferredModel.trim());
  for (const m of discovered.slice(0, 3)) {
    if (!candidates.includes(m)) candidates.push(m);
  }
  for (const fallback of ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.0-flash']) {
    if (!candidates.includes(fallback)) candidates.push(fallback);
  }

  for (const model of candidates.slice(0, 4)) {
    const resp = await callGeminiJson(key, model, systemText, userPrompt);
    if (resp.authError) return null;
    if (!resp.ok || !resp.content) continue;

    const parsed = extractJsonObject(resp.content);
    if (
      !parsed ||
      typeof parsed.summary !== 'string' ||
      !Array.isArray(parsed.steps) ||
      parsed.steps.length !== branch.steps.length
    ) {
      continue;
    }

    const cleanedSummary = cleanSpanglish(parsed.summary);
    const stepExplanations: string[] = [];
    const stepVisuals: GroqStepVisuals[] = [];
    let valid = true;

    for (let i = 0; i < parsed.steps.length; i++) {
      const entry = parsed.steps[i] as unknown;
      if (typeof entry === 'string' && entry.trim().length > 5) {
        const text = cleanSpanglish(entry);
        stepExplanations.push(text);
        stepVisuals.push({ arrows: [], highlightSquares: [], zoneSquares: [] });
      } else if (entry && typeof entry === 'object') {
        const obj = entry as { text?: unknown; arrows?: unknown; highlights?: unknown; zones?: unknown };
        if (typeof obj.text !== 'string' || obj.text.trim().length <= 5) {
          valid = false;
          break;
        }
        const text = cleanSpanglish(obj.text);
        stepExplanations.push(text);
        stepVisuals.push(sanitizeGroqStepVisuals(branch.steps[i].fenAfter, obj, text));
      } else {
        valid = false;
        break;
      }
    }

    if (
      valid &&
      (hasEvalSignInversion(cleanedSummary, branch.evalAfterCp, branch.mateAfter) ||
        hasEvalSignInversion(stepExplanations[0], branch.evalAfterCp, branch.mateAfter))
    ) {
      continue;
    }

    if (valid) {
      const result: CachedEntry = {
        summary: cleanedSummary,
        stepExplanations,
        stepVisuals,
        modelUsed: model,
        ts: Date.now(),
      };
      cache[cacheKey] = result;
      saveCache(cache);
      return { ...result, fromCache: false };
    }
  }

  return null;
}

export async function testGeminiConnection(
  apiKey: string,
  preferredModel?: string,
): Promise<{
  ok: boolean;
  model?: string;
  latencyMs?: number;
  availableModels?: string[];
  error?: string;
}> {
  const key = apiKey.trim();
  if (!key) return { ok: false, error: 'Introduce una clave API de Google AI Studio (AIza…).' };
  const started = Date.now();

  const discovered = await discoverActiveGeminiModels(key);
  const candidates: string[] = [];
  if (preferredModel?.trim() && (discovered.length === 0 || discovered.includes(preferredModel.trim()))) {
    candidates.push(preferredModel.trim());
  }
  for (const m of discovered.slice(0, 3)) {
    if (!candidates.includes(m)) candidates.push(m);
  }
  if (candidates.length === 0) {
    candidates.push('gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.0-flash');
  }

  for (const model of candidates) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const res = await fetch(
        `${GEMINI_BASE}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: 'Responde solo: OK' }] }],
            generationConfig: { maxOutputTokens: 16, temperature: 0 },
          }),
          signal: controller.signal,
        },
      );
      clearTimeout(timer);

      if (res.status === 401 || res.status === 403) {
        return { ok: false, error: 'Clave API inválida o sin permisos en Google AI Studio.' };
      }
      if (!res.ok) continue;

      return {
        ok: true,
        model,
        latencyMs: Date.now() - started,
        availableModels: discovered.slice(0, 6),
      };
    } catch {
      clearTimeout(timer);
    }
  }

  return {
    ok: false,
    error: 'No se pudo conectar con ningún modelo gratuito activo de Gemini.',
  };
}

/**
 * Generates rich, human-style Spanish move-by-move narrations + strategic plans
 * for a user's saved custom line in a SINGLE Gemini API call. Only requests narration
 * for moves NOT already inherited from the curated catalog (unless none were inherited).
 */
export async function narrateCustomLineWithGemini(params: {
  customLine: UserCustomLine;
  inheritedIndices: Set<number>;
  openingName?: string;
  apiKey?: string;
  preferredModel?: string;
}): Promise<{
  narrations: Record<number, { narracion: string; realThreat?: string }>;
  plans?: Partial<StrategicPlans>;
  modelUsed: string;
} | null> {
  const { customLine, inheritedIndices, openingName, apiKey, preferredModel } = params;
  const key = apiKey?.trim();
  if (!key) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  if (typeof fetch !== 'function') return null;

  const targetIndices: number[] = [];
  for (let i = 0; i < customLine.moves.length; i++) {
    if (!inheritedIndices.has(i)) targetIndices.push(i);
  }
  if (targetIndices.length === 0) return null;

  // Build exact chess.js move transcript with material balance, castling/check cues & eval swing
  const chess = new Chess();
  const moveRows: string[] = [];
  let prevEvalCp = 0;
  for (let i = 0; i < customLine.moves.length; i++) {
    const m = customLine.moves[i];
    let mv = null;
    try {
      mv = chess.move(m.san);
    } catch {
      break;
    }
    if (!mv) break;
    const sp = toSpanishSan(mv.san);
    const num = formatMoveNumber(i);
    const side = mv.color === 'w' ? 'Blancas' : 'Negras';
    const cap = mv.captured ? ` [captura ${CAPTURED_PIECE_ES[mv.captured] ?? 'pieza'}]` : '';
    const castle = mv.san.startsWith('O-O') ? ' [ENROQUE]' : '';
    const chk = chess.inCheck() ? ' [JAQUE]' : '';
    const moverSign = mv.color === 'w' ? 1 : -1;
    const swingCp = (m.evalCp - prevEvalCp) * moverSign;
    const swingStr =
      i > 0 && Math.abs(swingCp) >= 35
        ? ` [delta:${swingCp >= 0 ? '+' : ''}${(swingCp / 100).toFixed(2)}]`
        : '';
    const matW = computeSideMaterial(chess, 'w') - computeSideMaterial(chess, 'b');
    const matStr = matW !== 0 ? ` [mat_B:${matW > 0 ? '+' : ''}${matW}]` : '';
    prevEvalCp = m.evalCp;
    const tag = targetIndices.includes(i) ? ' *NARRAR*' : '';
    moveRows.push(`${i}. ${num}${sp} (${side})${cap}${castle}${chk}${matStr}${swingStr} eval:${describeEvalInSpanish(m.evalCp, null)}${tag}`);
  }

  const systemText =
    'Eres un maestro y entrenador español de ajedrez muy directo (1200–1800 Elo). Cero relleno y cero frases genéricas: explica la VENTAJA o DESVENTAJA concreta de cada jugada (material, posicional, seguridad del rey, iniciativa u oportunidad perdida) basándote estrictamente en la secuencia real y Stockfish. Responde siempre en JSON estricto, español natural y notación española (C, A, T, D, R).';

  const userPrompt = [
    `Línea personal del alumno: «${customLine.name}» (${customLine.color === 'w' ? 'Blancas' : 'Negras'}).`,
    openingName ? `Apertura de origen: ${openingName}.` : '',
    `Posición final FEN: ${chess.fen()}`,
    `Secuencia exacta jugada a jugada:`,
    moveRows.join('\n'),
    ``,
    `Redacta un comentario directo (1-2 frases concretas) para cada índice marcado con *NARRAR*: [${targetIndices.join(', ')}].`,
    `En cada comentario resalta qué ventaja o desventaja concreta aporta o concede la jugada (gana/pierde material, debilidad/ventaja posicional, seguridad del rey, iniciativa, o si deja escapar ventaja según [delta]).`,
    `Añade también un resumen de planes estratégicos para la posición final.`,
    `Devuelve ÚNICAMENTE este JSON:`,
    `{"narrations":{"<indice>":{"narracion":"texto directo en español","realThreat":"solo si hay amenaza táctica real o cadena vacía"}},"plans":{"resumenPosicion":"1-2 frases","estructuraPeones":"1 frase","planesBlancas":["p1","p2","p3"],"planesNegras":["p1","p2","p3"],"transicionMedioJuego":"1 frase"}}`,
    `REGLAS: Prohibidas frases vacías ("desarrolla una pieza", "mantiene la posición"). 100% español (sin "White"/"Black"), '+' favorece siempre a blancas, '-' a negras, no inventes piezas fuera de la secuencia.`,
  ]
    .filter(Boolean)
    .join('\n');

  const discovered = await discoverActiveGeminiModels(key);
  const candidates: string[] = [];
  if (preferredModel?.trim()) candidates.push(preferredModel.trim());
  for (const m of discovered.slice(0, 3)) {
    if (!candidates.includes(m)) candidates.push(m);
  }
  for (const fb of ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.0-flash']) {
    if (!candidates.includes(fb)) candidates.push(fb);
  }

  for (const model of candidates.slice(0, 4)) {
    const resp = await callGeminiJson(key, model, systemText, userPrompt);
    if (resp.authError) return null;
    if (!resp.ok || !resp.content) continue;

    let parsed: {
      narrations?: Record<string, { narracion?: unknown; realThreat?: unknown }>;
      plans?: Partial<StrategicPlans>;
    } | null = null;
    try {
      const cleaned = resp.content.replace(/```json/gi, '').replace(/```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      const first = resp.content.indexOf('{');
      const last = resp.content.lastIndexOf('}');
      if (first >= 0 && last > first) {
        try {
          parsed = JSON.parse(resp.content.slice(first, last + 1));
        } catch {
          parsed = null;
        }
      }
    }
    if (!parsed || !parsed.narrations || typeof parsed.narrations !== 'object') continue;

    const narrations: Record<number, { narracion: string; realThreat?: string }> = {};
    let count = 0;
    for (const idx of targetIndices) {
      const entry = parsed.narrations[String(idx)];
      if (entry && typeof entry.narracion === 'string' && entry.narracion.trim().length > 10) {
        const cleanThreat =
          typeof entry.realThreat === 'string' && entry.realThreat.trim().length > 5
            ? cleanSpanglish(entry.realThreat.trim())
            : undefined;
        narrations[idx] = {
          narracion: cleanSpanglish(entry.narracion.trim()),
          ...(cleanThreat ? { realThreat: cleanThreat } : {}),
        };
        count += 1;
      }
    }

    if (count === 0) continue;

    const plans: Partial<StrategicPlans> | undefined =
      parsed.plans && typeof parsed.plans === 'object'
        ? {
            ...(typeof parsed.plans.resumenPosicion === 'string'
              ? { resumenPosicion: cleanSpanglish(parsed.plans.resumenPosicion) }
              : {}),
            ...(typeof parsed.plans.estructuraPeones === 'string'
              ? { estructuraPeones: cleanSpanglish(parsed.plans.estructuraPeones) }
              : {}),
            ...(Array.isArray(parsed.plans.planesBlancas) && parsed.plans.planesBlancas.length >= 2
              ? { planesBlancas: parsed.plans.planesBlancas.slice(0, 3).map((s) => cleanSpanglish(String(s))) }
              : {}),
            ...(Array.isArray(parsed.plans.planesNegras) && parsed.plans.planesNegras.length >= 2
              ? { planesNegras: parsed.plans.planesNegras.slice(0, 3).map((s) => cleanSpanglish(String(s))) }
              : {}),
            ...(typeof parsed.plans.transicionMedioJuego === 'string'
              ? { transicionMedioJuego: cleanSpanglish(parsed.plans.transicionMedioJuego) }
              : {}),
          }
        : undefined;

    return { narrations, plans, modelUsed: model };
  }

  return null;
}
