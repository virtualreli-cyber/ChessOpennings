import { formatMoveNumber, sanToSpokenSpanish } from './chessNotation';
import type { AnnotatedPly } from '../types/chess';

type SpeakingListener = (isSpeaking: boolean) => void;

export interface SpanishVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  genderHint: 'Hombre' | 'Mujer' | 'Neutro';
  label: string;
}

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
  /\beddy\b/i,
  /\breed\b/i,
  /\bgrandpa\b/i,
  /\brocko\b/i,
  /\bmale\b/i,
  /\bhombre\b/i,
  /\bmasculin/i,
];

const FEMALE_NAME_PATTERNS = [
  /\bm[oó]nica\b/i,
  /\bpaulina\b/i,
  /\bluc[ií]a\b/i,
  /\belena\b/i,
  /\bmarisol\b/i,
  /\bang[eé]lica\b/i,
  /\bfrancisca\b/i,
  /\blaura\b/i,
  /\bhelena\b/i,
  /\bsabina\b/i,
  /\bsof[ií]a\b/i,
  /\bpaloma\b/i,
  /\bconchita\b/i,
  /\bflo\b/i,
  /\bsandy\b/i,
  /\bshelley\b/i,
  /\bgrandma\b/i,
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
  return lang;
}

/**
 * Browser Web Speech API Spanish narrator with full multi-voice discovery
 * (male & female Spanish voices), pitch control, and instant preview.
 */
class SpeechNarratorService {
  private listeners = new Set<SpeakingListener>();
  private speaking = false;
  public enabled = true;
  public rate = 1.0;
  public pitch = 1.0;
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

  /**
   * Lists curated Spanish voices available in this browser/OS, prioritizing clear male and female voices.
   */
  public listSpanishVoices(): SpanishVoiceOption[] {
    if (!this.isSupported()) return [];
    const raw = window.speechSynthesis.getVoices();
    const spanish = raw.filter((v) => v.lang.toLowerCase().startsWith('es'));

    // Deduplicate by voiceURI and sort: España first, then Male & Female nicely grouped
    const seen = new Set<string>();
    const options: SpanishVoiceOption[] = [];

    for (const v of spanish) {
      if (seen.has(v.voiceURI)) continue;
      seen.add(v.voiceURI);
      const genderHint = inferGender(v.name);
      const cleanName = v.name.replace(/\s*\(Spanish.*?\)/i, '').trim();
      const region = regionShort(v.lang);
      const tag = genderHint === 'Neutro' ? region : `${genderHint} · ${region}`;
      options.push({
        voiceURI: v.voiceURI,
        name: cleanName,
        lang: v.lang,
        genderHint,
        label: `${cleanName} (${tag})`,
      });
    }

    options.sort((a, b) => {
      const aEs = a.lang.toLowerCase() === 'es-es' ? 0 : 1;
      const bEs = b.lang.toLowerCase() === 'es-es' ? 0 : 1;
      if (aEs !== bEs) return aEs - bEs;
      const gRank = (g: SpanishVoiceOption['genderHint']) => (g === 'Hombre' ? 0 : g === 'Mujer' ? 1 : 2);
      if (gRank(a.genderHint) !== gRank(b.genderHint)) return gRank(a.genderHint) - gRank(b.genderHint);
      return a.name.localeCompare(b.name);
    });

    return options;
  }

  private pickVoice(): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    if (this.preferredVoiceURI) {
      const exact = voices.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (exact) return exact;
    }

    return (
      voices.find((v) => v.lang.toLowerCase() === 'es-es' && v.localService) ??
      voices.find((v) => v.lang.toLowerCase() === 'es-es') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('es')) ??
      null
    );
  }

  public speakText(text: string, override?: { voiceURI?: string | null; pitch?: number; rate?: number }): void {
    if (!this.enabled || !this.isSupported() || !text.trim()) return;
    this.stop();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = Math.max(0.8, Math.min(1.3, override?.rate ?? this.rate));
      utterance.pitch = Math.max(0.7, Math.min(1.25, override?.pitch ?? this.pitch));

      const voices = window.speechSynthesis.getVoices();
      const targetVoice =
        override?.voiceURI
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

  public previewVoice(voiceURI?: string | null, pitch?: number): void {
    const prevEnabled = this.enabled;
    this.enabled = true;
    this.speakText(
      'Hola, soy tu entrenador de ChessOpennings. En la Defensa Caro-Kann preparamos el contragolpe central d5 manteniendo una estructura sólida.',
      { voiceURI: voiceURI ?? this.preferredVoiceURI, pitch: pitch ?? this.pitch },
    );
    this.enabled = prevEnabled;
  }
}

export const speechNarrator = new SpeechNarratorService();
