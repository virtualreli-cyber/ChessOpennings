import { formatEval, formatMoveNumber } from '../engine/chessNotation';
import type { WhatIfBranch } from '../engine/whatIfEngine';

export interface GroqModelOption {
  id: string;
  label: string;
  note: string;
}

export const GROQ_MODELS: GroqModelOption[] = [
  {
    id: 'llama-3.3-70b-versatile',
    label: 'Llama 3.3 70B',
    note: 'Recomendado · Mejor análisis en español',
  },
  {
    id: 'meta-llama/llama-4-scout-17b-16e-instruct',
    label: 'Llama 4 Scout',
    note: 'Rápido · Muy buen equilibrio',
  },
  {
    id: 'llama-3.1-8b-instant',
    label: 'Llama 3.1 8B',
    note: 'Ultra-rápido · Límite diario alto',
  },
];

export interface GroqNarrationResult {
  summary: string;
  stepExplanations: string[];
  modelUsed: string;
  fromCache: boolean;
}

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const CACHE_KEY = 'chessopennings_groq_cache_v1';
const MAX_CACHE_ENTRIES = 150;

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
  if (preferredModel && preferredModel.trim()) {
    return [preferredModel.trim(), ...base.filter((id) => id !== preferredModel.trim())];
  }
  return base;
}

/**
 * Optional Groq AI narrator for Stockfish-verified «¿Y si...?» deviations.
 * Stockfish 19 ALWAYS computes the legal moves and evaluations first; Groq only
 * translates those verified facts into crisp, amateur-friendly Spanish prose.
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

  for (const model of orderedModels(preferredModel)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          temperature: 0.35,
          max_tokens: 700,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Respondes siempre con JSON estricto en español pedagógico de ajedrez. Jamás contradices los datos del motor Stockfish.',
            },
            { role: 'user', content: prompt },
          ],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) return null; // invalid key, don't spam models
        continue; // try fallback model on 404/429/5xx
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const rawContent = data.choices?.[0]?.message?.content;
      if (!rawContent) continue;

      const parsed = JSON.parse(rawContent) as {
        summary?: string;
        steps?: string[];
      };
      if (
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
    } catch {
      clearTimeout(timer);
      continue;
    }
  }

  return null;
}

export async function testGroqConnection(
  apiKey: string,
  preferredModel?: string,
): Promise<{ ok: boolean; model?: string; latencyMs?: number; error?: string }> {
  const key = apiKey.trim();
  if (!key) return { ok: false, error: 'Introduce una clave API de Groq (gsk_…).' };
  const started = Date.now();

  for (const model of orderedModels(preferredModel)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          max_tokens: 24,
          messages: [{ role: 'user', content: 'Responde solo: OK' }],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.status === 401 || res.status === 403) {
        return { ok: false, error: 'Clave API inválida o revocada en Groq.' };
      }
      if (!res.ok) continue;

      return { ok: true, model, latencyMs: Date.now() - started };
    } catch {
      clearTimeout(timer);
      continue;
    }
  }

  return { ok: false, error: 'No se pudo conectar con ningún modelo gratuito de Groq.' };
}
