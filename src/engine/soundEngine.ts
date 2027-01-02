/**
 * Lightweight zero-asset Web Audio API chess sound synthesizer.
 * Works 100% offline in PWA mode with crisp tactile feedback.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'triangle', gainPeak = 0.14, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public playMove(): void {
    this.playTone(230, 0.065, 'triangle', 0.13);
    this.playTone(150, 0.05, 'sine', 0.09, 0.01);
  }

  public playCapture(): void {
    this.playTone(190, 0.085, 'sawtooth', 0.11);
    this.playTone(110, 0.075, 'triangle', 0.14, 0.015);
  }

  public playCheck(): void {
    this.playTone(540, 0.09, 'sine', 0.13);
    this.playTone(720, 0.12, 'triangle', 0.12, 0.06);
  }

  public playMoveEvent(opts: { san: string; captured?: boolean; isCheck?: boolean }): void {
    if (opts.isCheck || opts.san.includes('+') || opts.san.includes('#')) {
      this.playCheck();
    } else if (opts.captured || opts.san.includes('x')) {
      this.playCapture();
    } else {
      this.playMove();
    }
  }

  public playError(): void {
    this.playTone(185, 0.13, 'sawtooth', 0.11);
    this.playTone(145, 0.18, 'sawtooth', 0.1, 0.09);
  }

  public playSuccess(): void {
    this.playTone(523.25, 0.11, 'sine', 0.11, 0);
    this.playTone(659.25, 0.11, 'sine', 0.11, 0.08);
    this.playTone(783.99, 0.22, 'sine', 0.13, 0.16);
  }
}

export const soundEngine = new SoundEngine();
