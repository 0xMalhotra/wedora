/** A brass temple bell, made in the browser: several partials that fade at different speeds. */
export function ringBell() {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const out = ctx.createGain();
  out.gain.value = 0.2;
  out.connect(ctx.destination);
  const partials: [ratio: number, loud: number, fade: number][] = [[0.5, 0.35, 4.6], [1, 0.8, 4], [1.19, 0.35, 2.8], [2.01, 0.5, 2.2], [2.74, 0.35, 1.4], [3.76, 0.22, 0.9], [5.4, 0.16, 0.4]];
  for (const [at, force] of [[0, 1], [0.62, 0.6]]) {
    for (const [ratio, loud, fade] of partials) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + 0.02 + at;
      o.frequency.value = 622 * ratio;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(loud * force * 0.5, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + fade);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + fade);
    }
  }
  setTimeout(() => ctx.close(), 6000);
}
