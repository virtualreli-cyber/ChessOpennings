import { Chess, type Square } from 'chess.js';
import { sanitizeBoardArrows } from '../engine/boardArrows';
import { formatEval, formatMoveNumber } from '../engine/chessNotation';
import { buildWhatIfCacheKey, type WhatIfBranch } from '../engine/whatIfEngine';
import type { CoachArrow, ZoneSquare } from '../types/chess';

export interface GroqModelOption {
  id: string;
  label: string;
  note: string;
}

export const GROQ_MODELS: GroqModelOption[] = [
  {
    id: 'openai/gpt-oss-120b',
    label: 'GPT-OSS 120B',
    note: 'Recomendado · Máxima precisión en español',
  },
  {
    id: 'qwen/qwen3.8-27b',
    label: 'Qwen 3.8 27B',
    note: 'Rápido · Muy natural en español',
  },
  {
    id: 'openai/gpt-oss-20b',
    label: 'GPT-OSS 20B',
    note: 'Ligero · Respuesta rápida',
  },
];

export interface GroqStepVisuals {
  arrows: CoachArrow[];
  highlightSquares: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares: ZoneSquare[];
}

export interface GroqNarrationResult {
  summary: string;
  stepExplanations: string[];
  stepVisuals?: GroqStepVisuals[];
  modelUsed: string;
  fromCache: boolean;
}

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS_ENDPOINT = 'https://api.groq.com/openai/v1/models';
const CACHE_KEY = 'chessopennings_groq_cache_v3';
const MAX_CACHE_ENTRIES = 250;
const MODEL_DISCOVERY_TTL_MS = 10 * 60 * 1000;
const NON_CHAT_MODEL_RE = /whisper|orpheus|guard|safeguard|tts|embed|audio|speech|vision/i;
const SQ_RE = /^[a-h][1-8]$/;
const VALID_BRUSHES = new Set(['green', 'yellow', 'red', 'blue']);
const VALID_TONES = new Set(['green', 'yellow', 'red', 'blue', 'purple']);

let discoveredModelsCache: { keyPrefix: string; models: string[]; fetchedAt: number } | null = null;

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

const CAPTURED_PIECE_ES: Record<string, string> = {
  p: 'peón',
  n: 'caballo',
  b: 'alfil',
  r: 'torre',
  q: 'dama',
};

function buildBranchCacheKey(branch: WhatIfBranch): string {
  return buildWhatIfCacheKey(branch.triggerFenBefore, branch.triggerUci);
}

function orderedModels(preferredModel?: string): string[] {
  const base = GROQ_MODELS.map((m) => m.id);
  const pref = preferredModel?.trim();
  if (pref && base.includes(pref)) {
    return [pref, ...base.filter((id) => id !== pref)];
  }
  return base;
}

interface RawGroqStepObject {
  text?: unknown;
  arrows?: unknown;
  highlights?: unknown;
  zones?: unknown;
}

interface RawGroqPayload {
  summary?: unknown;
  steps?: unknown;
}

function sanitizeGroqStepVisuals(fenAfter: string, raw: RawGroqStepObject): GroqStepVisuals {
  let chess: Chess | null = null;
  try {
    chess = new Chess(fenAfter);
  } catch {
    chess = null;
  }

  const rawArrows: CoachArrow[] = [];
  if (Array.isArray(raw.arrows)) {
    for (const a of raw.arrows) {
      if (!a || typeof a !== 'object') continue;
      const obj = a as { from?: unknown; to?: unknown; brush?: unknown };
      if (typeof obj.from !== 'string' || typeof obj.to !== 'string') continue;
      const from = obj.from.trim().toLowerCase();
      const to = obj.to.trim().toLowerCase();
      if (!SQ_RE.test(from) || !SQ_RE.test(to) || from === to) continue;
      const brush =
        typeof obj.brush === 'string' && VALID_BRUSHES.has(obj.brush)
          ? (obj.brush as CoachArrow['brush'])
          : 'yellow';
      // Strict guard: NEVER allow an arrow starting from an empty square on fenAfter
      if (chess && !chess.get(from as Square)) continue;
      rawArrows.push({ from, to, brush });
    }
  }
  const arrows = sanitizeBoardArrows(fenAfter, rawArrows).slice(0, 2);

  const highlightSquares: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }> = [];
  if (Array.isArray(raw.highlights)) {
    for (const h of raw.highlights) {
      if (!h || typeof h !== 'object') continue;
      const obj = h as { square?: unknown; brush?: unknown };
      if (typeof obj.square !== 'string') continue;
      const square = obj.square.trim().toLowerCase();
      if (!SQ_RE.test(square)) continue;
      if (highlightSquares.some((x) => x.square === square)) continue;
      const brush =
        typeof obj.brush === 'string' && VALID_BRUSHES.has(obj.brush)
          ? (obj.brush as 'green' | 'yellow' | 'red' | 'blue')
          : 'yellow';
      highlightSquares.push({ square, brush });
      if (highlightSquares.length >= 2) break;
    }
  }

  const zoneSquares: ZoneSquare[] = [];
  if (Array.isArray(raw.zones)) {
    for (const z of raw.zones) {
      if (!z || typeof z !== 'object') continue;
      const obj = z as { square?: unknown; tone?: unknown };
      if (typeof obj.square !== 'string') continue;
      const square = obj.square.trim().toLowerCase();
      if (!SQ_RE.test(square)) continue;
      if (zoneSquares.some((x) => x.square === square)) continue;
      const tone =
        typeof obj.tone === 'string' && VALID_TONES.has(obj.tone)
          ? (obj.tone as ZoneSquare['tone'])
          : 'yellow';
      zoneSquares.push({ square, tone });
      if (zoneSquares.length >= 3) break;
    }
  }

  return { arrows, highlightSquares, zoneSquares };
}

