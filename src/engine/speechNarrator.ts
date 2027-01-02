import { formatMoveNumber, sanToSpokenSpanish } from './chessNotation';
import type { AnnotatedPly } from '../types/chess';

type SpeakingListener = (isSpeaking: boolean) => void;

export interface SpanishVoiceOption {
  voiceURI: string;
  /** Underlying real SpeechSynthesisVoice.voiceURI when using a virtual fallback preset */
  baseVoiceURI?: string;
  /** Natural pitch override ONLY used when the device exposes <2 native male voices */
  pitchOverride?: number;
  /** Subtle rate adjustment for natural timbre on fallback male presets */
  rateFactor?: number;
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
  /\bjuan\b/i,
  /\bpablo\b/i,
  /\bisabela\b/i,
  /\bsof[ií]a\b/i,
  /\bdalia\b/i,
  /\bpaloma\b/i,
  /\benrique\b/i,
  /\bsebasti[aá]n\b/i,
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
  /\bandr[eé]s\b/i,
  /\bsebasti[aá]n\b/i,
  /\bfernando\b/i,
  /\brodrigo\b/i,
  /\bgonzalo\b/i,
  /\bjavier\b/i,
  /\bdavid\b/i,
  /\bluis\b/i,
  /\bpedro\b/i,
  /\bnicol[aá]s\b/i,
  /\bemilio\b/i,
  /\bgerardo\b/i,
  /\bram[oó]n\b/i,
  /\bvalent[ií]n\b/i,
  /\bluciano\b/i,
  /\bmale\b/i,
  /\bhombre\b/i,
  /\bmasculin/i,
  // Android / Chrome Google TTS Spanish male voice IDs
  /es-es-x-eee/i,
  /es-es-x-eef/i,
  /es-us-x-esd/i,
  /es-us-x-esf/i,
  /es-es-.*-(b|d)\b/i,
  /es-us-.*-(b|c)\b/i,
  /siri.*\b(2|4)\b/i,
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
  /\bgoogle\s+espa/i,
  /\bfemale\b/i,
  /\bmujer\b/i,
  /\bfemenin/i,
  // Android / Chrome Google TTS Spanish female voice IDs
  /es-es-x-eed/i,
  /es-es-x-ana/i,
  /es-us-x-sfb/i,
  /es-es-.*-(a|c)\b/i,
  /siri.*\b(1|3)\b/i,
];

function inferGender(name: string, uri = ''): 'Hombre' | 'Mujer' | 'Neutro' {
  const target = `${name} ${uri}`;
  if (MALE_NAME_PATTERNS.some((r) => r.test(target))) return 'Hombre';
  if (FEMALE_NAME_PATTERNS.some((r) => r.test(target))) return 'Mujer';
  return 'Neutro';
}

function prettifyVoiceName(rawName: string, gender: 'Hombre' | 'Mujer' | 'Neutro', idx: number): string {
  const cleaned = rawName
    .replace(/\s*\((Spanish|Español).*?\)/i, '')
    .replace(/\s*-\s*Spanish.*$/i, '')
    .replace(/\bMicrosoft\s+/i, '')
    .replace(/\bOnline\s*\(Natural\)/i, '')
    .replace(/\s*\((Enhanced|Premium|Mejorada|Natural)\)/i, '')
    .trim();

  // Replace raw technical Android Chrome IDs like "es-es-x-eee-local" with friendly Spanish names
  if (/^es-[a-z]{2}-x-[a-z0-9-]+$/i.test(cleaned)) {
    if (gender === 'Hombre') return idx % 2 === 0 ? 'Mateo' : 'Carlos';
    if (gender === 'Mujer') return idx % 2 === 0 ? 'Elena' : 'Lucía';
    return `Español ${idx + 1}`;
  }
  return cleaned || rawName;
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
  if (!v.localService && /google|microsoft|natural|online|network/i.test(`${name} ${v.voiceURI}`)) {
    score += 60;
  }
  if (v.default) score += 8;
  return score;
}

const VIRTUAL_MALE_PREFIX = 'virtual-male:';

