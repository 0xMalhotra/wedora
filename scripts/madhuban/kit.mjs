/* Paper-cut drawing kit. Everything is plain SVG; the filters give each piece
   paper grain, a lit edge and a shadow on the piece below. */
let seed = 7;
export const reseed = (n) => { seed = n; };
export const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + ((seed - 1) / 2147483646) * (b - a); };
export const pick = (a) => a[Math.floor(rnd(0, a.length - 0.001))];
export const R = (n) => Array.from({ length: n }, (_, i) => i);
export const f = (n) => +n.toFixed(2);
export const at = (x, y, s = 1, r = 0, sx = 1) => `transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(s * sx)} ${f(s)})"`;
export const G = (attr, ...c) => `<g ${attr}>${c.flat(9).join("")}</g>`;
export const P = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
export const C = (x, y, r, fill, more = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${more}/>`;
export const E = (x, y, a, b, fill, more = "") => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${fill}" ${more}/>`;
export const L = (d, col, w = 1, more = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const cut = (...c) => G('filter="url(#cut)"', ...c);
export const deep = (...c) => G('filter="url(#deep)"', ...c);
export const fine = (...c) => G('filter="url(#fine)"', ...c);
export const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</linearGradient>`;
export const rad = (id, stops, extra = "") => `<radialGradient id="${id}" ${extra}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</radialGradient>`;

const paper = (id, { bevel, grain, dy, blur, dark, freq = 0.055 }) => `
<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="${bevel}" result="b"/>
<feTurbulence type="fractalNoise" baseFrequency="${freq} ${freq * 1.5}" numOctaves="5" seed="4" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .6 .6 0 0 0" result="na"/>
<feComposite in="b" in2="na" operator="arithmetic" k2="1" k3="${grain}" result="h"/>
<feDiffuseLighting in="h" surfaceScale="3" diffuseConstant="1.22" lighting-color="#fffaf0" result="l"><feDistantLight azimuth="235" elevation="56"/></feDiffuseLighting>
<feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1=".64" k3=".38" result="m"/>
<feComposite in="m" in2="SourceAlpha" operator="in" result="p"/>
<feDropShadow in="p" dx="0" dy="${dy}" stdDeviation="${blur}" flood-color="#140a24" flood-opacity="${dark}"/>
</filter>`;
export const filters = paper("cut", { bevel: 0.9, grain: 1.5, dy: 2, blur: 2, dark: 0.42 })
  + paper("fine", { bevel: 0.5, grain: 0.8, dy: 0.8, blur: 0.8, dark: 0.35, freq: 0.09 })
  + paper("deep", { bevel: 1.6, grain: 2.2, dy: 6, blur: 7, dark: 0.5, freq: 0.04 });

/* ── plants ── */
export const leaf = (w, l) => `M0 0C${f(w)} ${f(-l * 0.25)} ${f(w * 0.8)} ${f(-l * 0.75)} 0 ${f(-l)}C${f(-w * 0.8)} ${f(-l * 0.75)} ${f(-w)} ${f(-l * 0.25)} 0 0Z`;
const greens = [["#0f3d3a", "#15514a", "#1d6655"], ["#1d6655", "#2a7d5c", "#3a9163"], ["#4aa36b", "#6bb878", "#8fcb86"]];
export function clump(cx, cy, rx, ry, { tones = greens, n = 46, l = 19, w = 6 } = {}) {
  const base = cut(R(9).map((i) => E(cx + Math.cos(i * 0.7) * rx * 0.42, cy + Math.sin(i * 0.7) * ry * 0.4, rx * 0.52, ry * 0.5, tones[0][0])));
  return base + tones.map((t, k) => (k ? fine : cut)(R(Math.round(n * (1.9 - k * 0.45))).map(() => {
    const a = rnd(0, 6.283), d = Math.sqrt(rnd()) * (1 - k * 0.14);
    const x = cx + Math.cos(a) * rx * d - k * 1.5, y = cy + Math.sin(a) * ry * d - k * ry * 0.13;
    const turn = (Math.atan2(y - cy, x - cx) * 180) / Math.PI + 90 + rnd(-35, 35);
    const s = rnd(0.75, 1.25);
    return G(at(x, y, s, turn), P(leaf(w, l), pick(t)), L(`M0 -1V${-l * 0.8}`, "#ffffff", 0.35, 'opacity=".35"'));
  }))).join("");
}
export const kadamba = (x, y, r) => G(at(x, y, r / 8), C(0, 0, 8, "#d8641a"), R(26).map((i) => L(`M0 0L${f(Math.cos(i * 0.2417) * 9.6)} ${f(Math.sin(i * 0.2417) * 9.6)}`, i % 2 ? "#ffc85a" : "#ff9a35", 0.9)), C(0, 0, 5, "#f58a2a"), R(9).map((i) => C(Math.cos(i * 2.4) * Math.sqrt(i) * 1.45, Math.sin(i * 2.4) * Math.sqrt(i) * 1.45, 0.75, "#ffe39a")));
export function lotus(x, y, s, pal = ["#d94f86", "#ee7fa8", "#fbb9cb", "#ffe6ea"], open = 1) {
  const pet = (d, l, w, c, vein) => G(`transform="rotate(${d * open})"`, P(leaf(w, l), c), L(`M0 -3V${-l * 0.82}M${-w * 0.28} ${-l * 0.2}Q${-w * 0.36} ${-l * 0.5} 0 ${-l * 0.86}M${w * 0.28} ${-l * 0.2}Q${w * 0.36} ${-l * 0.5} 0 ${-l * 0.86}`, vein, 0.45, 'opacity=".55"'));
  return G(at(x, y, s), fine([-84, 84, -64, 64].map((d) => pet(d, 32, 10, pal[0], "#fff"))), fine([-50, 50, -30, 30, 0].map((d) => pet(d, 36, 11, pal[1], "#fff"))), fine([-40, 40, -18, 18].map((d) => pet(d, 29, 9.5, pal[2], pal[0]))), fine([-12, 12, 0].map((d) => pet(d, 23, 8, pal[3], pal[1]))));
}
export const pad = (x, y, rx, col = "#23705a") => fine(G(at(x, y), P(`M${rx * 0.12} 0L${rx * 0.9} ${-rx * 0.12}A${rx} ${rx * 0.3} 0 1 0 ${rx * 0.86} ${rx * 0.14}Z`, col), R(9).map((i) => L(`M0 0L${f(Math.cos(0.5 + i * 0.62) * rx * 0.86)} ${f(Math.sin(0.5 + i * 0.62) * rx * 0.26)}`, "#9fd9a5", 0.5, 'opacity=".5"'))));
export function flower(x, y, r, a = "#ff9a2e", b = "#ffd04d") {
  return G(at(x, y, r / 6), C(0, 0, 6, "#c4570f"), R(12).map((i) => E(0, -4.2, 1.5, 2.4, a, `transform="rotate(${i * 30})"`)), R(9).map((i) => E(0, -2.4, 1.2, 1.9, b, `transform="rotate(${i * 40 + 12})"`)), C(0, 0, 1.4, "#e0761b"));
}
export const jasmine = (x, y, r) => G(at(x, y, r / 5, rnd(0, 72)), R(5).map((i) => P(leaf(2, 5), "#fffdf2", `transform="rotate(${i * 72})"`)), C(0, 0, 1.1, "#ffd76a"));
/** a string of flowers along a quadratic curve */
export function garland(x0, y0, cx, cy, x1, y1, n, r, pal) {
  return R(n + 1).map((i) => { const t = i / n, u = 1 - t; const c = pal ? pal[i % pal.length] : [["#ff9a2e", "#ffd04d"], ["#ffc53a", "#fff0a0"]][i % 2]; return flower(u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, r, c[0], c[1]); }).join("");
}

/* ── peacock feather eye, tip at top, quill at 0,0 ── */
export function featherEye(s = 1, x = 0, y = 0, rot = 0) {
  return G(at(x, y, s, rot),
    fine(R(26).map((i) => { const t = i / 25, k = i % 2 ? 1 : -1, yy = -20 - t * 58, len = 15 * Math.sin(0.5 + t * 2.4); return L(`M0 ${f(yy + 10)}Q${f(k * len * 0.6)} ${f(yy + 3)} ${f(k * len)} ${f(yy - 9)}`, ["#2c8f5d", "#7dbb45", "#1b6f63", "#c0b23a"][i % 4], 1.7); })),
    L("M0 0Q-2 -40 0 -74", "#f0dfa0", 1.5),
    fine(P("M0 -56C15 -60 18 -84 0 -104C-18 -84 -15 -60 0 -56Z", "#4f9e3e"), P("M0 -59C12 -63 14 -82 0 -98C-14 -82 -12 -63 0 -59Z", "#d9a92c"), P("M0 -61C9 -64 11 -80 0 -92C-11 -80 -9 -64 0 -61Z", "#19a3a3"), P("M0 -63C6 -65 8 -76 0.500 -83C-7 -77 -6 -65 0 -63Z", "#1b2f87"), P("M0 -64C3 -66 4 -71 0 -75C-4 -71 -3 -66 0 -64Z", "#0e1750")));
}
