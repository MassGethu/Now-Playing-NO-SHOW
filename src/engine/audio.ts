import { isBoolean, readJson, writeJson } from './storage.ts';

/**
 * Sound is OFF by default. No audio context is created and nothing is loaded
 * until the visitor turns sound on with the visible toggle. All sounds are
 * synthesised with the Web Audio API, so there are no audio files to fetch.
 */
export const SOUNDS = ['applause', 'boo', 'laugh', 'gasp', 'sting', 'thud', 'chord', 'buzz', 'bell', 'click', 'creak', 'distant-applause'] as const;
export type SoundKey = (typeof SOUNDS)[number];

let ctx: AudioContext | null = null;
let enabled = false;
const listeners = new Set<(on: boolean) => void>();

export function isSoundOn(): boolean {
  return enabled;
}

export function onSoundChange(fn: (on: boolean) => void): void {
  listeners.add(fn);
}

/** Must be called from a user gesture (the toggle's click handler). */
export function setSound(on: boolean): void {
  enabled = on;
  writeJson('sound-on', on);
  if (on && !ctx) {
    try {
      ctx = new AudioContext();
    } catch {
      enabled = false;
    }
  }
  if (ctx) void (enabled ? ctx.resume() : ctx.suspend()).catch(() => undefined);
  if (enabled) startRoomTone();
  else stopRoomTone();
  for (const fn of listeners) fn(enabled);
}

/** Remembered preference is only honoured after a click, never on load. */
export function soundWasPreferred(): boolean {
  return readJson('sound-on', false, isBoolean);
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain = 0.12, slideTo?: number): void {
  if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(start: number, dur: number, gain: number, bursts = 1): void {
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const env = Math.abs(Math.sin((i / len) * Math.PI * bursts));
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2200;
  const g = ctx.createGain();
  g.gain.value = gain;
  src.buffer = buf;
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start(ctx.currentTime + start);
}

/** Room tone: a very quiet, low, looping rumble of an empty theatre. Only while sound is on. */
let roomTone: { src: AudioBufferSourceNode; gain: GainNode } | null = null;

function startRoomTone(): void {
  if (!ctx || roomTone) return;
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    // Brown noise, faded at the loop seam.
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    const edge = Math.min(1, i / 2000, (len - i) / 2000);
    data[i] = last * 3.5 * edge;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 220;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 2);
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start();
  roomTone = { src, gain };
}

function stopRoomTone(): void {
  if (!roomTone) return;
  try {
    roomTone.src.stop();
  } catch {
    // already stopped
  }
  roomTone = null;
}

export function play(sound: SoundKey): void {
  if (!enabled || !ctx) return;
  switch (sound) {
    case 'applause': noise(0, 1.6, 0.25, 14); break;
    case 'boo': tone(140, 0, 0.9, 'sawtooth', 0.06, 90); tone(150, 0.05, 0.9, 'sawtooth', 0.05, 95); break;
    case 'laugh': for (let i = 0; i < 5; i++) tone(320 - i * 12, i * 0.13, 0.1, 'triangle', 0.08); break;
    case 'gasp': noise(0, 0.35, 0.18, 1); break;
    case 'sting': tone(523, 0, 0.18, 'square', 0.05); tone(392, 0.18, 0.4, 'square', 0.05); break;
    case 'thud': tone(90, 0, 0.3, 'sine', 0.3, 40); break;
    case 'chord': [262, 330, 392].forEach((f) => tone(f, 0, 1.2, 'triangle', 0.06)); break;
    case 'buzz': tone(110, 0, 0.5, 'square', 0.04); break;
    case 'bell': tone(880, 0, 1.0, 'sine', 0.08); tone(1320, 0, 0.6, 'sine', 0.03); break;
    case 'click': tone(1200, 0, 0.04, 'square', 0.03); break;
    case 'creak': tone(190, 0, 0.9, 'sawtooth', 0.025, 120); tone(230, 0.35, 0.6, 'sawtooth', 0.015, 160); break;
    case 'distant-applause': noise(0, 2.4, 0.05, 18); break;
  }
}
