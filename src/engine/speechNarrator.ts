import { formatMoveNumber, sanToSpokenSpanish } from './chessNotation';
import type { AnnotatedPly } from '../types/chess';

type SpeakingListener = (isSpeaking: boolean) => void;

export interface SpanishVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  genderHint: 'Hombre' | 'Mujer' | 'Neutro';
  qualityScore: number;
  label: string;
}

const NOVELTY_OR_ROBOTIC_PATTERNS = [
  /\beddy\b/i,
  /\bflo\b/i,
  /\bgrandma\b/i,
  /\bgrandpa\b/i,
  /\breed\b/i,
  /\brocko\b/i,
  /\bsandy\b/i,
  /\bshelley\b/i,
  /\bbells\b/i,
  /\bboing\b/i,
  /\bbubbles\b/i,
  /\bcellos\b/i,
  /\btrinoids\b/i,
  /\bwhisper\b/i,
  /\bzarvox\b/i,
  /\balbert\b/i,
  /\bbad news\b/i,
  /\bbahh\b/i,
  /\bgood news\b/i,
  /\bjester\b/i,
  /\borgan\b/i,
  /\bsuperstar\b/i,
  /\bwobble\b/i,
  /\bespeak\b/i,
];

const PREMIUM_NATURAL_PATTERNS = [
  /premium/i,
  /enhanced/i,
  /mejorad/i,
  /natural/i,
  /neural/i,
  /\bsiri\b/i,
  /online/i,
  /google\s+espa/i,
  /wavenet/i,
];

const PREFERRED_NATURAL_NAMES = [
  /\bm[oó]nica\b/i,
  /\bjorge\b/i,
  /\bmarisol\b/i,
  /\bpaulina\b/i,
  /\bluc[ií]a\b/i,
  /\b[aá]lvaro\b/i,
  /\belvira\b/i,
  /\belena\b/i,
  /\bdiego\b/i,
  /\bcarlos\b/i,
  /\bisabela\b/i,
  /\bsof[ií]a\b/i,
  /\bdalia\b/i,
  /\bpaloma\b/i,
  /\benrique\b/i,
];

const MALE_NAME_PATTERNS = [
  /\bjorge\b/i,
  /\bdiego\b/i,
  /\bjuan\b/i,
  /\bcarlos\b/i,
  /\balonso\b/i,
  /\b[aá]lvaro\b/i,
  /\bpablo\b/i,
  /\bantonio\b/i,
  /\benrique\b/i,
  /\bra[uú]l\b/i,
  /\bsergio\b/i,
  /\bmiguel\b/i,
  /\bmateo\b/i,
  /\bmanuel\b/i,
  /\btom[aá]s\b/i,
  /\bmale\b/i,
  /\bhombre\b/i,
  /\bmasculin/i,
];

const FEMALE_NAME_PATTERNS = [
  /\bm[oó]nica\b/i,
  /\bpaulina\b/i,
  /\bluc[ií]a\b/i,
  /\belena\b/i,
  /\belvira\b/i,
  /\bmarisol\b/i,
  /\bang[eé]lica\b/i,
  /\bfrancisca\b/i,
  /\blaura\b/i,
  /\bhelena\b/i,
  /\bsabina\b/i,
  /\bsof[ií]a\b/i,
  /\bpaloma\b/i,
  /\bconchita\b/i,
  /\bdalia\b/i,
  /\bisabela\b/i,
  /\bfemale\b/i,
  /\bmujer\b/i,
  /\bfemenin/i,
];

function inferGender(name: string): 'Hombre' | 'Mujer' | 'Neutro' {
  if (MALE_NAME_PATTERNS.some((r) => r.test(name))) return 'Hombre';
  if (FEMALE_NAME_PATTERNS.some((r) => r.test(name))) return 'Mujer';
  return 'Neutro';
}

function regionShort(lang: string): string {
  const lower = lang.toLowerCase();
  if (lower.includes('es-es')) return 'España';
  if (lower.includes('es-mx')) return 'México';
  if (lower.includes('es-ar')) return 'Argentina';
  if (lower.includes('es-co')) return 'Colombia';
  if (lower.includes('es-us')) return 'EE. UU.';
  if (lower.includes('es-419')) return 'LatAm';
  return 'Español';
}

function scoreNaturalVoice(v: SpeechSynthesisVoice): number {
  const name = v.name || '';
  if (NOVELTY_OR_ROBOTIC_PATTERNS.some((rx) => rx.test(name))) return -500;

  let score = 0;
  if (PREMIUM_NATURAL_PATTERNS.some((rx) => rx.test(name))) score += 120;
  if (PREFERRED_NATURAL_NAMES.some((rx) => rx.test(name))) score += 45;
  if (v.lang.toLowerCase() === 'es-es') score += 30;
  else if (v.lang.toLowerCase() === 'es-mx' || v.lang.toLowerCase() === 'es-us') score += 12;
  // Network/Neural voices on Chrome/Edge (localService === false) are often much more natural
  if (!v.localService && /google|microsoft|natural|online/i.test(name)) score += 60;
  if (v.default) score += 8;
  return score;
}

/**
 * Curates AT MOST 4 of the most natural Spanish voices on the user's device,
 * filtering out robotic/novelty voices and balancing Male & Female options cleanly.
 */
