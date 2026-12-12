/**
 * Audio 100 % generado con Web Audio (sin archivos externos).
 * Nada suena hasta que la usuaria activa el sonido con un clic/toque.
 */
type SfxKind = "star" | "heart" | "flip" | "match" | "chest" | "unlock" | "plant" | "pop" | "win";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let soundOn = false;
let timer: number | undefined;
let nextTime = 0;
let bar = 0;
let beat = 0;

const CHORDS = [
  { bass: 130.81, notes: [261.63, 329.63, 392.0, 523.25, 659.25] },
  { bass: 110.0, notes: [220.0, 261.63, 329.63, 440.0, 523.25] },
  { bass: 87.31, notes: [220.0, 261.63, 349.23, 440.0, 523.25] },
  { bass: 98.0, notes: [246.94, 293.66, 392.0, 493.88, 587.33] },
];
const PATTERNS = [
  [0, 2, 1, 3, 2, 4, 3, 1],
  [0, 1, 2, 3, 4, 3, 2, 1],
  [0, 2, 4, 2, 1, 3, 2, 0],
];
const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
const BEAT = 0.5;

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.34;
    const fb = ctx.createGain();
    fb.gain.value = 0.34;
    const wet = ctx.createGain();
    wet.gain.value = 0.38;
    master.connect(ctx.destination);
    master.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(ctx.destination);
  }
  return ctx;
}

function tone(freq: number, when: number, dur: number, vol: number, type: OscillatorType = "sine", attack = 0.012) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(vol, when + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

function schedule() {
  if (!ctx || !soundOn) return;
  while (nextTime < ctx.currentTime + 1.2) {
    const chord = CHORDS[bar % CHORDS.length];
    const pattern = PATTERNS[Math.floor(bar / 4) % PATTERNS.length];
    if (beat === 0) {
      tone(chord.bass, nextTime, 3.6, 0.1, "sine", 0.5);
      tone(chord.bass * 2, nextTime, 3.2, 0.04, "sine", 0.6);
    }
    tone(chord.notes[pattern[beat]], nextTime, 1.5, 0.075, "triangle");
    if (Math.random() < 0.28) {
      tone(PENTA[Math.floor(Math.random() * PENTA.length)], nextTime + BEAT / 2, 1.2, 0.035, "sine");
    }
    nextTime += BEAT;
    beat += 1;
    if (beat >= 8) {
      beat = 0;
      bar += 1;
    }
  }
}

export function setSound(on: boolean) {
  soundOn = on;
  if (on) {
    const c = ensure();
    if (!c) return false;
    void c.resume();
    nextTime = c.currentTime + 0.1;
    window.clearInterval(timer);
    timer = window.setInterval(schedule, 300);
    schedule();
    tone(783.99, c.currentTime, 0.9, 0.08, "triangle");
    tone(1046.5, c.currentTime + 0.12, 1.2, 0.06, "triangle");
  } else {
    window.clearInterval(timer);
    timer = undefined;
    if (ctx) void ctx.suspend();
  }
  return on;
}

export function isSoundOn() {
  return soundOn;
}

export function sfx(kind: SfxKind) {
  if (!soundOn || !ctx) return;
  const t = ctx.currentTime;
  switch (kind) {
    case "star":
      [783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone(f, t + i * 0.08, 0.9, 0.09, "triangle"));
      break;
    case "heart":
      tone(880 + Math.random() * 200, t, 0.35, 0.09, "sine", 0.005);
      tone(1320, t + 0.06, 0.4, 0.05, "sine", 0.005);
      break;
    case "flip":
      tone(520, t, 0.12, 0.06, "triangle", 0.003);
      break;
    case "match":
      [659.25, 880, 1174.66].forEach((f, i) => tone(f, t + i * 0.07, 0.7, 0.08, "triangle"));
      break;
    case "chest":
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, t + i * 0.09, 1.1, 0.08, "triangle"));
      break;
    case "unlock":
      [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        tone(f, t + i * 0.16, 2.2, 0.08, "sine", 0.05),
      );
      break;
    case "plant":
      tone(330, t, 0.25, 0.08, "sine", 0.005);
      tone(495, t + 0.08, 0.3, 0.07, "sine", 0.005);
      break;
    case "pop":
      tone(600, t, 0.14, 0.07, "sine", 0.004);
      break;
    case "win":
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        tone(f, t + i * 0.11, 0.8, 0.08, "triangle"),
      );
      break;
  }
}
