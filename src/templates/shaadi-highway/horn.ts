/** A two-tone pressure horn, made in the browser: pom, pom, pa-pom! */
export function honk() {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const out = ctx.createGain();
  const soft = ctx.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 1900;
  out.gain.value = 0.16;
  soft.connect(out).connect(ctx.destination);
  const notes: [at: number, long: number, pitch: number][] = [[0, 0.16, 392], [0.22, 0.16, 392], [0.44, 0.1, 494], [0.56, 0.42, 587]];
  for (const [at, long, pitch] of notes) {
    for (const f of [pitch, pitch * 1.26]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.value = f;
      const t = ctx.currentTime + 0.02 + at;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.5, t + 0.02);
      g.gain.setValueAtTime(0.5, t + long);
      g.gain.linearRampToValueAtTime(0, t + long + 0.06);
      o.connect(g).connect(soft);
      o.start(t);
      o.stop(t + long + 0.1);
    }
  }
  setTimeout(() => ctx.close(), 1600);
}