export function selectTopNaturalVoices(
  rawVoices: SpeechSynthesisVoice[],
  maxVoices = 4,
): SpanishVoiceOption[] {
  const spanish = rawVoices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (spanish.length === 0) return [];

  const scored: SpanishVoiceOption[] = [];
  const seenBaseNames = new Set<string>();

  const sortedRaw = [...spanish].sort((a, b) => scoreNaturalVoice(b) - scoreNaturalVoice(a));

  for (const v of sortedRaw) {
    const qualityScore = scoreNaturalVoice(v);
    if (qualityScore < 0) continue; // skip novelty/robotic voices completely

    const cleanName = v.name
      .replace(/\s*\((Spanish|Español).*?\)/i, '')
      .replace(/\s*-\s*Spanish.*$/i, '')
      .replace(/\bMicrosoft\s+/i, '')
      .replace(/\bOnline\s*\(Natural\)/i, '')
      .replace(/\s*\((Enhanced|Premium|Mejorada|Natural)\)/i, '')
      .trim();

    // Deduplicate same voice name (keeps the highest-quality Enhanced/Premium variant!)
    const dedupKey = `${cleanName.toLowerCase()}|${v.lang.toLowerCase()}`;
    if (seenBaseNames.has(dedupKey)) continue;
    seenBaseNames.add(dedupKey);

    const genderHint = inferGender(v.name);
    const region = regionShort(v.lang);
    const tag = genderHint === 'Neutro' ? region : `${genderHint} · ${region}`;

    scored.push({
      voiceURI: v.voiceURI,
      name: cleanName || v.name,
      lang: v.lang,
      genderHint,
      qualityScore,
      label: `${cleanName || v.name} (${tag})`,
    });
  }

  // Fallback if device only had filtered voices
  if (scored.length === 0) {
    return spanish.slice(0, maxVoices).map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      genderHint: inferGender(v.name),
      qualityScore: 0,
      label: `${v.name} (${regionShort(v.lang)})`,
    }));
  }

  // Pick a balanced curated set of up to 4: up to 2 best Male + up to 2 best Female, then fill remaining
  const males = scored.filter((o) => o.genderHint === 'Hombre');
  const females = scored.filter((o) => o.genderHint === 'Mujer');
  const neutrals = scored.filter((o) => o.genderHint === 'Neutro');

  const picked: SpanishVoiceOption[] = [];
  const pickedUris = new Set<string>();
  const addVoice = (v?: SpanishVoiceOption) => {
    if (!v || pickedUris.has(v.voiceURI) || picked.length >= maxVoices) return;
    pickedUris.add(v.voiceURI);
    picked.push(v);
  };

  addVoice(females[0]);
  addVoice(males[0]);
  addVoice(females[1]);
  addVoice(males[1]);

  for (const v of [...scored, ...neutrals]) {
    addVoice(v);
  }

  return picked.slice(0, maxVoices);
}

/**
 * Browser Web Speech API Spanish narrator using natural device voices (no synthetic pitch distortion).
 */
class SpeechNarratorService {
  private listeners = new Set<SpeakingListener>();
  private speaking = false;
  public enabled = true;
  public rate = 1.0;
  public preferredVoiceURI: string | null = null;

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public isSpeaking(): boolean {
    return this.speaking;
  }

  public subscribe(listener: SpeakingListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(state: boolean) {
    this.speaking = state;
    for (const l of this.listeners) l(state);
  }

  public stop(): void {
    if (!this.isSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser quirks
    }
    this.emit(false);
  }

  public listSpanishVoices(): SpanishVoiceOption[] {
    if (!this.isSupported()) return [];
    return selectTopNaturalVoices(window.speechSynthesis.getVoices(), 4);
  }

  private pickVoice(): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    if (this.preferredVoiceURI) {
      const exact = voices.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (exact) return exact;
    }

    const top = selectTopNaturalVoices(voices, 4);
    if (top.length > 0) {
      const best = voices.find((v) => v.voiceURI === top[0].voiceURI);
      if (best) return best;
    }

    return voices.find((v) => v.lang.toLowerCase().startsWith('es')) ?? null;
  }

  public speakText(
    text: string,
    override?: { voiceURI?: string | null; rate?: number },
  ): void {
    if (!this.enabled || !this.isSupported() || !text.trim()) return;
    this.stop();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = Math.max(0.85, Math.min(1.25, override?.rate ?? this.rate));
      utterance.pitch = 1.0; // Always keep natural pitch (zero synthetic distortion!)

      const voices = window.speechSynthesis.getVoices();
      const targetVoice = override?.voiceURI
        ? voices.find((v) => v.voiceURI === override.voiceURI) ?? this.pickVoice()
        : this.pickVoice();

      if (targetVoice) {
        utterance.voice = targetVoice;
        utterance.lang = targetVoice.lang || 'es-ES';
      }

      utterance.onstart = () => this.emit(true);
      utterance.onend = () => this.emit(false);
      utterance.onerror = () => this.emit(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      this.emit(false);
    }
  }

  public speakPly(ply: AnnotatedPly, plyIndex: number, includeDetails = false): void {
    const colorLabel = plyIndex % 2 === 0 ? 'Blancas juegan' : 'Negras juegan';
    const spokenMove = sanToSpokenSpanish(ply.san);
    const moveNum = formatMoveNumber(plyIndex).replace('.', '');
    const core = `Jugada ${moveNum}. ${colorLabel} ${spokenMove}. ${ply.narracion}`;
    const extra = includeDetails
      ? ` Amenaza: ${ply.amenaza} Intención: ${ply.intencion}`
      : '';
    this.speakText(`${core}${extra}`);
  }

  public previewVoice(voiceURI?: string | null): void {
    const prevEnabled = this.enabled;
    this.enabled = true;
    this.speakText(
      'Hola, soy tu entrenador de ChessOpennings. Vamos a dominar tus aperturas con explicaciones claras.',
      { voiceURI: voiceURI ?? this.preferredVoiceURI },
    );
    this.enabled = prevEnabled;
  }
}

export const speechNarrator = new SpeechNarratorService();
