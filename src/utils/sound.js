/**
 * Utilitas suara ambient zen ringan menggunakan Web Audio API murni
 * (tanpa perlu file MP3 eksternal agar ringan & selalu berjalan).
 */

class ZenAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.droneNodes = null;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = next;
    if (next) {
      this.startAmbient();
      this.playRipple(0.8);
    } else {
      this.stopAmbient();
    }
  }

  startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.droneNodes) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 1.4);
    master.connect(ctx.destination);

    // Harmoni lembut nada D minor pentatonik ala suara kolam tenang
    const freqs = [146.83, 220.0];
    const oscs = freqs.map((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = i === 0 ? 320 : 280;

      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.7 : 0.22;

      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start();
      return osc;
    });

    this.droneNodes = { master, oscs };
  }

  stopAmbient() {
    if (!this.droneNodes || !this.ctx) return;
    const { master, oscs } = this.droneNodes;
    try {
      const now = this.ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {}
        });
        try {
          master.disconnect();
        } catch {}
      }, 650);
    } catch {}
    this.droneNodes = null;
  }

  playRipple(volume = 0.5) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 0.8);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045 * volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.0);
  }
}

export const zenAudio = new ZenAudio();
