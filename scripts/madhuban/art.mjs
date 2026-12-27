import { R, f, rnd, pick, reseed, at, G, P, C, E, L, cut, deep, fine, lin, rad, leaf, clump, kadamba, lotus, pad, flower, jasmine, garland, featherEye } from "./kit.mjs";
const poly = (pts) => "M" + pts.map((p) => p.map(f).join(" ")).join("L") + "Z";

/* ── Radha and Krishna on the flower swing, seen from behind ── */
function couple() {
  reseed(11);
  const rope = (x0, x1) => L(`M${x0} 0L${x1} 336`, "#5a2c14", 5) + R(34).map((i) => { const t = i / 33; return flower(x0 + (x1 - x0) * t, t * 330, i % 4 ? 4.6 : 6.4, i % 4 ? (i % 2 ? "#ff9a2e" : "#ffc53a") : "#ef6f97", i % 4 ? "#ffd86a" : "#ffd3de"); }).join("");
  const defs = lin("skin", [[0, "#7db9dd"], [0.5, "#4c8fc4"], [1, "#2f6aa6"]], 1, 1) + lin("veil", [[0, "#f0466a"], [0.55, "#d21f4c"], [1, "#9c0f3a"]], 0.4, 1) + lin("pit", [[0, "#ffe07a"], [0.6, "#f7b52c"], [1, "#cf7d12"]], 0.3, 1) + lin("leh", [[0, "#1f9a78"], [1, "#0b5a50"]]);
  const folds = (x0, x1, y0, y1, n, col, spread = 1) => R(n).map((i) => { const t = (i + 0.5) / n; const a = x0 + (x1 - x0) * t; return L(`M${f(a)} ${y0}Q${f(a + (t - 0.5) * 8)} ${(y0 + y1) / 2} ${f(a + (t - 0.5) * 26 * spread)} ${y1}`, col, 1.3, 'opacity=".5"'); }).join("");
  return [300, 440, defs,
    cut(rope(40, 34), rope(260, 266)),
    // far skirts hang in front of the swing, their feet towards the river
    cut(P("M80 330C78 356 70 384 62 400Q82 396 92 404Q106 396 118 404Q132 396 146 400C148 376 146 352 142 330Z", "#0d6a5c"), folds(84, 140, 332, 392, 8, "#5fcfa4", 1), L("M62 398Q82 394 92 402Q106 394 118 402Q132 394 146 398", "#f3c34e", 3.500)),
    cut(P("M160 330C160 352 158 372 164 388Q176 384 186 391Q198 384 212 387C216 370 214 350 210 330Z", "#d9901c"), folds(164, 208, 332, 380, 6, "#8f4c06", 0.700), L("M164 386Q176 382 186 389Q198 382 212 385", "#d21f4c", 3)),
    // seat
    cut(P("M22 326H278Q284 326 284 333V343Q284 350 278 350H22Q16 350 16 343V333Q16 326 22 326Z", "#7a3a18"), P("M22 326H278Q284 326 284 333H16Q16 326 22 326Z", "#b9682c"), R(9).map((i) => G(at(38 + i * 28, 341, 0.36), R(8).map((k) => P(leaf(5, 13), "#f3c34e", `transform="rotate(${k * 45})"`)), C(0, 0, 3, "#d21f4c")))),
    // ── Krishna ──
    cut(P("M150 278C146 300 140 316 142 334C164 344 210 344 232 332C234 314 224 296 218 278Z", "url(#pit)"), folds(156, 214, 282, 336, 7, "#a85c08"), P("M142 334C164 344 210 344 232 332L233 340C210 352 164 352 141 341Z", "#d21f4c"), L("M143 337C166 347 208 347 231 335", "#ffe07a", 1.4)),
    cut(P("M156 214C146 222 148 246 153 262C155 272 154 278 152 284H216C214 276 216 266 219 256C224 240 226 222 214 214C204 208 196 207 194 196H176C174 207 166 208 156 214Z", "url(#skin)"), L("M185 214Q183 246 185 274", "#2a5f9a", 2, 'opacity=".55"'), L("M166 226Q174 236 172 246M204 226Q197 236 199 246", "#2a5f9a", 1.4, 'opacity=".5"')),
    // his right arm rests on the rope side
    cut(P("M212 214C226 218 234 236 238 254C246 256 254 246 258 236L266 242C262 262 248 274 234 270C224 266 216 246 210 232Z", "url(#skin)"), P("M219 231L231 225L234 233L222 240Z", "#f3c34e"), P("M255 238L262 234L268 243L262 248Z", "#f3c34e"), E(265, 233, 6, 7, "#4c8fc4")),
    // sash, garland, girdle, flute
    fine(P("M149 274Q184 288 220 273L221 284Q184 298 148 285Z", "#d21f4c"), L("M150 279Q184 292 219 278", "#ffe07a", 1.6), P("M206 284C216 300 216 318 210 330L220 332C228 314 226 298 218 282Z", "#e8395f"), L("M209 330H220", "#ffe07a", 2)),
    fine(L("M146 291L226 262", "#6b3a10", 7), L("M146 291L226 262", "#e6b155", 5), [0.2, 0.32, 0.44, 0.56, 0.68].map((t) => C(146 + 80 * t, 291 - 29 * t, 1.1, "#5a2c0c")), L("M150 289.500L156 287.300M214 266.300L220 264.200", "#d21f4c", 6)),
    fine(R(17).map((i) => { const t = i / 16; const x = 164 + 42 * t, y = 212 + Math.sin(t * Math.PI) * 42; return i % 3 === 0 ? flower(x, y, 4.4) : jasmine(x, y, 4.2); })),
    cut(P("M160 212C150 236 146 262 128 300C140 300 150 292 156 282C166 258 168 234 172 210Z", "url(#pit)"), L("M164 214C156 240 152 264 134 298M169 213C162 238 160 262 146 294", "#a85c08", 1.2, 'opacity=".6"')),
    // head: hair, crown band and peacock feather
    G(at(194, 146, 0.62, 18), featherEye()), G(at(188, 146, 0.52, -6), featherEye()), G(at(199, 148, 0.5, 40), featherEye()),
    cut(P("M185 143C167 143 159 156 162 170C155 176 156 188 160 194C154 202 160 212 167 212C170 219 179 219 184 214C190 219 199 219 202 212C210 212 215 202 209 194C214 188 214 176 208 170C211 156 203 143 185 143Z", "#1c1730"), R(9).map((i) => L(`M${168 + i * 4.3} ${168 + (i % 2) * 3}Q${166 + i * 4.3} 190 ${170 + i * 3.9} 210`, "#4a4270", 1.1, 'opacity=".8"')), R(5).map((i) => L(`M${166 + i * 9.500} 196q-6 7 0 12q7 2 5 -5`, "#5a5288", 1.200))),
    fine(P("M162 160Q185 172 208 160L207 150Q185 160 163 150Z", "#f3c34e"), R(9).map((i) => C(165.500 + i * 4.900, 156.500 + Math.sin((i / 8) * Math.PI) * 6, 1.500, i % 2 ? "#d21f4c" : "#fff6d8")), P("M176 152Q185 138 194 152Q185 158 176 152Z", "#f3c34e"), C(185, 150, 2.600, "#19a3a3")),
    E(163, 184, 3, 5, "#4c8fc4"), C(162, 191, 2.600, "#f3c34e"),
    // ── Radha, leaning on his shoulder ──
    cut(P("M84 276C70 296 52 318 46 338C72 352 128 352 152 340C152 318 142 296 132 276Z", "url(#leh)"), folds(80, 138, 284, 342, 11, "#7fe0b8", 1.6), P("M46 338C72 352 128 352 152 340L153 349C128 362 70 362 43 347Z", "#f3c34e"), R(16).map((i) => C(50 + i * 6.600, 346 + Math.sin((i / 15) * Math.PI) * 9.500, 1.500, "#d21f4c"))),
    cut(P("M134 168C152 166 163 180 160 197C158 209 154 214 152 222C158 246 156 268 150 288C138 306 96 310 70 298C74 270 78 246 90 226C100 214 110 210 113 198C112 182 120 169 134 168Z", "url(#veil)")),
    fine(L("M134 168C152 166 163 180 160 197C158 209 154 214 152 222C158 246 156 268 150 288", "#ffd76a", 3), L("M70 298C96 310 138 306 150 288", "#ffd76a", 4.500), R(13).map((i) => C(75 + i * 6, 300 + Math.sin((i / 12) * Math.PI) * 4 - i * 0.700, 1.100, "#9c0f3a"))),
    L("M128 184C120 212 104 226 94 262M136 186C132 216 118 236 112 290M144 190C144 220 134 246 132 294", "#ff8fa6", 1.300, 'opacity=".55"'), L("M124 200C112 226 98 240 84 292", "#6e0a2a", 1.600, 'opacity=".4"'),
    R(20).map(() => { const y = rnd(222, 288), x = rnd(98 - (y - 222) * 0.3, 146); return G(at(x, y, 0.3), R(5).map((k) => P(leaf(3, 8), "#ffd76a", `transform="rotate(${k * 72})"`))); }),
    // flowers in her hair, showing at the edge of the veil
    fine(R(9).map((i) => jasmine(119 + i * 4.300, 200 - Math.sin((i / 8) * Math.PI) * 8 + i * 0.500, 4))),
    fine(P("M130 171Q135 162 141 170Q136 176 130 171Z", "#f3c34e"), C(135.500, 169, 1.700, "#19a3a3")),
    // his left arm, around her
    cut(P("M160 216C150 222 128 230 108 234C98 236 94 246 102 250C124 252 150 244 166 232Z", "url(#skin)"), P("M101 235C92 234 86 240 86 246C90 252 98 252 106 249Z", "#6fb0d8"), P("M112 232L120 230L123 248L115 250Z", "#f3c34e"), P("M146 223L154 219L161 234L153 239Z", "#f3c34e")),
    fine(garland(30, 352, 150, 402, 270, 352, 30, 5), R(9).map((i) => { const x = 42 + i * 27, y = 354 + Math.sin((i / 8) * Math.PI) * 22; return R(4).map((k) => flower(x, y + 8 + k * 9, 3.900, k % 2 ? "#ef6f97" : "#ffc53a", k % 2 ? "#ffd3de" : "#fff0a0")).join(""); })),
  ];
}

