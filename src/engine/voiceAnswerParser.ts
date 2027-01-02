import {
  VIS_MIX_TOPICS,
  type VisDrillId,
  type VisDrillQuestion,
  type VisMixTopicId,
} from './visualizationDrills';

/**
 * Pure TypeScript Spanish voice answer & command parser for Car Mode.
 * Zero React/DOM dependencies (except the browser capability helper) so it is 100% unit-testable.
 */

export const CAR_MODE_DRILL_IDS: readonly VisDrillId[] = [
  'square-color',
  'same-color',
  'quadrants',
  'piece-attack',
  'knight-distance',
  'attack-relations',
  'move-sequence',
];

export const CAR_MODE_MIX_POOL: readonly VisDrillId[] = [
  'square-color',
  'same-color',
  'quadrants',
  'piece-attack',
  'knight-distance',
  'attack-relations',
];

/** All granular topics compatible with hands-free audio/voice play in Car Mode. */
export const CAR_MODE_TOPICS: readonly VisMixTopicId[] = VIS_MIX_TOPICS.filter(
  (t) => t.voiceCompatible,
).map((t) => t.id);

export const CAR_MODE_DEFAULT_MIX_TOPICS: readonly VisMixTopicId[] = [
  'square-color',
  'bishop-diagonals',
  'knight-jumps',
];

export type VoiceControlCommand = 'pause' | 'repeat' | 'skip';

export interface BrowserSpeechRecognitionResultItem {
  transcript: string;
  confidence?: number;
}

export interface BrowserSpeechRecognitionResult extends ArrayLike<BrowserSpeechRecognitionResultItem> {
  isFinal?: boolean;
}

export interface BrowserSpeechRecognitionEvent {
  resultIndex?: number;
  results: ArrayLike<BrowserSpeechRecognitionResult>;
}

export interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous?: boolean;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

export type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognition;

export function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: BrowserSpeechRecognitionCtor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function extractTranscriptAlternatives(
  ev: BrowserSpeechRecognitionEvent,
  fromIndex?: number,
): string[] {
  const out: string[] = [];
  if (!ev.results || ev.results.length === 0) return out;
  const startIdx = Math.max(0, fromIndex ?? ev.resultIndex ?? 0);
  for (let r = startIdx; r < ev.results.length; r++) {
    const res = ev.results[r];
    if (!res || res.isFinal === false) continue;
    for (let i = 0; i < res.length; i++) {
      const t = res[i]?.transcript?.trim();
      if (t && !out.includes(t)) out.push(t);
    }
  }
  return out;
}

