// ============================================================================
// src/scripts/soundEngine.js
// Lightweight pure Web Audio API tactile sound engine (0 external audio files!).
// Synthesizes subtle, warm, studio-grade UI & scroll sounds:
// - hoverTick()    : soft woody/paper tick on links, buttons & tags
// - clickSwitch()  : crisp mechanical switch click on buttons & menu
// - chapterChime() : gentle warm harmonic tone when entering a new chapter
// - counterFlip()  : tiny micro-tick when the pinned project counter changes
// ============================================================================

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.lastHoverAt = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      const ctx = this.ensureContext();
      if (ctx) this.playEnablePulse();
    }
    return this.enabled;
  }

  isEnabled() {
    return this.enabled;
  }

  // Subtle dual-note confirmation chord when turning Sound ON
  playEnablePulse() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [330, 495].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      gain.gain.setValueAtTime(0.0001, now + i * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.055, now + i * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.26);
    });
  }

  // Soft tactile tick on hover (throttled so fast mouse sweeps stay pleasant)
  hoverTick() {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.032);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  // Crisp mechanical switch click on button / menu / dock press
  clickSwitch() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Tiny filtered click burst
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.055);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  // Gentle warm harmonic cue when scrolling into a new storytelling chapter
  chapterChime(index = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const scale = [220, 246.94, 293.66, 329.63]; // warm subtle A-minor pentatonic
    const freq = scale[index % scale.length];

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + 0.35);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  // Subtle counter detent tick when pinned project showcase changes (01 -> 02 -> 03)
  counterFlip() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.05);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.038, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }
}

export const sound = new SoundEngine();

export function initSoundUI() {
  const toggleButtons = document.querySelectorAll('[data-sound-toggle]');

  const syncUI = (enabled) => {
    document.documentElement.setAttribute('data-sound', enabled ? 'on' : 'off');
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(enabled));
      const label = btn.querySelector('[data-sound-label]');
      if (label) label.textContent = enabled ? 'Sound On' : 'Sound Off';
    });
  };

  syncUI(sound.isEnabled());

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const enabled = sound.toggle();
      syncUI(enabled);
    });
  });

  // Wire delicate hover ticks to interactive elements across the page
  const hoverSelector = 'a, button, .person-traits li, .skill-row, .philosophy-item, .future-pillar';
  document.addEventListener(
    'pointerenter',
    (e) => {
      if (e.target && e.target.matches && e.target.matches(hoverSelector)) {
        sound.hoverTick();
      }
    },
    { capture: true, passive: true }
  );

  // Wire tactile clicks to navigation links & buttons (excluding the sound toggle itself)
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target.closest('a, button');
      if (!target || target.hasAttribute('data-sound-toggle')) return;
      sound.clickSwitch();
    },
    { passive: true }
  );
}