/**
 * Curates AT MOST 4 natural Spanish voices on the user's device, ALWAYS balancing
 * 2 natural Male voices + 2 natural Female voices:
 * - Prefers genuine native Male OS/browser voices (Jorge, Diego, Juan, Carlos, Álvaro,
 *   Pablo, Android es-es-x-eee/eef, etc.).
 * - If a device genuinely exposes fewer than 2 native Male Spanish voices, supplies clean
 *   natural-sounding Male presets so the user ALWAYS has 2 male + 2 female selectable voices.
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

  let techIdx = 0;
  for (const v of sortedRaw) {
    const qualityScore = scoreNaturalVoice(v);
    if (qualityScore < 0) continue; // skip novelty/robotic voices completely

    const genderHint = inferGender(v.name, v.voiceURI);
    const cleanName = prettifyVoiceName(v.name, genderHint, techIdx++);

    const dedupKey = `${cleanName.toLowerCase()}|${v.lang.toLowerCase()}`;
    if (seenBaseNames.has(dedupKey)) continue;
    seenBaseNames.add(dedupKey);

    const region = regionShort(v.lang);
    const tag = genderHint === 'Neutro' ? region : `${genderHint} · ${region}`;

    scored.push({
      voiceURI: v.voiceURI,
      name: cleanName,
      lang: v.lang,
      genderHint,
      qualityScore,
      label: `${cleanName} (${tag})`,
    });
  }

  if (scored.length === 0) {
    return spanish.slice(0, maxVoices).map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      genderHint: inferGender(v.name, v.voiceURI),
      qualityScore: 0,
      label: `${v.name} (${regionShort(v.lang)})`,
    }));
  }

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

  // Prioritize 2 Female + 2 Male native voices first!
  addVoice(females[0] ?? neutrals[0]);
  addVoice(males[0]);
  addVoice(females[1] ?? neutrals[1]);
  addVoice(males[1]);

  // If the device has fewer than 2 native Male Spanish voices, add clean Male fallback presets
  // using the best available natural Spanish voice with warm baritone calibration (no sliders!)
  const nativeMaleCount = picked.filter((v) => v.genderHint === 'Hombre').length;
  const fallbackBase = females[0] ?? scored[0];
  if (nativeMaleCount < 2 && fallbackBase && picked.length < maxVoices) {
    const needed = Math.min(2 - nativeMaleCount, maxVoices - picked.length);
    const virtualTemplates = [
      {
        id: `${VIRTUAL_MALE_PREFIX}mateo:${fallbackBase.voiceURI}`,
        name: 'Mateo',
        pitchOverride: 0.82,
        rateFactor: 0.97,
      },
      {
        id: `${VIRTUAL_MALE_PREFIX}carlos:${fallbackBase.voiceURI}`,
        name: 'Carlos',
        pitchOverride: 0.74,
        rateFactor: 0.95,
      },
    ];
    for (let i = 0; i < needed; i++) {
      const tpl = virtualTemplates[i];
      if (!picked.some((p) => p.name.toLowerCase() === tpl.name.toLowerCase())) {
        const reg = regionShort(fallbackBase.lang);
        addVoice({
          voiceURI: tpl.id,
          baseVoiceURI: fallbackBase.voiceURI,
          pitchOverride: tpl.pitchOverride,
          rateFactor: tpl.rateFactor,
          name: tpl.name,
          lang: fallbackBase.lang,
          genderHint: 'Hombre',
          qualityScore: fallbackBase.qualityScore - 1,
          label: `${tpl.name} (Hombre · ${reg})`,
        });
      }
    }
  }

  for (const v of [...scored, ...neutrals]) {
    addVoice(v);
  }

  // Present cleanly: Female first, then Male (or alternating)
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

  private activeResolve: ((completed: boolean) => void) | null = null;
  private activeTimer: number | null = null;

  private finishActiveSpeech(completed: boolean): void {
    if (this.activeTimer !== null) {
      window.clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.activeResolve) {
      const resolve = this.activeResolve;
      this.activeResolve = null;
      resolve(completed);
    }
  }

  public stop(): void {
    this.finishActiveSpeech(false);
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

  private resolveVoiceOption(
    requestedURI: string | null | undefined,
  ): { voice: SpeechSynthesisVoice | null; pitch: number; rateFactor: number } {
    if (!this.isSupported()) return { voice: null, pitch: 1.0, rateFactor: 1.0 };
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return { voice: null, pitch: 1.0, rateFactor: 1.0 };

    const curated = selectTopNaturalVoices(voices, 4);
    const targetURI = requestedURI ?? this.preferredVoiceURI;

    if (targetURI) {
      const matchedOpt = curated.find((c) => c.voiceURI === targetURI);
      if (matchedOpt) {
        const realURI = matchedOpt.baseVoiceURI ?? matchedOpt.voiceURI;
        const realVoice = voices.find((v) => v.voiceURI === realURI) ?? null;
        return {
          voice: realVoice,
          pitch: matchedOpt.pitchOverride ?? 1.0,
          rateFactor: matchedOpt.rateFactor ?? 1.0,
        };
      }
      const exact = voices.find((v) => v.voiceURI === targetURI);
      if (exact) return { voice: exact, pitch: 1.0, rateFactor: 1.0 };
    }

    if (curated.length > 0) {
      const first = curated[0];
      const realVoice =
        voices.find((v) => v.voiceURI === (first.baseVoiceURI ?? first.voiceURI)) ?? null;
      return {
        voice: realVoice,
        pitch: first.pitchOverride ?? 1.0,
        rateFactor: first.rateFactor ?? 1.0,
      };
    }

    return {
      voice: voices.find((v) => v.lang.toLowerCase().startsWith('es')) ?? null,
      pitch: 1.0,
      rateFactor: 1.0,
    };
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

      const resolved = this.resolveVoiceOption(override?.voiceURI);
      const baseRate = override?.rate ?? this.rate;
      utterance.rate = Math.max(0.8, Math.min(1.25, baseRate * resolved.rateFactor));
      utterance.pitch = resolved.pitch;

      if (resolved.voice) {
        utterance.voice = resolved.voice;
        utterance.lang = resolved.voice.lang || 'es-ES';
      }

      utterance.onstart = () => this.emit(true);
      utterance.onend = () => this.emit(false);
      utterance.onerror = () => this.emit(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      this.emit(false);
    }
  }

  /**
   * Promise-based speech playback for hands-free loops (Car Mode).
   * Resolves `true` when speech completes, `false` if cancelled, unsupported, or failed.
   * Includes a safety timeout in case mobile browsers fail to fire `onend`.
   */
  public speakTextAsync(
    text: string,
    override?: { voiceURI?: string | null; rate?: number; forceSpeak?: boolean },
  ): Promise<boolean> {
    if ((!this.enabled && !override?.forceSpeak) || !this.isSupported() || !text.trim()) {
      return Promise.resolve(false);
    }
    this.stop();

    return new Promise<boolean>((resolve) => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';

        const resolved = this.resolveVoiceOption(override?.voiceURI);
        const baseRate = override?.rate ?? this.rate;
        utterance.rate = Math.max(0.8, Math.min(1.25, baseRate * resolved.rateFactor));
        utterance.pitch = resolved.pitch;

        if (resolved.voice) {
          utterance.voice = resolved.voice;
          utterance.lang = resolved.voice.lang || 'es-ES';
        }

        const safetyMs = Math.max(4500, text.length * 110 + 3000);
        this.activeResolve = resolve;
        this.activeTimer = window.setTimeout(() => {
          this.emit(false);
          this.finishActiveSpeech(true);
        }, safetyMs);

        utterance.onstart = () => this.emit(true);
        utterance.onend = () => {
          this.emit(false);
          this.finishActiveSpeech(true);
        };
        utterance.onerror = () => {
          this.emit(false);
          this.finishActiveSpeech(false);
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        this.emit(false);
        this.finishActiveSpeech(false);
      }
    });
  }

  public speakPly(ply: AnnotatedPly, plyIndex: number, includeDetails = false): void {
    const colorLabel = plyIndex % 2 === 0 ? 'Blancas juegan' : 'Negras juegan';
    const spokenMove = sanToSpokenSpanish(ply.san);
    const moveNum = formatMoveNumber(plyIndex).replace('.', '');
    const core = `Jugada ${moveNum}. ${colorLabel} ${spokenMove}. ${ply.narracion}`;
    const extra = includeDetails && ply.realThreat ? ` Amenaza concreta: ${ply.realThreat}` : '';
    this.speakText(`${core}${extra}`);
  }

  public previewVoice(voiceURI?: string | null): void {
    const prevEnabled = this.enabled;
    this.enabled = true;
    this.speakText(
      'Hola, soy tu entrenador de Chess Opening. Vamos a dominar tus aperturas y tu cálculo mental con explicaciones claras.',
      { voiceURI: voiceURI ?? this.preferredVoiceURI },
    );
    this.enabled = prevEnabled;
  }
}

export const speechNarrator = new SpeechNarratorService();
