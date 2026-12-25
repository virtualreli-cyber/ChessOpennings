import { formatMoveNumber, sanToSpokenSpanish } from './chessNotation';
import type { AnnotatedPly } from '../types/chess';

type SpeakingListener = (isSpeaking: boolean) => void;

/**
 * Browser Web Speech API Spanish narrator for ChessOpennings.
 * Gracefully degrades when speechSynthesis is unavailable.
 */
class SpeechNarratorService {
  private listeners = new Set<SpeakingListener>();
  private speaking = false;
  public enabled = true;
  public rate = 1.0;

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

  private pickSpanishVoice(): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => v.lang.toLowerCase() === 'es-es' && v.localService) ??
      voices.find((v) => v.lang.toLowerCase() === 'es-es') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('es')) ??
      null
    );
  }

  public speakText(text: string): void {
    if (!this.enabled || !this.isSupported() || !text.trim()) return;
    this.stop();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = Math.max(0.8, Math.min(1.3, this.rate));
      utterance.pitch = 1.0;

      const voice = this.pickSpanishVoice();
      if (voice) utterance.voice = voice;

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
}

export const speechNarrator = new SpeechNarratorService();
