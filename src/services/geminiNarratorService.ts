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
const CACHE_KEY = 'chessopennings_gemini_cache_v1';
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
            temperature: 0.3,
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

  const deviatorLabel = branch.deviator === 'w' ? 'Blancas' : 'Negras';
  const studentTestingOpponent = Boolean(repertoireColor && repertoireColor !== branch.deviator);
  const perspectiveRule = studentTestingOpponent
    ? `Perspectiva OBLIGATORIA: el alumno estudia con ${repertoireColor === 'w' ? 'BLANCAS' : 'NEGRAS'} y prueba qué ocurre si su RIVAL (${deviatorLabel}) juega ${branch.triggerSanEs}. Habla como "Si las ${deviatorLabel.toLowerCase()} juegan ${branch.triggerSanEs}…".`
    : `Perspectiva: el alumno juega con ${deviatorLabel} y explora ${branch.triggerSanEs}. Habla con naturalidad ("Con ${branch.triggerSanEs}…" o "Si juegas ${branch.triggerSanEs}…").`;

  const linesSummary = branch.steps
    .map((s, idx) => {
      const label = `${formatMoveNumber(s.plyIndex)} ${s.sanEs} (${s.from}->${s.to})`;
      const capStr = s.captured ? ` | Captura: ${CAPTURED_PIECE_ES[s.captured] ?? 'pieza'} en ${s.to}` : '';
      const nextStep = branch.steps[idx + 1];
      const nextStr = nextStep
        ? ` | Siguiente respuesta exacta de Stockfish: ${formatMoveNumber(nextStep.plyIndex)} ${nextStep.sanEs}`
        : '';
      const cueStr = s.boardVisualCue ? ` | Flecha en tablero: ${s.boardVisualCue}` : '';
      const factsStr = s.facts.length > 0 ? s.facts.join('; ') : 'continuación precisa del motor';
      return `${idx}. ${label}${capStr}${nextStr}${cueStr} | FEN tras jugar: ${s.fenAfter} | Hechos verificados: ${factsStr}`;
    })
    .join('\n');

  const systemText =
    'Eres un entrenador español de ajedrez excelente explicando a un jugador amateur (1200–1700 Elo) que quiere entender el porqué de cada jugada, no memorizar. Responde SIEMPRE en JSON estricto, español natural y notación española (C, A, T, D, R). Jamás contradigas a Stockfish ni a chess.js.';

  const userPrompt = [
    openingName ? `Apertura en estudio: ${openingName}.` : '',
    perspectiveRule,
    `Veredicto EXACTO de Stockfish 19 (prof. ${branch.depth}): ${branch.verdictLabel}.`,
    `Evaluación ANTES: ${describeEvalInSpanish(branch.baselineEvalCp, null)}.`,
    `Evaluación DESPUÉS: ${describeEvalInSpanish(branch.evalAfterCp, branch.mateAfter)}.`,
    `Secuencia verificada (hechos cerrados — no inventes piezas ni planes falsos):`,
    linesSummary,
    ``,
    `Devuelve ÚNICAMENTE un JSON válido con este esquema:`,
    `{"summary":"1-2 frases claras nombrando la jugada, la idea táctica o posicional real y el balance con el signo correcto","steps":[${branch.steps.map((_, i) => `{"text":"explicación cercana y concreta del paso ${i} (2 frases que respondan QUÉ busca y QUÉ concede o amenaza)","arrows":[{"from":"e4","to":"f5","brush":"red"}],"highlights":[{"square":"f7","brush":"yellow"}],"zones":[{"square":"d5","tone":"green"}]}`).join(',')}]}`,
    `REGLAS:`,
    `1. 100% español natural (nunca uses "White", "Black", "fork", "pin").`,
    `2. '+' SIEMPRE favorece a las blancas; '-' SIEMPRE favorece a las negras.`,
    `3. Cero frases vacías ("es una jugada sólida", "mantiene la posición"). Nombra siempre las piezas, peones y casillas exactas implicadas según los hechos verificados.`,
    `4. Si indicas flechas/highlights/zones, las casillas deben aparecer literalmente en el "text" de ese mismo paso.`,
    `5. Exactamente ${branch.steps.length} elementos en "steps".`,
  ]
    .filter(Boolean)
    .join('\n');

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

  // Build exact chess.js move transcript so Gemini never hallucinates positions
  const chess = new Chess();
  const moveRows: string[] = [];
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
    const chk = chess.inCheck() ? ' [JAQUE]' : '';
    const tag = targetIndices.includes(i) ? ' *NARRAR*' : '';
    moveRows.push(`${i}. ${num}${sp} (${side})${cap}${chk} eval:${describeEvalInSpanish(m.evalCp, null)}${tag}`);
  }

  const systemText =
    'Eres un entrenador español de ajedrez excelente que escribe guías pedagógicas claras para jugadores amateurs (1200–1700 Elo). Responde siempre en JSON estricto, español natural y notación española (C, A, T, D, R).';

  const userPrompt = [
    `Línea personal del alumno: «${customLine.name}» (${customLine.color === 'w' ? 'Blancas' : 'Negras'}).`,
    openingName ? `Apertura de origen: ${openingName}.` : '',
    `Posición final FEN: ${chess.fen()}`,
    `Secuencia exacta jugada a jugada:`,
    moveRows.join('\n'),
    ``,
    `Redacta narración pedagógica (2 frases concretas: qué busca y qué concede/amenaza, SIN frases genéricas) para cada índice marcado con *NARRAR*: [${targetIndices.join(', ')}].`,
    `Añade también un resumen de planes estratégicos para la posición final.`,
    `Devuelve ÚNICAMENTE este JSON:`,
    `{"narrations":{"<indice>":{"narracion":"texto en español","realThreat":"solo si hay amenaza táctica real o cadena vacía"}},"plans":{"resumenPosicion":"1-2 frases","estructuraPeones":"1 frase","planesBlancas":["p1","p2","p3"],"planesNegras":["p1","p2","p3"],"transicionMedioJuego":"1 frase"}}`,
    `REGLAS: 100% español (sin "White"/"Black"), '+' favorece siempre a blancas, '-' a negras, no inventes piezas fuera de la secuencia.`,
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