export function normalizeSpanishTranscript(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseVoiceControlCommand(raw: string): VoiceControlCommand | null {
  const norm = normalizeSpanishTranscript(raw);
  if (!norm) return null;

  if (/\b(pausa|pausar|para|parar|deten|detener|stop|espera)\b/.test(norm)) {
    return 'pause';
  }
  if (/\b(repite|repetir|repitelo|otra vez|de nuevo)\b/.test(norm)) {
    return 'repeat';
  }
  if (/\b(siguiente|salta|saltar|pasa|pasar|omitir)\b/.test(norm)) {
    return 'skip';
  }
  return null;
}

function parseSquareColor(norm: string): 'light' | 'dark' | null {
  const hasLight = /\b(clara|claro|blanca|blanco|luz|clarita)\b/.test(norm);
  const hasDark = /\b(oscura|oscuro|negra|negro|oscurita)\b/.test(norm);
  if (hasLight && !hasDark) return 'light';
  if (hasDark && !hasLight) return 'dark';
  return null;
}

function parseYesNo(norm: string): 'yes' | 'no' | null {
  const hasNo = /\b(no|falso|distinto|distinta|diferente|ninguna|ninguno|nunca|sin ataque|no ataca|no esta)\b/.test(
    norm,
  );
  const hasYes = /\b(si|correcto|verdadero|ataca|mismo|igual|hay ataque|afirmativo|claro que si|si esta)\b/.test(
    norm,
  );
  if (hasNo && !hasYes) return 'no';
  if (hasYes && !hasNo) return 'yes';
  // If both appear (e.g. "no ataca" contains "ataca"), prioritize explicit negation.
  if (/\bno\b/.test(norm)) return 'no';
  return null;
}

function parseQuadrant(norm: string): 'NO' | 'NE' | 'SO' | 'SE' | null {
  if (/\b(noroeste|norte oeste|arriba izquierda|superior izquierda|no)\b/.test(norm)) {
    return 'NO';
  }
  if (/\b(noreste|norte este|arriba derecha|superior derecha|ne)\b/.test(norm)) {
    return 'NE';
  }
  if (/\b(suroeste|sur oeste|abajo izquierda|inferior izquierda|so)\b/.test(norm)) {
    return 'SO';
  }
  if (/\b(sureste|sur este|abajo derecha|inferior derecha|se)\b/.test(norm)) {
    return 'SE';
  }
  return null;
}

function parseKnightDistance(norm: string): '1' | '2' | '3' | '4+' | null {
  if (/\b(4|cuatro|5|cinco|6|seis|mas|cuatro o mas|mas de tres)\b/.test(norm)) return '4+';
  if (/\b(3|tres)\b/.test(norm)) return '3';
  if (/\b(2|dos)\b/.test(norm)) return '2';
  if (/\b(1|uno|un|una)\b/.test(norm)) return '1';
  return null;
}

const NUMBER_WORDS: Array<[RegExp, number]> = [
  [/\b(0|cero|ninguna)\b/, 0],
  [/\b(1|una|uno|un)\b/, 1],
  [/\b(2|dos)\b/, 2],
  [/\b(3|tres)\b/, 3],
  [/\b(4|cuatro)\b/, 4],
  [/\b(5|cinco)\b/, 5],
  [/\b(6|seis)\b/, 6],
  [/\b(7|siete)\b/, 7],
  [/\b(8|ocho)\b/, 8],
];

function parseMoveSequence(norm: string, question: VisDrillQuestion): string | null {
  const choices = question.choices ?? [];
  if (choices.length === 0) return null;

  // Case 1: numeric graveyard count choices ("0", "1", "2", ...)
  if (choices.every((c) => /^\d+$/.test(c.id))) {
    for (const [re, num] of NUMBER_WORDS) {
      if (re.test(norm)) {
        const match = choices.find((c) => Number(c.id) === num);
        if (match) return match.id;
      }
    }
    return null;
  }

  // Case 2: piece description choices ("Peón blanco", "Dama negra", "Casilla vacía", ...)
  const wantsEmpty = /\b(vacia|vacio|nada|libre)\b/.test(norm);
  if (wantsEmpty) {
    const empty = choices.find((c) => normalizeSpanishTranscript(c.label).includes('vacia'));
    if (empty) return empty.id;
  }

  const colorToken = /\b(blanca|blanco)\b/.test(norm)
    ? 'blanc'
    : /\b(negra|negro)\b/.test(norm)
      ? 'negr'
      : null;

  const pieceTokens: Array<[RegExp, string]> = [
    [/\b(peon)\b/, 'peon'],
    [/\b(caballo)\b/, 'caballo'],
    [/\b(alfil)\b/, 'alfil'],
    [/\b(torre)\b/, 'torre'],
    [/\b(dama|reina)\b/, 'dama'],
    [/\b(rey)\b/, 'rey'],
  ];

  const matchedPiece = pieceTokens.find(([re]) => re.test(norm))?.[1] ?? null;
  if (matchedPiece && colorToken) {
    const exact = choices.find((c) => {
      const l = normalizeSpanishTranscript(c.label);
      return l.includes(matchedPiece) && l.includes(colorToken);
    });
    if (exact) return exact.id;
  }
  if (matchedPiece) {
    const onlyMatches = choices.filter((c) =>
      normalizeSpanishTranscript(c.label).includes(matchedPiece),
    );
    if (onlyMatches.length === 1) return onlyMatches[0].id;
  }
  return null;
}

/**
 * Maps a raw Spanish speech transcript to a valid choice ID for the given drill question.
 * Returns `null` when the transcript does not match a recognizable answer.
 */
export function parseVoiceAnswerForQuestion(
  raw: string,
  question: VisDrillQuestion,
): string | null {
  const norm = normalizeSpanishTranscript(raw);
  if (!norm) return null;

  switch (question.drillId) {
    case 'square-color':
      return parseSquareColor(norm);
    case 'same-color':
    case 'piece-attack':
    case 'attack-relations':
      return parseYesNo(norm);
    case 'quadrants':
      return parseQuadrant(norm);
    case 'knight-distance':
      return parseKnightDistance(norm);
    case 'move-sequence':
      return parseMoveSequence(norm, question);
    default:
      return null;
  }
}

export type MeaningfulVoiceResult =
  | { kind: 'command'; command: VoiceControlCommand; transcript: string }
  | { kind: 'answer'; choiceId: string; transcript: string }
  | { kind: 'noise'; transcript: string };

/**
 * Evaluates all speech recognition alternatives in order and returns the first
 * meaningful control command or valid answer for `question`. Anything else is
 * classified as `'noise'` so the microphone keeps listening in unlimited/long mode.
 */
export function resolveMeaningfulVoiceInput(
  alternatives: string[],
  question: VisDrillQuestion,
): MeaningfulVoiceResult {
  for (const raw of alternatives) {
    const cmd = parseVoiceControlCommand(raw);
    if (cmd) return { kind: 'command', command: cmd, transcript: raw };
  }
  for (const raw of alternatives) {
    const ans = parseVoiceAnswerForQuestion(raw, question);
    if (ans !== null) return { kind: 'answer', choiceId: ans, transcript: raw };
  }
  return { kind: 'noise', transcript: alternatives[0] ?? '' };
}