function extractJsonObject(raw: string): RawGroqPayload | null {
  const cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  const tryParse = (s: string) => {
    try {
      return JSON.parse(s) as RawGroqPayload;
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

function rankDiscoveredModel(id: string): number {
  if (/120b/i.test(id)) return 10;
  if (/qwen.*(27b|32b|72b)/i.test(id)) return 20;
  if (/70b/i.test(id)) return 25;
  if (/20b|17b/i.test(id)) return 30;
  if (/llama|qwen|gpt-oss/i.test(id)) return 40;
  return 60;
}

export async function discoverActiveGroqChatModels(apiKey: string): Promise<string[]> {
  const key = apiKey.trim();
  if (!key) return [];
  const keyPrefix = key.slice(0, 12);
  if (
    discoveredModelsCache &&
    discoveredModelsCache.keyPrefix === keyPrefix &&
    Date.now() - discoveredModelsCache.fetchedAt < MODEL_DISCOVERY_TTL_MS
  ) {
    return discoveredModelsCache.models;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch(GROQ_MODELS_ENDPOINT, {
      method: 'GET',
      headers: { Authorization: `Bearer ${key}` },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = (await res.json()) as { data?: Array<{ id?: string }> };
    const list = (data.data ?? [])
      .map((m) => m.id)
      .filter((id): id is string => typeof id === 'string' && !NON_CHAT_MODEL_RE.test(id))
      .sort((a, b) => rankDiscoveredModel(a) - rankDiscoveredModel(b) || a.localeCompare(b));
    discoveredModelsCache = { keyPrefix, models: list, fetchedAt: Date.now() };
    return list;
  } catch {
    clearTimeout(timer);
    return [];
  }
}

async function callGroqJson(
  key: string,
  model: string,
  prompt: string,
  useJsonFormat: boolean,
): Promise<{ ok: boolean; authError?: boolean; content?: string; status?: number }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const payload: Record<string, unknown> = {
      model,
      temperature: 0.3,
      max_tokens: 2200,
      messages: [
        {
          role: 'system',
          content:
            'Respondes siempre con JSON estricto en español pedagógico de ajedrez. Jamás contradices los datos del motor Stockfish.',
        },
        { role: 'user', content: prompt },
      ],
    };
    if (useJsonFormat) {
      payload.response_format = { type: 'json_object' };
    }

    const res = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.status === 401 || res.status === 403) {
      return { ok: false, authError: true, status: res.status };
    }
    if (!res.ok) {
      return { ok: false, status: res.status };
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    return content ? { ok: true, content } : { ok: false, status: res.status };
  } catch {
    clearTimeout(timer);
    return { ok: false };
  }
}

/**
 * Optional Groq AI narrator for Stockfish-verified «¿Y si...?» deviations.
 * Stockfish 19 ALWAYS computes the legal moves and evaluations first; Groq only
 * translates those verified facts into crisp, amateur-friendly Spanish prose.
 * Automatically falls back to live-discovered active Groq models if defaults change.
 * Returns `null` cleanly when no API key is configured, offline, or rate-limited.
 */
export async function enhanceWhatIfWithGroq(
  branch: WhatIfBranch,
  apiKey?: string,
  preferredModel?: string,
  openingName?: string,
): Promise<GroqNarrationResult | null> {
  const key = apiKey?.trim();
  if (!key) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  if (typeof fetch !== 'function') return null;

  const cacheKey = buildBranchCacheKey(branch);
  const cache = loadCache();
  const cached = cache[cacheKey];
  if (cached && cached.stepExplanations.length === branch.steps.length) {
    return {
      summary: cached.summary,
      stepExplanations: cached.stepExplanations,
      stepVisuals: cached.stepVisuals,
      modelUsed: cached.modelUsed,
      fromCache: true,
    };
  }

  const linesSummary = branch.steps
    .map((s, idx) => {
      const label = `${formatMoveNumber(s.plyIndex)} ${s.sanEs} (${s.from}->${s.to})`;
      const capStr = s.captured ? ` | Captura: ${CAPTURED_PIECE_ES[s.captured] ?? 'pieza'} en ${s.to}` : '';
      const nextStep = branch.steps[idx + 1];
      const nextStr = nextStep
        ? ` | Siguiente jugada exacta del motor: ${formatMoveNumber(nextStep.plyIndex)} ${nextStep.sanEs}`
        : '';
      const factsStr = s.facts.length > 0 ? s.facts.join('; ') : 'continuación del motor';
      return `${idx}. ${label}${capStr}${nextStr} | FEN tras jugar: ${s.fenAfter} | Hechos verificados: ${factsStr}`;
    })
    .join('\n');

  const prompt = [
    `Eres un entrenador de ajedrez español muy claro, didáctico y concreto (hablas a jugadores amateurs).`,
    openingName ? `Apertura en estudio: ${openingName}.` : '',
    `El usuario probó una jugada fuera de la línea: ${branch.triggerSanEs} (${branch.deviator === 'w' ? 'Blancas' : 'Negras'}).`,
    `Veredicto EXACTO de Stockfish 19 (prof. ${branch.depth}): ${branch.verdictLabel}. Evaluación antes: ${formatEval(branch.baselineEvalCp)}. Evaluación después: ${formatEval(branch.evalAfterCp, branch.mateAfter)}.`,
    `Secuencia EXACTA calculada por Stockfish 19 (NO inventes otras jugadas ni cambies el veredicto):`,
    linesSummary,
    ``,
    `Devuelve ÚNICAMENTE un JSON válido con este formato exacto:`,
    `{"summary":"resumen concreto (1-2 frases) nombrando jugada, respuesta del rival, pieza perdida/amenazada y ventaja objetiva","steps":[${branch.steps.map((_, i) => `{"text":"explicación explícita y detallada del paso ${i} (2 frases claras para amateur)","arrows":[{"from":"e4","to":"f5","brush":"red"}],"highlights":[{"square":"f7","brush":"yellow"}],"zones":[{"square":"d5","tone":"green"}]}`).join(',')}]}`,
    `REGLAS OBLIGATORIAS DE CALIDAD PEDAGÓGICA:`,
    `- PROHIBIDO usar frases vagas o genéricas como "cae en la trampa", "estaba defendido de forma táctica", "pierde material", "queda clavado" o "tiene un fuerte contragolpe" SIN decir exactamente qué piezas concretas intervienen.`,
    `- Paso 0 (jugada del alumno):`,
    `  1) Nombra explícitamente la jugada hecha (ej. ${branch.triggerSanEs}) y qué pieza mueve o qué pieza/peón captura y en qué casilla.`,
    `  2) Si es error, grave error o imprecisión: nombra la respuesta exacta que castiga (la jugada del paso 1), indica QUÉ pieza concreta queda indefensa, es capturada o queda clavada (y contra qué otra pieza o rey), y explica la ventaja objetiva que obtiene el rival (pieza de más, calidad, peón de más, rey expuesto, con la evaluación ${formatEval(branch.evalAfterCp, branch.mateAfter)}).`,
    `  3) Si es buena o igualdad: explica exactamente qué casillas controla, qué amenaza crea o cómo mantiene la seguridad y coordinación.`,
    `- Pasos 1..${branch.steps.length - 1}: explica cada jugada en 2 frases claras para un amateur, nombrando siempre piezas y casillas concretas (ej. "el alfil de c4 ataca f7", "la dama de d1 apunta al caballo de e4", "el caballo no puede moverse porque deja al rey en jaque").`,
    `- Usa notación española (C, A, D, T, R). Exactamente ${branch.steps.length} elementos en "steps". Sin markdown, solo JSON.`,
    `Reglas de marcas visuales (en cada paso, sobre el "FEN tras jugar"):`,
    `- "arrows" (máx. 2): solo desde una casilla donde HAYA una pieza real en ese FEN y con movimiento geométrico real de esa pieza. Colores: "red" (amenaza/pieza colgada/ataque), "green" (castigo/plan/buena jugada), "yellow" (casilla clave/vigilancia), "blue" (defensa/ruptura/control).`,
    `- "highlights" (máx. 2): círculos en casillas críticas ("red", "green", "yellow", "blue").`,
    `- "zones" (máx. 2): cuadrados coloreados para debilidades, ataques o casillas fuertes ("red", "green", "yellow", "blue", "purple").`,
  ]
    .filter(Boolean)
    .join('\n');

  const tried = new Set<string>();
  const tryModels = async (models: string[]): Promise<GroqNarrationResult | null> => {
    for (const model of models) {
      if (tried.has(model)) continue;
      tried.add(model);

      let resp = await callGroqJson(key, model, prompt, true);
      if (resp.authError) return null;

      // Some reasoning models return 400 on strict json_object validation; retry without response_format
      if (!resp.ok && resp.status === 400) {
        resp = await callGroqJson(key, model, prompt, false);
        if (resp.authError) return null;
      }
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

      const stepExplanations: string[] = [];
      const stepVisuals: GroqStepVisuals[] = [];
      let valid = true;

      for (let i = 0; i < parsed.steps.length; i++) {
        const entry = parsed.steps[i] as unknown;
        if (typeof entry === 'string' && entry.trim().length > 5) {
          stepExplanations.push(entry.trim());
          stepVisuals.push({ arrows: [], highlightSquares: [], zoneSquares: [] });
        } else if (entry && typeof entry === 'object') {
          const obj = entry as RawGroqStepObject;
          if (typeof obj.text !== 'string' || obj.text.trim().length <= 5) {
            valid = false;
            break;
          }
          stepExplanations.push(obj.text.trim());
          stepVisuals.push(sanitizeGroqStepVisuals(branch.steps[i].fenAfter, obj));
        } else {
          valid = false;
          break;
        }
      }

      if (valid) {
        const result: CachedEntry = {
          summary: parsed.summary.trim(),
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
  };

  const primaryResult = await tryModels(orderedModels(preferredModel));
  if (primaryResult) return primaryResult;

  // Auto-discover currently active models on the user's Groq account as fallback
  const discovered = await discoverActiveGroqChatModels(key);
  if (discovered.length === 0) return null;
  return tryModels(discovered);
}

export async function testGroqConnection(
  apiKey: string,
  preferredModel?: string,
): Promise<{ ok: boolean; model?: string; latencyMs?: number; error?: string }> {
  const key = apiKey.trim();
  if (!key) return { ok: false, error: 'Introduce una clave API de Groq (gsk_…).' };
  const started = Date.now();
  const tried = new Set<string>();

  const tryTestModels = async (
    models: string[],
  ): Promise<{ ok: boolean; authError?: boolean; model?: string; latencyMs?: number }> => {
    for (const model of models) {
      if (tried.has(model)) continue;
      tried.add(model);

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      try {
        const res = await fetch(GROQ_ENDPOINT, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            max_tokens: 180,
            messages: [{ role: 'user', content: 'Responde solo: OK' }],
          }),
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (res.status === 401 || res.status === 403) {
          return { ok: false, authError: true };
        }
        if (!res.ok) continue;

        return { ok: true, model, latencyMs: Date.now() - started };
      } catch {
        clearTimeout(timer);
        continue;
      }
    }
    return { ok: false };
  };

  const primary = await tryTestModels(orderedModels(preferredModel));
  if (primary.authError) {
    return { ok: false, error: 'Clave API inválida o revocada en Groq.' };
  }
  if (primary.ok) {
    return { ok: true, model: primary.model, latencyMs: primary.latencyMs };
  }

  // Fallback to live discovery of active chat models
  const discovered = await discoverActiveGroqChatModels(key);
  if (discovered.length > 0) {
    const fallback = await tryTestModels(discovered);
    if (fallback.authError) {
      return { ok: false, error: 'Clave API inválida o revocada en Groq.' };
    }
    if (fallback.ok) {
      return { ok: true, model: fallback.model, latencyMs: fallback.latencyMs };
    }
  }

  return { ok: false, error: 'No se pudo conectar con ningún modelo gratuito activo en Groq.' };
}
