import { Chess, type Square } from 'chess.js';
import { sanitizeBoardArrows } from '../engine/boardArrows';
import { formatEval, formatMoveNumber } from '../engine/chessNotation';
import { buildWhatIfCacheKey, type WhatIfBranch, type WhatIfStep } from '../engine/whatIfEngine';
import type { CoachArrow, PieceColor, ZoneSquare } from '../types/chess';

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
const CACHE_KEY = 'chessopennings_groq_cache_v4';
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

/**
 * Explicitly spells out the owner of the Stockfish score so LLMs NEVER invert '+' / '-'.
 */
export function describeEvalInSpanish(evalCp: number, mate: number | null): string {
  if (mate !== null) {
    const absM = Math.abs(mate);
    if (mate > 0) {
      return `M${absM} (MATE A FAVOR DE LAS BLANCAS en ${absM} jugadas; JAMÁS ventaja de negras)`;
    }
    return `-M${absM} (MATE A FAVOR DE LAS NEGRAS en ${absM} jugadas; JAMÁS ventaja de blancas)`;
  }
  const formatted = formatEval(evalCp, null);
  if (evalCp >= 300) {
    return `${formatted} (VENTAJA DECISIVA PARA LAS BLANCAS; '+' SIEMPRE favorece a BLANCAS, JAMÁS a negras)`;
  }
  if (evalCp >= 110) {
    return `${formatted} (VENTAJA CLARA PARA LAS BLANCAS; '+' SIEMPRE favorece a BLANCAS, JAMÁS a negras)`;
  }
  if (evalCp >= 35) {
    return `${formatted} (LIGERA VENTAJA PARA LAS BLANCAS; '+' SIEMPRE favorece a BLANCAS, JAMÁS a negras)`;
  }
  if (evalCp <= -300) {
    return `${formatted} (VENTAJA DECISIVA PARA LAS NEGRAS; '-' SIEMPRE favorece a NEGRAS, JAMÁS a blancas)`;
  }
  if (evalCp <= -110) {
    return `${formatted} (VENTAJA CLARA PARA LAS NEGRAS; '-' SIEMPRE favorece a NEGRAS, JAMÁS a blancas)`;
  }
  if (evalCp <= -35) {
    return `${formatted} (LIGERA VENTAJA PARA LAS NEGRAS; '-' SIEMPRE favorece a NEGRAS, JAMÁS a blancas)`;
  }
  return `${formatted} (POSICIÓN EQUILIBRADA / IGUALDAD)`;
}

/**
 * Strips accidental English chess terms (e.g. "Black", "White") that slip into Spanish prose.
 */