/* ── ivory arch, inlaid like the old temples of Braj ── */
const inlay = (x, y, s, r, k = 1) => G(at(x, y, s, r, k), L("M0 0C10 -20 -8 -40 4 -62C12 -76 28 -72 26 -60", "#1f7a63", 1.500), [[2, -14, 60], [-2, -30, -64], [0, -46, 58], [6, -64, -50], [20, -70, 30]].map(([a, b, c]) => P(leaf(3.600, 13), "#2a8f6c", `transform="translate(${a} ${b}) rotate(${c})"`)), G(at(25, -56, 0.26, 150), [-60, 60, -30, 30, 0].map((d) => P(leaf(10, 32), d % 60 ? "#e2557f" : "#f59ab2", `transform="rotate(${d})"`))), C(-9, -36, 2.400, "#e8912a"), C(12, -20, 2.400, "#c81f48"));
function archPath() { // cusped opening, 390 wide
  const cusp = [[52, 300], [52, 262], [40, 236], [70, 214], [68, 176], [104, 166], [112, 128], [150, 124], [172, 92], [195, 62]];
  let d = `M52 2000V300`;
  for (let i = 0; i < cusp.length - 1; i++) { const [a, b] = cusp[i], [c, e] = cusp[i + 1]; if (i === 0) { d += `L${c} ${e}`; continue; } const r = Math.hypot(c - a, e - b) * 0.62; d += `A${f(r)} ${f(r)} 0 0 1 ${c} ${e}`; }
  for (let i = cusp.length - 1; i > 0; i--) { const [a, b] = cusp[i], [c, e] = cusp[i - 1]; if (i === 1) { d += `L${390 - c} ${e}`; continue; } const r = Math.hypot(c - a, e - b) * 0.62; d += `A${f(r)} ${f(r)} 0 0 1 ${390 - c} ${e}`; }
  return d + "V2000";
}
function archTop() {
  const H = 860, o = archPath();
  const defs = lin("iv", [[0, "#fff6e2"], [1, "#f1dcb8"]]) + lin("gold", [[0, "#ffe08a"], [0.5, "#dfa02f"], [1, "#a8661a"]], 1, 1);
  const col = (k) => G(k ? 'transform="translate(390 0) scale(-1 1)"' : "", cut(P(`M4 312H46V${H + 40}H4Z`, "url(#iv)")), L(`M12 330V${H + 20}M38 330V${H + 20}`, "#dfa02f", 1.600), R(8).map((i) => inlay(25, 404 + i * 76, 0.78, 0, i % 2 ? 1 : -1)), cut(P("M-2 292H52V304H-2ZM2 304H48L42 324H8Z", "url(#iv)"), L("M0 298H50M6 314H44", "#dfa02f", 1.600)), G(at(25, 352, 0.5), lotus(0, 0, 1)));
  return [390, H, defs,
    deep(P(`M-20 -20H410V${H + 60}H338${o.replace(/^M52 2000/, "").length ? "" : ""}V300${rev()}V${H + 60}H-20Z`, "url(#iv)")),
    L(o, "url(#gold)", 5), L(o, "#7a2a3a", 1.200), 
    G("", inlay(66, 128, 1.25, -28), inlay(324, 128, 1.25, 28, -1), inlay(140, 74, 0.8, -52), inlay(250, 74, 0.8, 52, -1), inlay(28, 214, 0.9, -8), inlay(362, 214, 0.9, 8, -1)),
    cut(P("M-10 -10H400V20Q382 32 365 20Q347 32 330 20Q312 32 295 20Q278 32 260 20Q243 32 225 20Q208 34 195 34Q182 34 165 20Q147 32 130 20Q112 32 95 20Q78 32 60 20Q43 32 25 20Q8 32 -10 20Z", "#c81f48"), L("M-10 15H400", "#ffd76a", 2)),
    G(at(195, 56, 0.62), lotus(0, 0, 1)), { side: [G(at(62, 66, 0.62), peacockBody(false)), col(0)] }];
}
// the same cusps, drawn from right to left, to close the stone around the opening
function rev() {
  const cusp = [[52, 300], [52, 262], [40, 236], [70, 214], [68, 176], [104, 166], [112, 128], [150, 124], [172, 92], [195, 62]];
  let d = "";
  const seg = (a, b, c, e) => { const r = Math.hypot(c - a, e - b) * 0.62; return `A${f(r)} ${f(r)} 0 0 0 ${f(c)} ${f(e)}`; };
  for (let i = 0; i < cusp.length - 1; i++) { const [a, b] = cusp[i], [c, e] = cusp[i + 1]; d += i ? seg(390 - a, b, 390 - c, e) : `L${390 - c} ${e}`; }
  for (let i = cusp.length - 1; i > 0; i--) { const [a, b] = cusp[i], [c, e] = cusp[i - 1]; d += i > 1 ? seg(a, b, c, e) : `L${c} ${e}`; }
  return d;
}
function archBase() {
  const defs = lin("iv", [[0, "#fff6e2"], [1, "#ecd3a8"]]);
  const foot = (k) => G(k ? 'transform="translate(390 0) scale(-1 1)"' : "", cut(P("M-4 0H54V150H-4Z", "url(#iv)"), L("M4 10H46V120H4Z", "#dfa02f", 1.600)), inlay(25, 116, 1.050, 0), cut(P("M-6 -8H58V4H-6Z", "url(#iv)")));
  return [390, 190, defs, G('transform="translate(0 14)"', cut(P("M-10 112H400V190H-10Z", "url(#iv)"), P("M-10 112H400V120H-10Z", "#c81f48"), L("M-10 124H400M-10 168H400", "#dfa02f", 1.800)), R(9).map((i) => G(at(15 + i * 45, 162, 0.72), lotus(0, 0, 1)))), { side: G('transform="translate(0 14)"', foot(0)) }];
}

