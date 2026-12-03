// Tiny synthesized sound effects, WebAudio only — no audio files to load.
// Every sound is a short oscillator blip, so the game stays fully offline.
let audioContext = null;
let muted = false;

function context() {
  if (!audioContext) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioContext = new AC();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function blip(frequency, duration, type, volume, when = 0) {
  if (muted) return;
  const ctx = context();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export const sound = {
  key() { blip(660, 0.05, 'square', 0.04); },
  flip() { blip(440, 0.08, 'triangle', 0.07); },
  correct() {
    blip(523, 0.12, 'sine', 0.12);
    blip(659, 0.12, 'sine', 0.12, 0.09);
    blip(784, 0.2, 'sine', 0.12, 0.18);
  },
  wrong() { blip(196, 0.18, 'sawtooth', 0.06); },
  hint() { blip(880, 0.1, 'sine', 0.08); },
  roundEnd() {
    blip(392, 0.12, 'triangle', 0.1);
    blip(523, 0.18, 'triangle', 0.1, 0.1);
  },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  isMuted() { return muted; },
};
