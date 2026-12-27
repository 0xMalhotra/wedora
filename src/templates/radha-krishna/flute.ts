/* The flute is made from real recordings (VSCO 2 Community Edition, CC0), arranged by scripts/madhuban/flute.py */
const FOLDER = "/templates/radha-krishna/";
type Win = { webkitAudioContext?: typeof AudioContext };
const newContext = () => { const Ctx = window.AudioContext ?? (window as unknown as Win).webkitAudioContext; return Ctx ? new Ctx() : null; };

let song: HTMLAudioElement | null = null;
/** The slow alaap that plays under the arch. */
export function playFlute() {
  song ??= new Audio(`${FOLDER}alaap.mp3`);
  song.onended = () => hush(false);
  song.currentTime = 0;
  song.volume = 0.9;
  hush(true);
  song.play().catch(() => hush(false));
}
export function stopFlute() {
  if (!song || song.paused) return;
  song.pause();
  hush(false);
}

/** Raga Bhupali, so whatever a guest plays sounds sweet: name, then semitones above sa. */
export const NOTES: [name: string, semitones: number][] = [["सा", 0], ["रे", 2], ["ग", 4], ["प", 7], ["ध", 9], ["सां", 12], ["रें", 14]];
/** Recorded notes and their semitone. The others are played by the nearest one, at most two semitones away.
    A held note repeats a stretch of exactly `loop` seconds, printed by flute.py; any other length clicks. */
const SAMPLES: [file: string, semitones: number, loop: number][] = [["note-e", 2, 4.007007], ["note-a", 7, 4.008526], ["note-d", 12, 4.008186], ["note-ee", 14, 4.008413]];
const NEAREST = [0, 0, 0, 1, 1, 2, 3];

let files: Promise<ArrayBuffer[]> | null = null;
/** Fetch the notes before they are needed, so the first touch sounds at once. */
export const loadFlute = () => (files ??= Promise.all(SAMPLES.map(([f]) => fetch(`${FOLDER}${f}.mp3`).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }))).catch((e) => { files = null; throw e; }));

/** The echo of a stone courtyard. */
function courtyard(ctx: AudioContext) {
  const long = 2.6, n = Math.floor(ctx.sampleRate * long);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buffer.getChannelData(c);
    let soft = 0;
    for (let i = 0; i < n; i++) {
      const t = i / ctx.sampleRate;
      soft += ((Math.random() * 2 - 1) - soft) * (0.1 + 0.25 * Math.exp(-t * 5)); // stone swallows the high notes first
      d[i] = soft * Math.exp((-t * 6.9) / long) * Math.min(1, t / 0.03);
    }
  }
  const room = ctx.createConvolver();
  room.buffer = buffer;
  return room;
}

/** A flute that sounds while a finger is on it, and glides from note to note. */
export function createFlute() {
  const ctx = newContext();
  if (!ctx) return null;
  const out = ctx.createGain();
  const wet = ctx.createGain();
  out.gain.value = 0.62;
  wet.gain.value = 0.42;
  out.connect(ctx.destination);
  out.connect(courtyard(ctx)).connect(wet).connect(ctx.destination);

  let notes: AudioBuffer[] | null = null;
  let now: { source: AudioBufferSourceNode; gain: GainNode; sample: number; semitones: number } | null = null;
  let wanted = -1;
  const rate = (semitones: number, sample: number) => 2 ** ((semitones - SAMPLES[sample][1]) / 12);

  const start = (i: number) => {
    if (!notes) return;
    const t = ctx.currentTime, semitones = NOTES[i][1], sample = NEAREST[i], before = now;
    if (before && before.sample === sample) {
      before.source.playbackRate.setTargetAtTime(rate(semitones, sample), t, 0.035);
      before.semitones = semitones;
      return;
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = notes[sample];
    source.loop = true;
    source.loopStart = 1.75;
    source.loopEnd = 1.75 + SAMPLES[sample][2];
    // a slide begins a little way towards the old note; a fresh note keeps its breathy start
    const from = before ? semitones + Math.max(-3, Math.min(3, before.semitones - semitones)) : semitones;
    source.playbackRate.setValueAtTime(rate(from, sample), t);
    source.playbackRate.setTargetAtTime(rate(semitones, sample), t, 0.035);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(1, t + (before ? 0.09 : 0.03));
    source.connect(gain).connect(out);
    source.start(t, before ? 0.7 : 0);
    if (before) release(before, 0.035);
    now = { source, gain, sample, semitones };
  };
  const release = (voice: NonNullable<typeof now>, soft: number) => {
    const t = ctx.currentTime;
    voice.gain.gain.cancelScheduledValues(t);
    voice.gain.gain.setTargetAtTime(0, t, soft);
    voice.source.stop(t + soft * 8);
  };
  loadFlute()
    .then((raw) => Promise.all(raw.map((b) => ctx.decodeAudioData(b.slice(0)))))
    .then((all) => { notes = all; if (wanted >= 0) start(wanted); })
    .catch(() => { /* no sound without the recordings; the scene still plays along */ });

  return {
    play(i: number) { stopFlute(); void ctx.resume(); wanted = i; start(i); },
    rest() { wanted = -1; if (now) release(now, 0.14); now = null; },
    close() { void ctx.close(); },
  };
}

/** Small sounds for the things guests touch. */
export function chime(kind: "bell" | "pot" | "wood" | "drop") {
  const ctx = newContext();
  if (!ctx) return;
  const t = ctx.currentTime + 0.01;
  const tones = { bell: [[1760, 0.16, 0.9], [2637, 0.09, 0.6], [3951, 0.05, 0.3]], pot: [[260, 0.3, 0.12], [610, 0.2, 0.09], [1430, 0.14, 0.16]], wood: [[150, 0.35, 0.14], [310, 0.14, 0.08]], drop: [[880, 0.14, 0.18], [1318, 0.08, 0.22]] }[kind];
  for (const [pitch, loud, fade] of tones) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(pitch, t);
    if (kind === "drop") o.frequency.exponentialRampToValueAtTime(pitch * 1.5, t + 0.08);
    if (kind === "pot") o.type = "triangle";
    g.gain.setValueAtTime(loud, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + fade);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + fade);
  }
  setTimeout(() => ctx.close(), 1500);
}

/** Turns the couple's own song down while a guest plays. */
export function hush(quiet: boolean) {
  document.querySelectorAll("audio").forEach((a) => { a.volume = quiet ? 0.12 : 1; });
}