/* ── birds and cattle ── */
function peacockBody(tail = true) {
  return G("", tail ? G("", R(15).map((i) => { const a = 104 + i * 3.600 + (i % 3) * 3; return G(at(-16 - (i % 4) * 7, 4 + (i % 3) * 4, 0.95 + (i % 4) * 0.2, -a), featherEye()); })) : "",
    tail ? cut(P("M-4 -14C-34 -14 -62 2 -84 26C-58 30 -22 32 2 18Z", "#1b7a5c"), R(26).map((i) => { const t = i / 25; return P("M-5 -3Q0 7 5 -3Z", i % 2 ? "#d9a92c" : "#5fb35a", `transform="translate(${f(-8 - (i % 9) * 7.500)} ${f(-4 + Math.floor(i / 9) * 8 + (i % 9) * 2.200)}) rotate(60)"`); })) : "",
    L("M4 22L2 50M12 22L14 50M2 50l-7 3M2 50l6 3M14 50l-6 3M14 50l7 3", "#b8772a", 2.400),
    cut(P("M14 -64C24 -64 27 -54 23 -46C20 -36 20 -28 26 -16C34 2 24 22 4 24C-14 24 -20 8 -14 -4C-8 -14 4 -18 8 -30C10 -40 6 -44 6 -52C6 -60 10 -64 14 -64Z", "#1f57b5")),
    fine(R(18).map((i) => P("M-3.500 -2Q0 4.500 3.500 -2Z", i % 2 ? "#4f8fe0" : "#19a3a3", `transform="translate(${f(11 + (i % 4) * 4 - Math.floor(i / 4) * 1)} ${f(-32 + Math.floor(i / 4) * 9)})"`))),
    cut(P("M-14 -2C-4 -10 14 -8 16 4C8 16 -8 18 -20 10Z", "#c97a2a"), L("M-14 2Q0 -4 14 4M-14 7Q0 2 10 9", "#ffe2a0", 1.300)),
    P("M22 -56L35 -51L21 -49Z", "#e8b23a"), C(17, -55, 3, "#fff"), C(18, -55, 1.900, "#111"), L("M10 -59Q17 -63 24 -58", "#fff", 1.300),
    [-26, -9, 8, 25].map((d) => G(`transform="translate(13 -64) rotate(${d})"`, L("M0 0V-13", "#1b2f87", 1.200), C(0, -15, 2.500, "#19a3a3"), C(0, -15, 1.100, "#ffe08a"))));
}
const peacock = () => { reseed(3); return [330, 250, "", G(at(248, 96, 1.050), peacockBody(true))]; };
const feather = () => [90, 260, "", G(at(45, 250), L("M0 0Q-3 -80 0 -150", "#efe0a6", 2.200), fine(R(44).map((i) => { const t = i / 43, k = i % 2 ? 1 : -1, y = -30 - t * 110; return L(`M0 ${f(y + 10)}Q${f(k * 9)} ${f(y)} ${f(k * (11 + t * 6))} ${f(y - 16)}`, ["#2c8f5d", "#7dbb45", "#1b6f63", "#c0b23a"][i % 4], 1.500); })), G(at(0, -72, 1.650), featherEye()))];

