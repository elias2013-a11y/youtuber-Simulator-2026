// Lightweight synthesized Web Audio API sound effects (zero external assets required)

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(520, 0.06, 'triangle', 0.05, 0, 620);
  }

  tickerTick(step: number) {
    const base = 320 + Math.min(step * 18, 420);
    this.playTone(base, 0.045, 'sine', 0.035);
  }

  uploadComplete() {
    this.playTone(523.25, 0.14, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.07, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.08, 0.16);
  }

  viralBoost() {
    this.playTone(587.33, 0.12, 'sawtooth', 0.05, 0);
    this.playTone(783.99, 0.12, 'sawtooth', 0.055, 0.07);
    this.playTone(1046.5, 0.25, 'triangle', 0.08, 0.14);
  }

  strikeAlert() {
    this.playTone(220, 0.18, 'sawtooth', 0.07, 0, 150);
    this.playTone(165, 0.28, 'sawtooth', 0.07, 0.16, 110);
  }

  cashRegister() {
    this.playTone(987.77, 0.09, 'sine', 0.07, 0);
    this.playTone(1318.51, 0.22, 'sine', 0.08, 0.07);
  }

  heartPop() {
    this.playTone(440, 0.08, 'sine', 0.06, 0, 740);
  }

  roastSnap() {
    this.playTone(660, 0.07, 'triangle', 0.06, 0, 440);
    this.playTone(880, 0.12, 'triangle', 0.06, 0.07);
  }

  sleepChime() {
    this.playTone(392, 0.18, 'sine', 0.06, 0);
    this.playTone(523.25, 0.22, 'sine', 0.06, 0.12);
    this.playTone(659.25, 0.3, 'sine', 0.055, 0.24);
  }

  milestoneFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.32, 'triangle', 0.09, idx * 0.1);
    });
    this.playTone(1046.5, 0.65, 'sine', 0.08, 0.42);
    this.playTone(1318.51, 0.65, 'sine', 0.06, 0.44);
  }
}

export const sound = new SoundEngine();
