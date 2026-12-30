import { formatEval, formatMoveNumber } from '../engine/chessNotation';
import type { WhatIfBranch } from '../engine/whatIfEngine';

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

export interface GroqNarrationResult {
  summary: string;
  stepExplanations: string[];
  modelUsed: string;
  fromCache: boolean;
}

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS_ENDPOINT = 'https://api.groq.com/openai/v1/models';
const CACHE_KEY = 'chessopennings_groq_cache_v1';
const MAX_CACHE_ENTRIES = 150;
const MODEL_DISCOVERY_TTL_MS = 10 * 60 * 1000;
const NON_CHAT_MODEL_RE = /whisper|orpheus|guard|safeguard|tts|embed|audio|speech|vision/i;

let discoveredModelsCache: { keyPrefix: string; models: string[]; fetchedAt: number } | null = null;

interface CachedEntry {
  summary: string;
  stepExplanations: string[];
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

function buildBranchCacheKey(branch: WhatIfBranch): string {
  const pv = branch.steps.map((s) => s.uci).join(',');
  return `${branch.triggerFenBefore}|${branch.triggerUci}|${pv}`;
}

function orderedModels(preferredModel?: string): string[] {
  const base = GROQ_MODELS.map((m) => m.id);
  const pref = preferredModel?.trim();
  if (pref && base.includes(pref)) {
    return [pref, ...base.filter((id) => id !== pref)];
  }
  return base;
}

function extractJsonObject(raw: string): { summary?: string; steps?: string[] } | null {
  const cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  const tryParse = (s: string) => {
    try {
      return JSON.parse(s) as { summary?: string; steps?: string[] };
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
      temperature: 0.35,
      max_tokens: 1400,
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
      modelUsed: cached.modelUsed,
      fromCache: true,
    };
  }

  const linesSummary = branch.steps
    .map((s, idx) => {
      const label = `${formatMoveNumber(s.plyIndex)} ${s.sanEs}`;
      const factsStr = s.facts.length > 0 ? s.facts.join('; ') : 'continuación del motor';
      return `${idx}. ${label} | Hechos verificados: ${factsStr}`;
    })
    .join('\n');

  const prompt = [
    `Eres un maestro de ajedrez español muy claro y cercano (estilo clase práctica para amateurs).`,
    openingName ? `Apertura en estudio: ${openingName}.` : '',
    `El usuario probó una jugada fuera de la línea: ${branch.triggerSanEs} (${branch.deviator === 'w' ? 'Blancas' : 'Negras'}).`,
    `Veredicto EXACTO de Stockfish 19 (prof. ${branch.depth}): ${branch.verdictLabel}. Evaluación antes: ${formatEval(branch.baselineEvalCp)}. Evaluación después: ${formatEval(branch.evalAfterCp, branch.mateAfter)}.`,
    `Secuencia EXACTA calculada por Stockfish 19 (NO inventes otras jugadas ni cambies el veredicto):`,
    linesSummary,
    ``,
    `Devuelve ÚNICAMENTE un JSON válido con este formato exacto:`,
    `{"summary":"frase breve (1-2 frases) resumiendo por qué es buena/igual/error","steps":[${branch.steps.map((_, i) => `"explicación jugada ${i} (1-2 frases claras, por qué funciona o falla, sin repetir lo obvio)"`).join(',')}]}`,
    `Reglas: usa notación española (C, A, D, T, R). Exactamente ${branch.steps.length} elementos en "steps". Sin markdown, solo JSON.`,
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
        parsed &&
        typeof parsed.summary === 'string' &&
        Array.isArray(parsed.steps) &&
        parsed.steps.length === branch.steps.length &&
        parsed.steps.every((x) => typeof x === 'string' && x.trim().length > 5)
      ) {
        const result: CachedEntry = {
          summary: parsed.summary.trim(),
          stepExplanations: parsed.steps.map((s) => s.trim()),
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