function cow() {
  const w = "#fffaf0", sh = "#e6cfae";
  const leg = (x, dx, far) => (far ? fine : cut)(P(`M${x - 6} 100C${x - 10} 118 ${x} 122 ${x} 126C${x - 2} 140 ${x + dx} 158 ${x + dx - 1} 186H${x + dx + 11}C${x + dx + 12} 160 ${x + 20} 142 ${x + 28} 118Q${x + 26} 100 ${x + 12} 94Z`, far ? sh : w), P(`M${x + dx - 2} 185H${x + dx + 12}V193H${x + dx - 3}Z`, "#6b2f1a"), L(`M${x + dx - 1} 174H${x + dx + 11}`, "#e8912a", 3));
  return [270, 246, lin("cw", [[0, "#fffdf6"], [1, "#efdcbc"]]), G('transform="translate(0 18)"',
    leg(70, 8, true), leg(168, -4, true),
    cut(L("M50 74C34 82 34 112 40 140", w, 5), P("M36 138Q30 152 40 164Q50 152 45 137Z", "#5a2c14")),
    cut(P("M48 92C46 70 62 62 90 66C112 68 128 64 142 58C150 44 166 46 170 60C184 62 196 52 204 42C212 46 220 60 220 72C214 88 202 98 196 112C190 130 172 136 150 134C120 132 92 138 70 132C52 126 48 112 48 92Z", "url(#cw)")),
    leg(56, -4, false), leg(152, 6, false),
    L("M196 92Q190 112 178 124M204 78Q202 96 194 108", sh, 2),
    // head turned back to listen to the flute
    cut(P("M200 48C196 34 206 20 220 20C232 20 238 30 240 40C246 52 254 62 252 72C248 80 236 78 230 72C218 72 204 64 200 48Z", "url(#cw)")),
    cut(P("M204 34C190 28 180 34 176 42C186 50 198 48 206 42Z", w), P("M200 37Q190 35 183 41Q192 44 200 40Z", "#f2a7a0")), 
    cut(L("M212 22C204 14 202 4 208 -6", "#c1631c", 5), L("M226 20C230 10 238 6 244 -4", "#c1631c", 5)), C(208, -7, 3, "#f3c34e"), C(244, -5, 3, "#f3c34e"),
    P("M222 38Q230 32 236 41Q229 45 222 38Z", "#fff", 'stroke="#2a1420" stroke-width="1.6"'), C(230, 39, 2.900, "#2a1420"), L("M236 41l5 2", "#2a1420", 1.300), E(246, 68, 6.500, 6, "#f2a7a0"), C(248, 66, 1.300, "#5a2c14"), L("M238 73Q243 76 249 74", "#8a3a3a", 1.200),
    P(leaf(3, 11), "#c81f48", 'transform="translate(218 32)"'), C(218, 20, 3, "#f3c34e"),
    // palm prints and cloth, the way the cows of Shrinathji are dressed
    [[78, 88, -10], [112, 104, 8], [70, 116, 20], [168, 78, -14], [150, 116, 0]].map(([x, y, r]) => G(at(x, y, 0.62, r), E(0, 2, 5.500, 6, "#e8622a"), [-28, -10, 8, 26].map((d) => P(leaf(2.200, 11), "#e8622a", `transform="rotate(${d}) translate(0 -3)"`)), P(leaf(2.200, 9), "#e8622a", 'transform="translate(5 3) rotate(66)"'))),
    cut(P("M96 62C112 72 134 70 146 58L150 100C134 108 110 108 98 102Z", "#c81f48"), L("M98 96C112 102 134 102 149 94", "#ffd76a", 2.600), R(7).map((i) => C(103 + i * 7, 101 + Math.sin((i / 6) * 3.140) * 3, 2, "#ffd76a")), G(at(123, 88, 0.42), R(8).map((k) => P(leaf(5, 14), "#ffd76a", `transform="rotate(${k * 45})"`)), C(0, 0, 4, "#19a3a3"))),
    fine(garland(200, 62, 196, 104, 222, 74, 13, 4.200)), cut(P("M203 96Q209 90 215 96L217 106H201Z", "#f3c34e"), C(209, 108, 2.400, "#a8661a")))];
}

