/** A short bansuri phrase, composed for this design and played by the browser. */
export function playFlute() {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const out = ctx.createGain();
  out.gain.value = 0.22;
  const echo = ctx.createDelay(1);
  const back = ctx.createGain();
  echo.delayTime.value = 0.34;
  back.gain.value = 0.33;
  out.connect(ctx.destination);
  out.connect(echo).connect(back).connect(echo);
  back.connect(ctx.destination);

  const sa = 329.63;
  // [semitones above sa, start, length]
  const tune = [[4, 0, 0.7], [7, 0.7, 0.45], [9, 1.15, 0.9], [7, 2.05, 0.35], [9, 2.4, 0.35], [12, 2.75, 1.35], [14, 4.1, 0.4], [12, 4.5, 0.4], [9, 4.9, 0.5], [7, 5.4, 0.45], [4, 5.85, 0.5], [2, 6.35, 0.4], [0, 6.75, 1.7]];
  const t0 = ctx.currentTime + 0.05;
  const end = t0 + 8.45;
  const tone = ctx.createGain();
  tone.connect(out);
  tone.gain.setValueAtTime(0, t0);
  const wobble = ctx.createOscillator();
  const depth = ctx.createGain();
  wobble.frequency.value = 5.2;
  depth.gain.value = 3.2;
  wobble.connect(depth);
  for (const [harmonic, level] of [[1, 0.8], [2, 0.16], [3, 0.07]]) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    g.gain.value = level;
    depth.connect(o.detune);
    o.frequency.setValueAtTime(sa * 2 ** (tune[0][0] / 12) * harmonic, t0);
    for (const [note, at] of tune) o.frequency.setTargetAtTime(sa * 2 ** (note / 12) * harmonic, t0 + at, 0.028);
    o.connect(g).connect(tone);
    o.start(t0);
    o.stop(end);
  }
  // breath
  const noise = ctx.createBufferSource();
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  noise.buffer = buffer;
  noise.loop = true;
  const air = ctx.createBiquadFilter();
  air.type = "bandpass";
  air.frequency.value = 2100;
  const breath = ctx.createGain();
  breath.gain.value = 0.05;
  noise.connect(air).connect(breath).connect(tone);
  noise.start(t0);
  noise.stop(end);
  for (const [, at, long] of tune) {
    tone.gain.setTargetAtTime(0.95, t0 + at, 0.05);
    tone.gain.setTargetAtTime(0.55, t0 + at + long * 0.72, 0.09);
  }
  tone.gain.setTargetAtTime(0, end - 0.6, 0.16);
  wobble.start(t0);
  wobble.stop(end);
  hush(true);
  setTimeout(() => hush(false), 9000);
  setTimeout(() => ctx.close(), 11000);
}

type Win = { webkitAudioContext?: typeof AudioContext };
const newContext = () => { const Ctx = window.AudioContext ?? (window as unknown as Win).webkitAudioContext; return Ctx ? new Ctx() : null; };

/** Raga Bhupali, so whatever a guest plays sounds sweet. Semitones above sa. */
export const NOTES: [name: string, semitones: number][] = [["सा", 0], ["रे", 2], ["ग", 4], ["प", 7], ["ध", 9], ["सां", 12], ["रें", 14]];

/** A flute that sounds while a finger is on it, and glides between notes. */
export function createFlute() {
  const ctx = newContext();
  if (!ctx) return null;
  const out = ctx.createGain();
  out.gain.value = 0;
  const echo = ctx.createDelay(1);
  const back = ctx.createGain();
  echo.delayTime.value = 0.3;
  back.gain.value = 0.32;
  out.connect(ctx.destination);
  out.connect(echo).connect(back).connect(echo);
  back.connect(ctx.destination);
  const wobble = ctx.createOscillator();
  const depth = ctx.createGain();
  wobble.frequency.value = 5.2;
  depth.gain.value = 5;
  wobble.connect(depth);
  wobble.start();
  const voices = [[1, 0.8], [2, 0.16], [3, 0.07]].map(([harmonic, level]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    g.gain.value = level;
    depth.connect(o.detune);
    o.connect(g).connect(out);
    o.start();
    return { o, harmonic };
  });
  let sounding = false;
  return {
    play(i: number) {
      void ctx.resume();
      const pitch = 329.63 * 2 ** (NOTES[i][1] / 12);
      for (const { o, harmonic } of voices) o.frequency.setTargetAtTime(pitch * harmonic, ctx.currentTime, sounding ? 0.03 : 0.001);
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setTargetAtTime(0.2, ctx.currentTime, 0.04);
      sounding = true;
    },
    rest() { out.gain.setTargetAtTime(0, ctx.currentTime, 0.12); sounding = false; },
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
