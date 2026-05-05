'use strict';

(function initSound(global) {
  const AudioContextCtor = () => global.AudioContext || global.webkitAudioContext;
  let audioCtx = null;

  function noteFrequency(noteName) {
    const parsed = global.MUSIC?.parseNoteName?.(noteName) ?? parseNoteName(noteName);
    if (!parsed) return null;
    const midi = (parsed.octave + 1) * 12 + parsed.pc;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function parseNoteName(noteName) {
    const pcMap = {
      C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
      'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
    };
    const m = String(noteName).match(/^([A-G](?:#|b)?)(-?\d+)$/);
    if (!m || pcMap[m[1]] === undefined) return null;
    return { pc: pcMap[m[1]], octave: Number(m[2]) };
  }

  function ensureContext() {
    const Ctor = AudioContextCtor();
    if (!Ctor) return null;
    if (!audioCtx) audioCtx = new Ctor();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playNote(noteName, options = {}) {
    const ctx = ensureContext();
    const frequency = noteFrequency(noteName);
    if (!ctx || !frequency) return;

    const now = ctx.currentTime;
    const duration = options.duration ?? 0.8;
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(0.8, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequency, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequency * 2, now);
    osc2.detune.setValueAtTime(4, now);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.02);
    osc2.stop(now + duration + 0.02);
  }

  const api = { noteFrequency, playNote };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  global.SOUND = api;
})(typeof window !== 'undefined' ? window : globalThis);