/* ── the forest and the river ── */
function kadambaTree() {
  reseed(21);
  const bark = "#4a2a2a";
  return [390, 560, lin("bk", [[0, "#7a4a3a"], [1, "#3a1e24"]], 1, 0), G('transform="translate(0 40)"',
    clump(292, 78, 90, 44, { n: 44 }), 
    cut(P("M352 540C342 440 356 360 340 290C330 246 300 210 250 186C196 162 120 160 40 138L42 128C130 146 206 142 262 164C292 176 314 194 330 214C334 180 328 140 316 100L332 96C346 130 352 172 356 204C366 180 382 164 400 154V200C386 220 380 260 382 310C386 390 392 460 400 540Z", "url(#bk)"), L("M362 520C356 440 370 360 356 290C346 250 326 226 300 204M376 520C372 440 378 360 370 290M250 176C190 158 130 156 70 142", "#9a6a52", 1.800, 'opacity=".7"')),
    clump(52, 108, 66, 30, { n: 36 }), clump(142, 96, 74, 40, { n: 44 }), clump(352, 122, 62, 66, { n: 46 }), clump(238, 104, 66, 42, { n: 38 }), clump(8, 84, 44, 34, { n: 24 }), clump(196, 66, 54, 28, { n: 26 }),
    fine([[40, 118], [74, 98], [112, 116], [146, 82], [176, 110], [204, 66], [238, 122], [262, 82], [300, 114], [340, 150], [366, 96], [14, 84], [330, 74]].map(([x, y]) => kadamba(x, y, rnd(7, 10)))))];
}
const templeSil = (x, y, w, h, c, g) => { // Braj temple with a tall ribbed spire
  const s = (cx, cw, ch) => P(`M${cx - cw} ${y}V${y - ch * 0.3}C${cx - cw} ${y - ch * 0.62} ${cx - cw * 0.45} ${y - ch * 0.86} ${cx} ${y - ch}C${cx + cw * 0.45} ${y - ch * 0.86} ${cx + cw} ${y - ch * 0.62} ${cx + cw} ${y - ch * 0.3}V${y}Z`, c) + R(5).map((i) => L(`M${f(cx - cw * 0.9 + i * cw * 0.45)} ${y - ch * 0.3}Q${f(cx - cw * 0.7 + i * cw * 0.35)} ${y - ch * 0.7} ${cx} ${y - ch}`, g, 0.8, 'opacity=".7"')).join("") + L(`M${cx - cw} ${y - ch * 0.3}H${cx + cw}M${cx} ${y - ch}v-9`, g, 1.200) + P(`M${cx} ${y - ch - 9}l9 3l-9 3Z`, "#ff8a2a");
  return cut(s(x - w * 0.62, w * 0.24, h * 0.62), s(x + w * 0.62, w * 0.24, h * 0.62), s(x, w * 0.42, h), P(`M${x - w} ${y - h * 0.2}H${x + w}V${y + 6}H${x - w}Z`, c), R(5).map((i) => P(`M${f(x - w * 0.86 + i * w * 0.37)} ${y + 6}v${-h * 0.1}a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0v${h * 0.1}Z`, "#ffc766")));
};
function hills() {
  reseed(5);
  const ridge = (y, amp, c, k) => { const pts = R(27).map((i) => [i * 20 - 20, y + Math.sin(i * 0.7 + k) * amp + Math.sin(i * 1.9 + k * 2) * amp * 0.4]); return cut(P(`M-20 300L${pts.map((p) => p.map(f).join(" ")).join("L")}L520 300Z`, c)); };
  return [500, 240, "", ridge(74, 20, "#8f7fc0", 0), ridge(108, 15, "#6a63ab", 2), templeSil(120, 146, 52, 96, "#a47bb8", "#e9c6e6"), templeSil(360, 150, 44, 78, "#9670ae", "#e2bce2"), ridge(150, 9, "#4a5196", 4), R(24).map((i) => { const x = i * 22 + rnd(-6, 6), y = 176 + rnd(-6, 6), r = rnd(12, 20); return fine(E(x, y, r, r * 0.85, pick(["#2f4a80", "#38568a", "#2a4276"])), E(x - 3, y - 4, r * 0.6, r * 0.45, "#5272a6", 'opacity=".6"')); }), ridge(196, 5, "#263a6c", 1)];
}
function river() {
  reseed(9);
  const cols = ["#3b5fb0", "#3154a4", "#284895", "#213d85", "#1a3274", "#152963"];
  return [500, 340, "", cols.map((c, k) => { const y = 16 + k * 48, amp = 4 + k * 1.500, w = 50 + k * 10; let d = `M-60 ${y}`; for (let x = -60; x < 560; x += w) d += `q${w / 4} ${-amp * 1.700} ${w / 2} 0t${w / 2} 0`; return cut(P(`${d}V400H-60Z`, c)) + R(7).map(() => { const x = rnd(0, 470), yy = y + rnd(12, 40), l = rnd(14, 36); return L(`M${f(x)} ${f(yy)}q${f(l / 2)} -4 ${f(l)} 0`, pick(["#9cc3f0", "#ffe3a6", "#7fa8e4"]), 1.600, 'opacity=".55"'); }).join(""); }).join("")];
}
function bank() { // near shore, full of flowers
  reseed(31);
  const blade = (x, y, l, r, c) => P(leaf(3.200, l), c, `transform="translate(${f(x)} ${f(y)}) rotate(${f(r)})"`);
  return [430, 200, "", cut(P("M-20 220V92Q60 60 130 84T270 92T450 66V220Z", "#17604e")), cut(R(70).map((i) => blade(i * 6.500 - 6, 104 + Math.sin(i) * 10, rnd(26, 48), rnd(-24, 24), pick(["#1d7358", "#2a8a62", "#14564a"])))), cut(P("M-20 220V124Q70 98 160 118T320 120T450 104V220Z", "#1f7a57")), cut(R(64).map((i) => blade(i * 7.200 - 6, 140 + Math.sin(i * 2) * 8, rnd(20, 38), rnd(-28, 28), pick(["#3a9b67", "#57b077", "#2a8a62"])))), fine(R(34).map((i) => { const x = i * 13 + rnd(-4, 4), y = rnd(112, 176); return i % 3 ? flower(x, y, rnd(4, 7), ...pick([["#ff9a2e", "#ffd04d"], ["#ef6f97", "#ffd3de"], ["#ffc53a", "#fff0a0"]])) : jasmine(x, y, rnd(5, 8)); })), cut(P("M-20 220V170Q100 152 215 166T450 158V220Z", "#0f4a43"))];
}
const lotusOpen = () => [150, 110, "", pad(75, 92, 66), pad(30, 98, 30, "#1d6655"), G(at(75, 90, 1.800), lotus(0, 0, 1))];
const lotusBud = () => [150, 110, "", pad(75, 92, 66), pad(120, 98, 28, "#1d6655"), G(at(75, 90, 1.600), lotus(0, 0, 1, undefined, 0.26))];
const moon = () => [300, 300, rad("hl", [[0, "#fff3c4", 0.9], [0.42, "#ffe39a", 0.45], [1, "#ffe39a", 0]]) + rad("mn", [[0, "#fffdf0"], [0.7, "#ffefbf"], [1, "#f6d58c"]], 'cx=".4" cy=".36"'), C(150, 150, 148, "url(#hl)"), cut(C(150, 150, 74, "url(#mn)")), [[128, 130, 13], [170, 122, 7], [164, 168, 16], [128, 176, 6], [186, 146, 5]].map(([x, y, r]) => C(x, y, r, "#eccb86", 'opacity=".45"'))];
function cloud() { const curl = (x, y, r, c, k) => cut(C(x, y, r, c), L(`M${x + r * 0.7} ${y}A${r * 0.7} ${r * 0.7} 0 1 0 ${x} ${y + r * 0.7}A${r * 0.42} ${r * 0.42} 0 0 0 ${x} ${y - r * 0.14}`, k, 1.600)); return [280, 110, "", cut(P("M10 92Q10 78 30 78H250Q272 78 272 92Q272 100 250 100H30Q10 100 10 92Z", "#ffe6d2")), curl(66, 66, 26, "#ffd3c4", "#e58d8d"), curl(206, 68, 24, "#ffd3c4", "#e58d8d"), curl(108, 48, 34, "#ffe6d2", "#eda08e"), curl(162, 52, 32, "#fff1e0", "#eda08e"), curl(134, 74, 22, "#fff8ec", "#eda08e")]; }
function mandap() {
  reseed(17);
  const post = (x) => cut(P(`M${x - 7} 92H${x + 7}V232H${x - 7}Z`, "#f3c34e"), R(9).map((i) => L(`M${x - 7} ${106 + i * 14}L${x + 7} ${98 + i * 14}`, "#c81f48", 3)));
  return [300, 260, "", post(48), post(252), cut(P("M24 94C36 46 96 40 150 8C204 40 264 46 276 94Z", "#c81f48"), R(7).map((i) => L(`M150 8Q${60 + i * 30} 50 ${36 + i * 38} 94`, "#ffd76a", 1.600)), P("M20 92H280V104Q264 118 248 104Q232 118 216 104Q199 118 183 104Q166 118 150 104Q134 118 117 104Q101 118 84 104Q68 118 52 104Q36 118 20 104Z", "#f3c34e")), G(at(150, 12, 0.6), lotus(0, 0, 1)), fine(garland(48, 116, 100, 172, 150, 116, 17, 5.500), garland(150, 116, 200, 172, 252, 116, 17, 5.500), [48, 252].map((x) => R(12).map((k) => flower(x, 118 + k * 9.500, 5, k % 2 ? "#ef6f97" : "#ff9a2e", k % 2 ? "#ffd3de" : "#ffd04d")))), cut(P("M14 232H286V248H14Z", "#fff1d4"), P("M4 246H296V262H4Z", "#ecd3a8")), cut(P("M118 206H182L174 234H126Z", "#b4532a"), L("M120 214H180", "#ffd76a", 2)), fine(P("M150 150C156 170 176 180 170 202Q164 210 150 210Q134 210 130 200C126 182 142 174 150 150Z", "#f2601b"), P("M150 172C156 184 164 190 160 202Q150 210 140 202C138 190 146 184 150 172Z", "#ffc53a"))];
}
function matki(broken = false) { // the butter pots Krishna could never leave alone
  const pot = (x, y, s, c, b) => G(at(x, y, s), L("M0 -110L0 -58M-22 -40L0 -70L22 -40", "#8a5a2a", 3), cut(P("M-24 -40H24L20 -28C48 -18 52 26 0 40C-52 26 -48 -18 -20 -28Z", c)), cut(P("M-27 -46Q0 -40 27 -46L24 -36Q0 -30 -24 -36Z", b)), fine(P("M-22 -46C-18 -62 -4 -56 0 -62C6 -54 20 -60 22 -46Q0 -40 -22 -46Z", "#fffaf0"), P("M10 -42C14 -30 10 -20 13 -14C18 -20 17 -34 19 -43Z", "#fffaf0")), L("M-38 -4Q0 12 38 -4", "#fff1d4", 2.200), R(9).map((i) => C(-32 + i * 8, 8 + Math.sin((i / 8) * 3.140) * 5, 2, "#ffd76a")));
  return [260, 240, "", pot(66, 150, 1, "#c8552a", "#e8912a"), pot(194, 138, 1, "#19808a", "#f3c34e"), broken ? smashed(130, 190, 1.080) : pot(130, 190, 1.080, "#c81f48", "#f3c34e"), fine(garland(0, 26, 130, 92, 260, 26, 28, 6))];
}
function boat() {
  reseed(23);
  return [360, 220, "", G(at(292, 124, 0.75), peacockBody(false)), cut(P("M20 128C60 190 280 200 336 116C318 126 300 128 280 130H74C52 130 34 130 20 128Z", "#8a3a1e"), P("M20 128C52 146 300 150 336 116C330 142 316 158 300 166C230 180 110 178 62 162C44 154 28 142 20 128Z", "#c81f48"), L("M34 144C90 162 270 166 320 140", "#ffd76a", 2.600)), R(9).map((i) => G(at(70 + i * 27, 166 - Math.abs(i - 4) * 1.200, 0.4), lotus(0, 0, 1, ["#e8912a", "#f3c34e", "#ffe08a", "#fff6d8"]))), cut(P("M104 128V70H112V128ZM222 128V70H230V128Z", "#f3c34e"), P("M88 72C98 40 140 34 167 14C194 34 236 40 246 72Q230 84 214 72Q199 84 183 72Q167 84 151 72Q135 84 119 72Q104 84 88 72Z", "#f0a828"), R(5).map((i) => L(`M167 14Q${127 + i * 20} 44 ${104 + i * 31} 74`, "#c81f48", 1.600))), fine(garland(108, 78, 167, 116, 226, 78, 18, 4.600), R(16).map((i) => flower(98 + i * 9, 126 + (i % 2) * 3, 5.500, ...pick([["#ff9a2e", "#ffd04d"], ["#ef6f97", "#ffd3de"]]))))];
}