export function cleanSpanglish(text: string): string {
  return text
    .replace(/\bfor\s+Black\b/gi, 'para las negras')
    .replace(/\bfor\s+White\b/gi, 'para las blancas')
    .replace(/\bto\s+Black\b/gi, 'a las negras')
    .replace(/\bto\s+White\b/gi, 'a las blancas')
    .replace(/\bBlack\b/g, 'las negras')
    .replace(/\bWhite\b/g, 'las blancas')
    .replace(/\bblack\b/g, 'negras')
    .replace(/\bwhite\b/g, 'blancas')
    .replace(/\b(a|de|para|por|con|contra)\s+las\s+(negras|blancas)\b/gi, (_m, prep: string, color: string) => {
      const p = prep.toLowerCase();
      if (p === 'de') return `de las ${color.toLowerCase()}`;
      return `${prep} las ${color.toLowerCase()}`;
    })
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Detects blatant sign inversion in LLM narration vs Stockfish score (e.g. saying "+0.60, ventaja para negras").
 */
export function hasEvalSignInversion(
  text: string,
  evalAfterCp: number,
  mateAfter: number | null,
): boolean {
  const whiteAhead = (mateAfter !== null && mateAfter > 0) || (mateAfter === null && evalAfterCp >= 35);
  const blackAhead = (mateAfter !== null && mateAfter < 0) || (mateAfter === null && evalAfterCp <= -35);

  if (whiteAhead) {
    return (
      /(ventaja|a\s+favor|favorece|favoreciendo|mejor\s+para|superioridad)[^.]{0,35}\b(negras|negro)\b/i.test(text) ||
      /\b(negras|negro)\s+(quedan|est[aá]n|salen|se\s+quedan|tienen)\s+(?:claramente\s+|ligeramente\s+|mucho\s+)?(mejor|con\s+ventaja|por\s+delante)\b/i.test(text)
    );
  }
  if (blackAhead) {
    return (
      /(ventaja|a\s+favor|favorece|favoreciendo|mejor\s+para|superioridad)[^.]{0,35}\b(blancas|blanco)\b/i.test(text) ||
      /\b(blancas|blanco)\s+(quedan|est[aá]n|salen|se\s+quedan|tienen)\s+(?:claramente\s+|ligeramente\s+|mucho\s+)?(mejor|con\s+ventaja|por\s+delante)\b/i.test(text)
    );
  }
  return false;
}

function isSquareMentioned(text: string, square: string): boolean {
  return new RegExp(`${square}(?![0-9])`, 'i').test(text);
}

/**
 * Validates AI-suggested arrows/circles/zones against BOTH chess.js piece geometry
 * AND the actual text of that step so no unexplained orphan arrow ever appears!
 */
export function sanitizeGroqStepVisuals(
  fenAfter: string,
  raw: RawGroqStepObject,
  stepText = '',
): GroqStepVisuals {
  let chess: Chess | null = null;
  try {
    chess = new Chess(fenAfter);
  } catch {
    chess = null;
  }
  const checkMention = stepText.trim().length > 0;

  const rawArrows: CoachArrow[] = [];
  if (Array.isArray(raw.arrows)) {
    for (const a of raw.arrows) {
      if (!a || typeof a !== 'object') continue;
      const obj = a as { from?: unknown; to?: unknown; brush?: unknown };
      if (typeof obj.from !== 'string' || typeof obj.to !== 'string') continue;
      const from = obj.from.trim().toLowerCase();
      const to = obj.to.trim().toLowerCase();
      if (!SQ_RE.test(from) || !SQ_RE.test(to) || from === to) continue;
      if (checkMention && !isSquareMentioned(stepText, to) && !isSquareMentioned(stepText, from)) {
        continue;
      }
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
      if (checkMention && !isSquareMentioned(stepText, square)) continue;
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
      if (checkMention && !isSquareMentioned(stepText, square)) continue;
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

/**
 * Guarantees 1:1 visual<->text coherence on a step after Groq rewrites its explanation:
 * keeps AI visuals already verified against `stepText`, and when falling back to Stockfish
 * deterministic visuals, retains only landing square highlights + arrows/zones whose target
 * square is actually mentioned in `stepText`.
 */
export function filterVisualsToMentionedSquares(
  stepText: string,
  aiVisuals: GroqStepVisuals | undefined,
  fallbackStep: Pick<WhatIfStep, 'fenAfter' | 'to' | 'arrows' | 'highlightSquares' | 'zoneSquares'>,
): GroqStepVisuals {
  const arrows =
    aiVisuals && aiVisuals.arrows.length > 0
      ? sanitizeBoardArrows(fallbackStep.fenAfter, aiVisuals.arrows)
      : sanitizeBoardArrows(
          fallbackStep.fenAfter,
          fallbackStep.arrows.filter((a) => isSquareMentioned(stepText, a.to)),
        );

  const highlightSquares =
    aiVisuals && aiVisuals.highlightSquares.length > 0
      ? aiVisuals.highlightSquares
      : fallbackStep.highlightSquares.filter(
          (h) => h.square === fallbackStep.to || isSquareMentioned(stepText, h.square),
        );

  const zoneSquares =
    aiVisuals && aiVisuals.zoneSquares.length > 0
      ? aiVisuals.zoneSquares
      : fallbackStep.zoneSquares.filter(
          (z) => z.square === fallbackStep.to || isSquareMentioned(stepText, z.square),
        );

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
  const timer = setTimeout(() => controller.abort(), 15000);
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
  repertoireColor?: PieceColor,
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
    ? `Perspectiva OBLIGATORIA: el alumno estudia esta apertura con ${repertoireColor === 'w' ? 'BLANCAS' : 'NEGRAS'} y está probando qué pasa si su RIVAL (${deviatorLabel}) hace ${branch.triggerSanEs}. Di "Si las ${deviatorLabel.toLowerCase()} juegan ${branch.triggerSanEs}…". NUNCA digas "Jugaste ${branch.triggerSanEs}".`
    : `Perspectiva: el alumno juega con ${deviatorLabel} y prueba la jugada ${branch.triggerSanEs}. Di "Al jugar ${branch.triggerSanEs}…" o "Si juegas ${branch.triggerSanEs}…".`;

  const linesSummary = branch.steps
    .map((s, idx) => {
      const label = `${formatMoveNumber(s.plyIndex)} ${s.sanEs} (${s.from}->${s.to})`;
      const capStr = s.captured ? ` | Captura: ${CAPTURED_PIECE_ES[s.captured] ?? 'pieza'} en ${s.to}` : '';
      const nextStep = branch.steps[idx + 1];
      const nextStr = nextStep
        ? ` | Siguiente jugada exacta del motor: ${formatMoveNumber(nextStep.plyIndex)} ${nextStep.sanEs}`
        : '';
      const cueStr = s.boardVisualCue ? ` | Flecha en tablero: ${s.boardVisualCue}` : '';
      const factsStr = s.facts.length > 0 ? s.facts.join('; ') : 'continuación del motor';
      return `${idx}. ${label}${capStr}${nextStr}${cueStr} | FEN tras jugar: ${s.fenAfter} | Hechos verificados: ${factsStr}`;
    })
    .join('\n');

  const prompt = [
    `Eres un entrenador de ajedrez español MUY preciso y didáctico (explicas a jugadores amateurs).`,
    openingName ? `Apertura en estudio: ${openingName}.` : '',
    perspectiveRule,
    `Veredicto EXACTO de Stockfish 19 (prof. ${branch.depth}): ${branch.verdictLabel}.`,
    `Evaluación ANTES: ${describeEvalInSpanish(branch.baselineEvalCp, null)}.`,
    `Evaluación DESPUÉS: ${describeEvalInSpanish(branch.evalAfterCp, branch.mateAfter)}.`,
    `Secuencia EXACTA verificada por Stockfish 19 y hechos reales de chess.js (NO inventes hechos ni planes fuera de esta lista):`,
    linesSummary,
    ``,
    `Devuelve ÚNICAMENTE un JSON válido con este formato exacto:`,
    `{"summary":"resumen concreto (1-2 frases) nombrando jugada, respuesta del rival, pieza/peón afectado y ventaja objetiva con el signo correcto","steps":[${branch.steps.map((_, i) => `{"text":"explicación explícita y exacta del paso ${i} (2 frases claras para amateur)","arrows":[{"from":"e4","to":"f5","brush":"red"}],"highlights":[{"square":"f7","brush":"yellow"}],"zones":[{"square":"d5","tone":"green"}]}`).join(',')}]}`,
    `REGLAS INQUEBRANTABLES:`,
    `1. IDIOMA 100% ESPAÑOL: JAMÁS uses palabras en inglés como "Black", "White", "check", "pin" o "fork". Usa siempre "las negras", "las blancas", notación española (C, A, D, T, R).`,
    `2. SIGNO DE EVALUACIÓN: '+' es SIEMPRE ventaja para las BLANCAS. '-' es SIEMPRE ventaja para las NEGRAS. JAMÁS digas "+0.60 ventaja para negras".`,
    `3. HECHOS CERRADOS (CERO ALUCINACIONES): apóyate ÚNICAMENTE en los "Hechos verificados" y la secuencia exacta de Stockfish. PROHIBIDO inventar planes futuros que no aparecen en la secuencia (ej. no digas "prepara ...b6" ni "libera la torre de h8" si hay piezas bloqueándola). PROHIBIDO decir que existe un peón en una casilla donde los hechos indiquen "NO hay peón en ...". PROHIBIDO decir que tras recapturar un peón ese peón queda "sin defensa" (ya fue capturado).`,
    `4. SINCRONIZACIÓN 1:1 CON FLECHAS: si un paso incluye "Flecha en tablero: ...", menciona explícitamente esa jugada/casilla en tu explicación de ese paso. Si sugieres flechas/casillas en el JSON, deben aparecer literalmente mencionadas en el "text" de ese mismo paso.`,
    `5. SIN FRASES VAGAS: prohibido decir "cae en la trampa" o "estaba defendido de forma táctica" sin nombrar exactamente qué pieza captura, defiende o ataca a cuál.`,
    `6. Exactamente ${branch.steps.length} elementos en "steps". Sin markdown, solo JSON.`,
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
          const obj = entry as RawGroqStepObject;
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

      // Reject response if model blatantly inverted the evaluation sign ('+' vs '-')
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
