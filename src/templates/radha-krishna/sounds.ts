type Win = { webkitAudioContext?: typeof AudioContext };
const newContext = () => { const Ctx = window.AudioContext ?? (window as unknown as Win).webkitAudioContext; return Ctx ? new Ctx() : null; };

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