const smashed = (x, y, s) => G(at(x, y, s), L("M0 -110L0 -58M-22 -40L0 -70L22 -40", "#8a5a2a", 3),
  fine(P("M-16 -20C-20 6 -14 22 -9 34C-6 22 -4 14 0 20C2 40 6 52 10 40C12 22 14 8 17 -18Z", "#fffaf0"), E(-24, 44, 4, 6, "#fffaf0"), E(20, 58, 3.500, 5, "#fffaf0")),
  cut(P("M-24 -40H24L20 -28C38 -21 48 -6 44 8L30 0L22 -12L12 -2L2 -16L-8 -4L-18 -14L-28 2L-44 8C-48 -6 -38 -21 -20 -28Z", "#c81f48")), cut(P("M-27 -46Q0 -40 27 -46L24 -36Q0 -30 -24 -36Z", "#f3c34e")),
  cut(P("M-46 20L-26 14L-30 34Z", "#c81f48"), P("M28 22L46 26L36 42Z", "#a8143a"), P("M-6 46L10 50L-2 60Z", "#c81f48")));
/* ── picture border for the letter: night-blue cloth, lotuses, cows and peacocks ── */
const BW = 390;
function borderGround(h) { return P(`M0 0H${BW}V${h}H0Z`, "#142052") + R(Math.round(h / 5)).map(() => G(at(rnd(0, BW), rnd(0, h), rnd(0.2, 0.36), rnd(0, 360)), R(5).map((k) => P(leaf(4, 11), "#3c56a8", `transform="rotate(${k * 72})"`)))).join(""); }
const vine = (y0, h, x, k) => { const n = Math.round(h / 60); let d = `M${x} ${y0}`; const step = h / n; for (let i = 0; i < n; i++) d += `q${(i % 2 ? -1 : 1) * 13 * k} ${step / 2} 0 ${step}`; return L(d, "#2f9a6c", 2) + R(n).map((i) => { const y = y0 + step * (i + 0.5), s = (i % 2 ? -1 : 1) * k; return G(at(x + s * 6, y), P(leaf(4.500, 15), "#3fae78", `transform="rotate(${s * 70})"`), P(leaf(4, 13), "#2f8a66", `transform="rotate(${s * 125})"`), P(leaf(4, 12), "#57c08a", `transform="translate(${-s * 6} 8) rotate(${-s * 60})"`)); }).join(""); };
function borderMid() { reseed(41); const h = 240; const side = (k) => G(k ? `transform="translate(${BW} 0) scale(-1 1)"` : "", vine(0, h, 25, 1), G(at(25, 46, 0.62), lotus(0, 0, 1)), G(at(25, 166, 0.62), lotus(0, 0, 1, ["#e8912a", "#f3c34e", "#ffe08a", "#fff6d8"])), fine(flower(14, 100, 5), flower(37, 106, 5, "#ef6f97", "#ffd3de"), flower(14, 220, 5, "#ef6f97", "#ffd3de"), flower(37, 214, 5))); return [BW, h, "", borderGround(h), { side: side(0) }, P(`M50 0H340V${h}H50Z`, "#f3c34e"), P(`M53 0H337V${h}H53Z`, "#8e1238"), P(`M56 0H334V${h}H56Z`, "#fdf0d6")]; }
const cow1 = cow();
function borderTop() {
  reseed(43); const h = 300;
  const win = (o, c) => P(`M${50 + o} ${h}V${206}C${50 + o} ${182 + o * 0.6} ${72 + o} ${184 + o} ${78 + o * 0.8} ${168 + o}C${92 + o * 0.6} ${168 + o} ${104 + o * 0.4} ${152 + o} ${128} ${148 + o}C${150} ${146 + o} ${172} ${134 + o} ${195} ${112 + o * 1.200}C${218} ${134 + o} ${240} ${146 + o} ${262} ${148 + o}C${286 - o * 0.4} ${152 + o} ${298 - o * 0.6} ${168 + o} ${312 - o * 0.8} ${168 + o}C${318 - o} ${184 + o} ${340 - o} ${182 + o * 0.6} ${340 - o} ${206}V${h}Z`, c);
  const side = (k) => G(k ? `transform="translate(${BW} 0) scale(-1 1)"` : "", G(at(8, 32, 0.5), ...cow1.slice(3)), clump(26, 26, 40, 22, { n: 24, l: 12, w: 3.800 }), fine(kadamba(16, 28, 5.500), kadamba(44, 20, 5), kadamba(66, 32, 5.500)), G(at(24, 178, 0.6), lotus(0, 0, 1)), vine(192, 108, 25, 1), fine(flower(14, 250, 5), flower(37, 244, 5, "#ef6f97", "#ffd3de")));
  return [BW, h, cow1[2], borderGround(h), L(`M0 6H${BW}`, "#f3c34e", 4), { side: side(0) }, cut(win(0, "#f3c34e")), win(3, "#8e1238"), win(6, "#fdf0d6"), G(at(195, 108, 1.120), lotus(0, 0, 1)), G(at(195, 60, 0.62, 0), featherEye()), G(at(188, 62, 0.52, -34), featherEye()), G(at(202, 62, 0.52, 34), featherEye())];
}
function borderEnd() {
  reseed(47); const h = 210;
  const win = (o, c) => P(`M${50 + o} 0V${70}C${50 + o} ${96 - o} ${74 + o} ${92 - o} ${84 + o} ${108 - o}C${110} ${104 - o} ${160} ${118 - o} ${195} ${136 - o}C${230} ${118 - o} ${280} ${104 - o} ${306 - o} ${108 - o}C${316 - o} ${92 - o} ${340 - o} ${96 - o} ${340 - o} ${70}V0Z`, c);
  const side = (k) => G(k ? `transform="translate(${BW} 0) scale(-1 1)"` : "", vine(0, 90, 25, 1), G(at(25, 60, 0.6), lotus(0, 0, 1)), G(at(56, 156, 0.5, 0), peacockBody(false)), clump(8, 176, 26, 18, { n: 18, l: 12, w: 3.600 }), pad(110, 186, 26), G(at(110, 184, 0.72), lotus(0, 0, 1)));
  return [BW, h, "", borderGround(h), P(`M0 184Q50 176 98 184T195 184T292 184T${BW} 184V${h}H0Z`, "#2b4a9c"), L(`M0 194Q50 186 98 194T195 194T292 194T${BW} 194`, "#7fa8e4", 1.400), { side: side(0) }, cut(win(0, "#f3c34e")), win(3, "#8e1238"), win(6, "#fdf0d6"), pad(195, 190, 40), G(at(195, 188, 1.150), lotus(0, 0, 1)), L(`M0 ${h - 3}H${BW}`, "#f3c34e", 4)];
}
/* frame for each function: a window in an ivory wall */
function jharokha() {
  const o = "M44 300V150C44 128 62 128 66 112C86 112 96 96 112 84C132 84 146 66 160 44C174 66 188 84 208 84C224 96 234 112 254 112C258 128 276 128 276 150V300Z";
  return [320, 330, lin("iv", [[0, "#fff6e2"], [1, "#f1dcb8"]]), deep(`<path fill-rule="evenodd" fill="url(#iv)" d="M16 24Q160 -16 304 24V318H16Z ${o}"/>`), L(o, "#dfa02f", 4), L(o, "#8e1238", 1.100), inlay(40, 104, 0.78, -10), inlay(280, 104, 0.78, 10, -1), inlay(92, 62, 0.62, -46), inlay(228, 62, 0.62, 46, -1), G(at(160, 40, 0.62), lotus(0, 0, 1)), [30, 290].map((x) => R(3).map((i) => fine(flower(x, 172 + i * 44, 5.500, ...(i % 2 ? ["#ef6f97", "#ffd3de"] : ["#ff9a2e", "#ffd04d"]))))), cut(P("M4 298H316V322H4Z", "#fff1d4"), P("M10 318H310V328H10Z", "#ecd3a8")), L("M8 310H312", "#c81f48", 2)];
}
/* one leaf of the painted shutters; the site flips it for the other side */
function shutter() {
  const panel = (y, h, body) => cut(P(`M16 ${y}H108V${y + h}H16Z`, "#1b4f8f"), L(`M20 ${y + 4}H104V${y + h - 4}H20Z`, "#f3c34e", 1.400), ...body);
  return [124, 290, lin("sh", [[0, "#2a6fb0"], [1, "#17407c"]]), P("M0 0H124V290H0Z", "url(#sh)"), L("M5 5H119V285H5Z", "#f3c34e", 2.200),
    panel(20, 112, [G(at(62, 124, 0.95), featherEye()), G(at(56, 124, 0.72, -26), featherEye()), G(at(68, 124, 0.72, 26), featherEye())]),
    panel(148, 122, [G(at(62, 232, 1.250), lotus(0, 0, 1)), pad(62, 238, 34), fine(flower(30, 164, 5), flower(94, 164, 5), flower(30, 254, 5), flower(94, 254, 5))]),
    R(6).map((i) => C(11, 16 + i * 51.600, 2.400, "#f3c34e")), R(6).map((i) => C(113, 16 + i * 51.600, 2.400, "#f3c34e"))];
}
export const pieces = { shutter, couple, "arch-top": archTop, "arch-base": archBase, peacock, feather, cow: () => cow1, mor: () => { reseed(3); return [70, 150, "", G(at(28, 92, 1.050), peacockBody(false))]; }, tree: kadambaTree, hills, river, bank, lotus: lotusOpen, bud: lotusBud, moon, cloud, mandap, matki, "matki-broken": () => { reseed(17); return matki(true); }, boat, "border-top": borderTop, "border-mid": borderMid, "border-end": borderEnd, jharokha };
