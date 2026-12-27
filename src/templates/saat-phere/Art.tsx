/* A Hindu wedding, drawn from scratch: sandstone temple, sindoor Ganesha, kolam floor and river lamps. */

export const C = {
  stone: "#E8AB78", mid: "#CF8351", shade: "#A5552F", ink: "#3B120E", saffron: "#FF8A1F", haldi: "#FFC233",
  kumkum: "#B3131F", leaf: "#2F6B3C", jasmine: "#FFF7E6", floor: "#8E2A1E", teak: "#6A3018", brass: "#E2A93B", night: "#1C1440",
};
const ring = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (n: number) => n.toFixed(1);
const polar = (r: number, deg: number) => `${f(r * Math.cos((deg * Math.PI) / 180))} ${f(r * Math.sin((deg * Math.PI) / 180))}`;

export function Diya({ x, y, s = 1, lit = true, style }: { x: number; y: number; s?: number; lit?: boolean; style?: React.CSSProperties }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && <g className="sp-flame" style={style}><circle cy="-14" r="15" fill={C.haldi} opacity=".25" /><path d="M0 -28C7 -18 7 -9 0 -5C-7 -9 -7 -18 0 -28Z" fill={C.saffron} /><path d="M0 -20C3.4 -14 3 -9 0 -6C-3 -9 -3.4 -14 0 -20Z" fill="#FFF3B0" /></g>}
      <path d="M-17 -5Q0 1 17 -5Q14 9 0 9Q-14 9 -17 -5Z" fill="#C2592B" stroke={C.ink} strokeWidth="1.4" />
      <ellipse cy="-5" rx="17" ry="3.6" fill="#7A2E14" stroke={C.ink} strokeWidth="1.2" />
    </g>
  );
}

function Marigold({ x, y, r, c = C.saffron }: { x: number; y: number; r: number; c?: string }) {
  return <g><circle cx={x} cy={y} r={r} fill={c} stroke="#B84A08" strokeWidth={r * 0.16} /><circle cx={x} cy={y} r={r * 0.5} fill="none" stroke="#B84A08" strokeWidth={r * 0.14} strokeDasharray="1.6 1.4" /></g>;
}

/** Mango leaves and marigolds, hung over every Hindu doorway. */
export function Toran({ n = 13, className }: { n?: number; className?: string }) {
  return (
    <svg viewBox={`0 0 ${n * 30} 78`} className={className} aria-hidden>
      {ring(n).map((i) => (
        <g key={i} transform={`translate(${i * 30 + 15} 9)`}>
          <path d="M0 0C12 14 11 34 0 50C-11 34 -12 14 0 0Z" fill={i % 2 ? C.leaf : "#4B8A3F"} stroke="#18381F" strokeWidth="1.4" /><path d="M0 4V44" stroke="#18381F" strokeWidth="1" />
        </g>
      ))}
      {ring(n + 1).map((i) => <g key={i}>{ring(i % 2 ? 6 : 4).map((j) => <Marigold key={j} x={i * 30} y={12 + j * 10.5} r={5.6} c={j % 2 ? C.haldi : C.saffron} />)}</g>)}
      {ring(n * 3 + 1).map((i) => <Marigold key={i} x={i * 10} y={7} r={6.4} c={i % 2 ? C.haldi : C.saffron} />)}
    </svg>
  );
}

/** Lord Ganesha in sindoor orange, seated, right hand raised in blessing. */
export function Ganesha() {
  const arm = (d: string) => <><path d={d} fill="none" stroke={C.ink} strokeWidth="17" strokeLinecap="round" /><path d={d} fill="none" stroke="#F2701D" strokeWidth="13" strokeLinecap="round" /></>;
  return (
    <g stroke={C.ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <g stroke="none">
        {ring(24).map((i) => <path key={i} transform={`translate(0 -30) rotate(${i * 15})`} d="M-7 -74Q0 -98 7 -74Z" fill={i % 2 ? C.brass : C.haldi} />)}
        <circle cy="-30" r="76" fill={C.brass} /><circle cy="-30" r="69" fill="#7A1620" /><circle cy="-30" r="63" fill="none" stroke={C.haldi} strokeWidth="1.6" strokeDasharray="1 6" />
      </g>
      {arm("M-30 0Q-54 0 -56 -24")}{arm("M30 0Q54 0 56 -24")}
      {/* goad and lotus */}
      <path d="M-57 -30V-66M-57 -58Q-72 -58 -70 -46" fill="none" stroke={C.ink} strokeWidth="6" /><path d="M-57 -30V-66M-57 -58Q-72 -58 -70 -46" fill="none" stroke={C.brass} strokeWidth="3" />
      {[-44, 44, -22, 22, 0].map((d) => <path key={d} transform={`translate(57 -32) rotate(${d})`} d="M0 0C-8 -8 -6 -18 0 -25C6 -18 8 -8 0 0Z" fill="#F48FA8" strokeWidth="1.4" />)}
      <path d="M-64 66C-70 42 -24 40 0 50C24 40 70 42 64 66C60 84 -60 84 -64 66Z" fill={C.haldi} />
      <path d="M-52 72Q-20 56 16 70M52 72Q24 60 6 66" fill="none" stroke={C.kumkum} strokeWidth="3" />
      <ellipse cy="27" rx="41" ry="36" fill="#F2701D" />
      <path d="M-33 6C-12 26 18 44 36 44" fill="none" stroke={C.jasmine} strokeWidth="3" />
      <path d="M-38 42Q0 66 38 42L36 54Q0 74 -36 54Z" fill={C.kumkum} />
      {arm("M-34 14Q-54 24 -49 14")}
      <path d="M-59 18V-2Q-57 -7 -54 -3Q-51 -9 -48 -4Q-44 -8 -42 -2L-41 8Q-35 2 -34 8L-41 22Q-52 26 -59 18Z" fill="#FF9A50" /><circle cx="-50" cy="10" r="3" fill={C.kumkum} stroke="none" />
      {arm("M34 14Q54 26 46 34")}
      <path d="M34 34Q46 42 58 34Q54 24 46 14Q38 24 34 34Z" fill={C.jasmine} /><path d="M46 14V34M46 16Q40 26 40 36M46 16Q52 26 52 36" fill="none" strokeWidth="1.1" />
      {/* ears, head, trunk */}
      {[1, -1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M20 -60C52 -80 72 -44 54 -18C46 -8 32 -10 22 -22Z" fill="#F2701D" /><path d="M30 -52C48 -62 58 -42 48 -24C42 -16 34 -20 30 -26Z" fill="#FFB98A" stroke="none" /><circle cx="45" cy="-11" r="5" fill={C.haldi} strokeWidth="1.4" /></g>)}
      <path d="M-31 -46C-32 -72 32 -72 31 -46C31 -30 24 -14 12 -10H-12C-24 -14 -31 -30 -31 -46Z" fill="#F2701D" />
      {ring(15).map((i) => { const a = Math.PI * (0.06 + (i / 14) * 0.88); return <g key={i} strokeWidth="1"><Marigold x={Math.cos(a) * 33} y={2 + Math.sin(a) * 34} r={5.2} c={i % 2 ? C.haldi : C.jasmine} /></g>; })}
      <path d="M-14 -20Q-24 -10 -30 -13Q-26 -20 -18 -25Z" fill={C.jasmine} strokeWidth="1.5" /><path d="M14 -20Q20 -13 23 -15Q22 -20 18 -25Z" fill={C.jasmine} strokeWidth="1.5" />
      <path d="M-13 -40C-13 -14 -18 4 -6 18C6 30 28 26 27 10C26 -1 12 -1 13 8C13 13 6 12 5 4C4 -8 13 -20 13 -40" fill="#FF8534" />
      <path d="M-12 -24Q0 -20 11 -24M-13 -13Q-3 -9 7 -13M-13 -2Q-5 0 4 -3M-9 11Q-2 9 5 6" fill="none" strokeWidth="1.3" />
      {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M9 -40Q17 -50 26 -41Q18 -34 9 -40Z" fill="#fff" strokeWidth="1.6" /><circle cx="17.5" cy="-41.5" r="3.6" fill={C.ink} stroke="none" /><path d="M8 -50Q17 -58 27 -50" fill="none" strokeWidth="2" /></g>)}
      <path d="M-5 -60V-49Q0 -42 5 -49V-60" fill="none" stroke={C.jasmine} strokeWidth="3" /><path d="M0 -61V-50" stroke={C.kumkum} strokeWidth="3.4" />
      {/* crown */}
      <path d="M-33 -60Q0 -76 33 -60L28 -80Q0 -94 -28 -80Z" fill={C.brass} /><path d="M-23 -83Q-20 -104 0 -118Q20 -104 23 -83Q0 -93 -23 -83Z" fill={C.haldi} /><circle cy="-121" r="4.6" fill={C.brass} />
      <circle cy="-78" r="5.4" fill={C.kumkum} strokeWidth="1.4" />{[-18, 18].map((x) => <circle key={x} cx={x} cy="-74" r="3.6" fill={C.leaf} strokeWidth="1.2" />)}
      <path d="M-12 -92Q0 -97 12 -92M-9 -101Q0 -106 9 -101" fill="none" strokeWidth="1.4" />
      {/* offering of modaks */}
      <path d="M-26 88H26Q22 98 0 98Q-22 98 -26 88Z" fill={C.brass} />{[-14, 0, 14].map((x) => <path key={x} d={`M${x - 8} 88Q${x - 7} 80 ${x} 74Q${x + 7} 80 ${x + 8} 88Z`} fill={C.jasmine} strokeWidth="1.4" />)}
    </g>
  );
}

function Spire({ x, base, h, w, rows }: { x: number; base: number; h: number; w: number; rows: number }) {
  const half = (t: number) => w * (0.24 + 0.76 * Math.pow(Math.sin((t * Math.PI) / 2), 0.92));
  return (
    <g transform={`translate(${x} ${base - h})`} stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round">
      {ring(rows).map((i) => {
        const y = (i / rows) * h, a = half(i / rows), b = half((i + 1) / rows), d = h / rows;
        return (
          <g key={i}>
            <path d={`M${-a} ${y}H${a}L${b} ${y + d}H${-b}Z`} fill={i % 2 ? C.mid : C.stone} />
            <path d={`M${-b - 2.5} ${y + d - 4}H${b + 2.5}V${y + d}H${-b - 2.5}Z`} fill={C.shade} strokeWidth="1" />
            {[-1, 1].map((k) => <path key={k} d={`M${k * b * 0.62 - d * 0.28} ${y + d - 4}V${y + d * 0.45}Q${k * b * 0.62} ${y + d * 0.05} ${k * b * 0.62 + d * 0.28} ${y + d * 0.45}V${y + d - 4}Z`} fill={C.shade} strokeWidth=".9" />)}
          </g>
        );
      })}
      <path d={`M${-w * 0.13} 0H${w * 0.13}L${w * 0.24} ${h}H${-w * 0.24}Z`} fill={C.stone} />
      {ring(rows).map((i) => { const s = (h / rows) * (0.2 + 0.18 * (i / rows)); const y = (i + 0.5) * (h / rows); return <path key={i} d={`M0 ${y - s}L${s} ${y}L0 ${y + s}L${-s} ${y}Z`} fill={i % 2 ? C.haldi : C.kumkum} strokeWidth=".9" />; })}
      <path d={`M${-w * 0.2} -2V-9H${w * 0.2}V-2Z`} fill={C.shade} />
      <ellipse cy={-9 - w * 0.12} rx={w * 0.38} ry={w * 0.13} fill={C.stone} />
      {[-0.26, -0.13, 0, 0.13, 0.26].map((k) => <path key={k} d={`M${k * w} ${-9 - w * 0.23 + Math.abs(k) * w * 0.12}Q${k * w * 1.25} ${-9 - w * 0.12} ${k * w} ${-9 - w * 0.01 - Math.abs(k) * w * 0.12}`} fill="none" strokeWidth="1.1" />)}
      <g transform={`translate(0 ${-9 - w * 0.24}) scale(${w / 100})`}><path d="M-9 0H9L6 -5C22 -10 20 -28 6 -30H-6C-20 -28 -22 -10 -6 -5Z" fill={C.haldi} strokeWidth="2" /><path d="M-9 -30H9L0 -52Z" fill={C.brass} strokeWidth="2" /></g>
    </g>
  );
}

/** The temple at dawn. Its doors open when a guest rings the bell. */
export function Temple({ open }: { open: boolean }) {
  const arch = "M112 548V388C112 372 122 366 130 356C142 354 150 346 158 336C172 338 184 330 195 318C206 330 218 338 232 336C240 346 248 354 260 356C268 366 278 372 278 388V548Z";
  return (
    <svg viewBox="0 40 390 550" className="sp-temple" data-open={open || undefined} role="img" aria-label="A temple with Lord Ganesha inside">
      <defs>
        <clipPath id="sp-arch"><path d={arch} /></clipPath>
        <radialGradient id="sp-glow" cy=".46"><stop offset="0" stopColor="#FFD166" /><stop offset=".45" stopColor="#E8691C" /><stop offset="1" stopColor="#4A0F14" /></radialGradient>
        <linearGradient id="sp-teak" x2="1"><stop stopColor="#7E3B1D" /><stop offset="1" stopColor="#57240F" /></linearGradient>
      </defs>
      <path d="M195 62V34" stroke={C.ink} strokeWidth="3" />
      <g transform="translate(0 40)"><path className="sp-flag" d="M196 -6C216 -14 230 2 252 -4L226 8L250 20C230 24 214 12 196 18Z" fill={C.saffron} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" /></g>
      <Spire x={62} base={300} h={112} w={46} rows={6} /><Spire x={328} base={300} h={112} w={46} rows={6} />
      <Spire x={195} base={300} h={172} w={104} rows={7} />
      <g stroke={C.ink} strokeWidth="2">
        <path d="M22 300H368L376 312H14Z" fill={C.stone} /><path d="M14 312H376V322H14Z" fill={C.shade} />
        <path d="M24 322H366V560H24Z" fill={C.mid} />
        {ring(18).map((i) => <path key={i} d={`M${24 + i * 19} 322h19q-9.500 14 -19 0z`} fill={i % 2 ? C.stone : C.haldi} strokeWidth="1.2" />)}
        {[34, 312].map((x) => (
          <g key={x}>
            <path d={`M${x + 7} 372H${x + 37}V528H${x + 7}Z`} fill={C.stone} />
            <path d={`M${x} 342H${x + 44}V352H${x}ZM${x + 4} 352H${x + 40}L${x + 36} 372H${x + 8}Z`} fill={C.stone} />
            <path d={`M${x + 2} 528H${x + 42}L${x + 46} 548H${x - 2}Z`} fill={C.stone} />
            <path d={`M${x + 7} 384H${x + 37}M${x + 7} 392H${x + 37}M${x + 7} 506H${x + 37}M${x + 7} 514H${x + 37}`} />
            {[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${x + 22} ${407 + j * 26})`}>{ring(8).map((k) => <ellipse key={k} transform={`rotate(${k * 45})`} cy="-6" rx="2.700" ry="5" fill={j % 2 ? C.haldi : C.kumkum} strokeWidth=".8" />)}</g>)}
          </g>
        ))}
        <path d={arch} fill="url(#sp-glow)" transform="translate(195 548) scale(1.11 1.065) translate(-195 -548)" stroke={C.ink} style={{ fill: C.stone }} />
        <path d={arch} fill="url(#sp-glow)" />
      </g>
      <g clipPath="url(#sp-arch)">
        <g className="sp-rays">{ring(16).map((i) => <path key={i} transform={`translate(195 440) rotate(${i * 22.5})`} d="M-9 0L-26 -190H26L9 0Z" fill="#FFE08A" opacity=".16" />)}</g>
        <g transform="translate(195 462) scale(.8)"><Ganesha /></g>
        {[128, 262].map((x) => <Diya key={x} x={x} y={538} s={0.72} />)}
        <g className="sp-doors" stroke={C.ink} strokeWidth="2">
          {[0, 1].map((k) => (
            <g key={k} transform={k ? "translate(390 0) scale(-1 1)" : undefined}>
              <g className="sp-leaf">
                <path d="M110 310H195V550H110Z" fill="url(#sp-teak)" />
                {[372, 428, 484].map((y) => <g key={y}><path d={`M121 ${y}H185V${y + 46}H121Z`} fill="#8D4522" /><g transform={`translate(153 ${y + 23})`}>{ring(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -3C-6 -9 -4 -15 0 -19C4 -15 6 -9 0 -3Z" fill={C.brass} strokeWidth="1" />)}<circle r="4" fill={C.kumkum} strokeWidth="1" /></g></g>)}
                {[365, 423, 479, 538].map((y) => ring(6).map((i) => <circle key={`${y}${i}`} cx={120 + i * 13.4} cy={y} r="2.700" fill={C.brass} strokeWidth=".9" />))}
                <circle cx="186" cy="450" r="6.500" fill="none" stroke={C.ink} strokeWidth="5" /><circle cx="186" cy="450" r="6.500" fill="none" stroke={C.haldi} strokeWidth="2.600" />
              </g>
            </g>
          ))}
        </g>
      </g>
      <g stroke={C.ink} strokeWidth="2"><path d="M8 548H382V562H8Z" fill={C.stone} /><path d="M-4 562H394V576H-4Z" fill={C.mid} /><path d="M-4 576H394V592H-4Z" fill={C.shade} /></g>
      <Diya x={52} y={552} /><Diya x={338} y={552} /><Diya x={92} y={568} s={0.85} /><Diya x={298} y={568} s={0.85} />
      {/* the bell */}
      <g className="sp-bell">
        <path d="M195 316V352" stroke={C.ink} strokeWidth="5" /><path d="M195 316V352" stroke={C.brass} strokeWidth="2.400" strokeDasharray="4 2" />
        <circle cx="195" cy="396" r="6" fill={C.brass} stroke={C.ink} strokeWidth="2" />
        <path d="M187 352Q195 344 203 352C214 360 213 376 222 388Q195 398 168 388C177 376 176 360 187 352Z" fill={C.haldi} stroke={C.ink} strokeWidth="2.400" /><path d="M173 381Q195 389 217 381M181 362Q195 367 209 362" fill="none" stroke={C.ink} strokeWidth="1.600" /><path d="M187 360Q182 370 181 378" stroke="#FFF3B0" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ── The floor of the mandap, seen from above ── */
const petals = (n: number, r: number, h: number, sharp = false) => ring(n).map((i) => {
  const a = (360 / n) * i, d = 180 / n;
  return `M${polar(r, a - d)}${sharp ? `Q${polar(r + h * 0.75, a - d * 0.9)} ${polar(r + h, a)}Q${polar(r + h * 0.75, a + d * 0.9)} ${polar(r, a + d)}` : `C${polar(r + h * 1.3, a - d)} ${polar(r + h * 1.3, a + d)} ${polar(r, a + d)}`}`;
}).join("");
const wave = (n: number, r: number, h: number, flip: number) => `M${ring(n * 12 + 1).map((i) => polar(r + flip * h * Math.sin((i / 12) * Math.PI), (i / (n * 12)) * 360)).join("L")}Z`;
const circle = (r: number) => `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`;
const dots = (n: number, r: number, s = 1.8) => ring(n).map((i) => { const [x, y] = polar(r, (360 / n) * i + 180 / n).split(" "); return <circle key={i} cx={x} cy={y} r={s} />; });

const KOLAM: { d: string[]; dots?: React.ReactNode }[] = [
  { d: [petals(12, 47, 11)], dots: dots(12, 47) },
  { d: [circle(101), wave(16, 109, 5.5, 1), wave(16, 109, 5.5, -1)], dots: dots(16, 109, 1.6) },
  { d: [circle(117), petals(16, 117, 18, true), petals(16, 117, 11, true)] },
  { d: [circle(138)], dots: dots(32, 143, 2.2) },
  { d: [circle(148), wave(24, 156, 5.5, 1), wave(24, 156, 5.5, -1)], dots: dots(24, 156, 1.6) },
  { d: [circle(164), petals(28, 164, 14, true)], dots: dots(28, 174, 1.8) },
  { d: [circle(181), petals(28, 181, 16), petals(56, 181, 5)], dots: dots(28, 186, 1.2) },
];

/** Every phera draws one more ring of the kolam, while the couple circle the fire. */
export function Mandap() {
  return (
    <svg viewBox="-200 -200 400 400" className="sp-floor" aria-hidden>
      {KOLAM.map((k, i) => (
        <g key={i} style={{ "--k": i } as React.CSSProperties} stroke={C.jasmine} fill="none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          {k.d.map((d, j) => <path key={j} d={d} pathLength={1} className="sp-line" />)}
          <g className="sp-dots" fill={i % 2 ? C.haldi : C.jasmine} stroke="none">{k.dots}</g>
        </g>
      ))}
      {/* faint chalk guide of the finished kolam */}
      <g stroke={C.jasmine} fill="none" strokeWidth="1.2" opacity=".13">{KOLAM.flatMap((k) => k.d).map((d, i) => <path key={i} d={d} />)}</g>
      <circle r="78" fill="none" stroke="#6E1D14" strokeWidth="38" opacity=".55" />
      {ring(26).map((i) => (
        <g key={i} className="sp-step" style={{ "--k": i } as React.CSSProperties} transform={`rotate(${(i * 360) / 26})`}>
          <g transform={`translate(${i % 2 ? 7 : -7} -78) rotate(90)`}><g transform={`translate(${i % 2 ? -4 : 4} -72)`} /><path d="M-3.400 5C-5 -1 -4 -6 0 -6C4 -6 4 -1 2.600 5C2 9 -2.600 9 -3.400 5Z" fill={C.jasmine} /><g fill={C.jasmine}><circle cx="-2.900" cy="-8.400" r="1.500" /><circle cx=".4" cy="-9.200" r="1.200" /><circle cx="3.200" cy="-8.200" r="1" /></g></g>
        </g>
      ))}
      {/* fire altar */}
      <g stroke={C.ink} strokeWidth="1.800">
        <rect x="-37" y="-37" width="74" height="74" fill="#C2592B" /><rect x="-29" y="-29" width="58" height="58" fill={C.haldi} /><rect x="-21" y="-21" width="42" height="42" fill="#2A0D0A" />
        {[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a})`}><circle cy="-46" r="5" fill={C.saffron} strokeWidth="1.200" /></g>)}
      </g>
      <path d="M-18 14L18 4M-16 2L17 15M-14 10L14 10" stroke="#8A4A22" strokeWidth="6" strokeLinecap="round" />
      <circle r="66" className="sp-heat" />
      <g className="sp-fire"><g className="sp-flame">
        <path d="M0 -44C6 -30 24 -20 22 2C21 16 10 20 0 20C-10 20 -21 16 -22 2C-23 -10 -12 -14 -12 -26C-6 -24 -2 -32 0 -44Z" fill="#F2501B" />
        <path d="M2 -28C6 -18 16 -12 14 3C13 13 6 17 0 17C-7 17 -14 12 -14 3C-14 -6 -6 -8 -6 -16C-1 -16 1 -22 2 -28Z" fill={C.saffron} />
        <path d="M1 -12C4 -6 9 -2 8 6C7 13 3 15 0 15C-4 15 -8 12 -8 6C-8 0 -2 -4 1 -12Z" fill="#FFF0A0" />
      </g></g>
      {/* the couple from above, tied together by the gathbandhan */}
      <g className="sp-couple" stroke={C.ink} strokeWidth="1.800">
        <path d="M-21 -82Q0 -116 21 -82" fill="none" stroke={C.ink} strokeWidth="9" /><path d="M-21 -82Q-10 -101 0 -99" fill="none" stroke={C.kumkum} strokeWidth="6" /><path d="M0 -99Q10 -101 21 -82" fill="none" stroke={C.jasmine} strokeWidth="6" />
        <circle cy="-99" r="5.400" fill={C.haldi} />
        <g transform="rotate(16) translate(0 -78)"><ellipse rx="10" ry="19" fill={C.jasmine} /><circle r="12" fill={C.saffron} /><path d="M0 0A3 3 0 0 1 5 2A6 6 0 0 1 -6 3A8 8 0 0 1 6 -7" fill="none" strokeWidth="1.500" /><path d="M11 -2L20 -5L17 3Z" fill={C.haldi} strokeWidth="1.300" /></g>
        <g transform="rotate(-16) translate(0 -78)"><ellipse rx="11" ry="18" fill={C.kumkum} /><path d="M10 0C10 9 2 14 -8 13C-18 11 -20 -11 -8 -13C2 -14 10 -9 10 0Z" fill="#D01F33" /><path d="M7 0C7 6 1 10 -7 9.500M7 0C7 -6 1 -10 -7 -9.500" fill="none" stroke={C.haldi} strokeWidth="2.400" strokeDasharray="1 3.200" strokeLinecap="round" /></g>
      </g>
    </svg>
  );
}

/* ── One picture for each function ── */
const kinds: [RegExp, string][] = [
  [/haldi|pithi|ubtan|mangal ?snan/i, "haldi"], [/mehe?ndi|henna/i, "mehendi"], [/sangeet|garba|dance|cocktail|music|dj/i, "sangeet"],
  [/wedding|shaadi|shadi|vivah|phera|kalyanam|muhurt/i, "wedding"], [/reception|dinner|party/i, "reception"], [/engage|sagai|ring|roka/i, "rings"],
];

export function FunctionArt({ name }: { name: string }) {
  const kind = kinds.find(([r]) => r.test(name))?.[1] ?? "kalash";
  return (
    <svg viewBox="-60 -66 120 132" aria-hidden>
      <g stroke={C.ink} strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round">
        {kind === "haldi" && <><path d="M-34 4Q-22 -30 0 -32Q24 -30 34 4Z" fill={C.haldi} /><path d="M-20 -8Q-8 -20 4 -18M6 -6Q14 -10 18 -4" fill="none" stroke="#C98A00" /><path d="M-44 4H44Q40 38 14 42V48H-14V42Q-40 38 -44 4Z" fill={C.brass} /><path d="M-40 16H40" stroke="#8A5A10" /><path d="M14 -20L42 -50" stroke={C.ink} strokeWidth="8" /><path d="M14 -20L42 -50" stroke="#B9773A" strokeWidth="4" />{[[-40, -30], [-24, -46], [34, -18]].map(([x, y]) => <Marigold key={x} x={x} y={y} r={8} />)}</>}
        {kind === "mehendi" && <><path d="M-24 50V6C-34 -2 -46 -8 -44 -14C-41 -20 -30 -14 -23 -8L-24 -36Q-20 -44 -15 -36L-12 -12L-10 -48Q-5 -57 0 -48L1 -12L7 -44Q12 -52 17 -43L13 -8L22 -30Q28 -36 31 -28C28 -8 27 10 20 24V50Z" fill="#E9B083" /><g fill="none" stroke="#7A2410" strokeWidth="2"><circle cx="-1" cy="12" r="10" /><circle cx="-1" cy="12" r="4.500" fill="#7A2410" />{ring(8).map((i) => <path key={i} transform={`translate(-1 12) rotate(${i * 45})`} d="M-3 -10Q0 -18 3 -10" />)}<path d="M-23 36Q-12 30 -2 36T19 36M-23 43Q-12 37 -2 43T19 43" /><path d="M-19 -34V-22M-5 -46V-30M12 -42L9 -26M26 -28L21 -16" strokeDasharray="1 4" strokeWidth="3" /></g></>}
        {kind === "sangeet" && <><path d="M-34 -20Q0 -38 34 -20V26Q0 44 -34 26Z" fill="#B4471F" /><path d="M-30 -20L-15 34L0 -30L15 34L30 -20" fill="none" stroke={C.jasmine} strokeWidth="2.600" /><ellipse cx="-34" cy="3" rx="11" ry="24" fill={C.jasmine} /><ellipse cx="-34" cy="3" rx="5" ry="11" fill={C.ink} /><path d="M34 -20Q45 3 34 26" fill="none" stroke={C.haldi} strokeWidth="6" /><path d="M-24 -56V-40M-24 -56L-8 -60V-44M34 -50V-36" fill="none" strokeWidth="3" /><g fill={C.ink}><ellipse cx="-28" cy="-39" rx="5" ry="3.600" /><ellipse cx="-12" cy="-43" rx="5" ry="3.600" /><ellipse cx="30" cy="-35" rx="5" ry="3.600" /></g></>}
        {kind === "wedding" && <><path d="M-46 -26Q0 -78 46 -26Z" fill={C.kumkum} /><path d="M-20 -46Q-14 -30 -16 -26M20 -46Q14 -30 16 -26M0 -52V-26" stroke={C.haldi} /><circle cy="-56" r="5" fill={C.haldi} /><path d="M-50 -26H50V-17H-50Z" fill={C.haldi} />{[-44, 36].map((x) => <path key={x} d={`M${x} -17h8V50h-8Z`} fill={C.leaf} />)}{ring(9).map((i) => <Marigold key={i} x={-32 + i * 8} y={-10 + Math.sin((i / 8) * Math.PI) * 9} r={4.4} c={i % 2 ? C.haldi : C.saffron} />)}<path d="M-20 34H20L14 50H-14Z" fill="#C2592B" /><path d="M0 4C4 14 14 18 13 28Q12 34 0 34Q-12 34 -13 28C-14 20 -4 16 0 4Z" fill={C.saffron} className="sp-flame" /></>}
        {kind === "reception" && <><path d="M-28 50H28L18 40H6L8 14L4 6V-18H-4V6L-8 14L-6 40H-18Z" fill={C.brass} /><path d="M-40 -28Q0 -16 40 -28Q34 -8 0 -8Q-34 -8 -40 -28Z" fill={C.haldi} /><path d="M-5 -28Q-8 -44 0 -56Q8 -44 5 -28" fill={C.brass} />{[-34, -18, 18, 34].map((x) => <path key={x} className="sp-flame" d={`M${x} -48C${x + 7} -38 ${x + 5} -30 ${x} -27C${x - 5} -30 ${x - 7} -38 ${x} -48Z`} fill={C.saffron} strokeWidth="1.500" />)}</>}
        {kind === "rings" && <>{[-15, 15].map((x, i) => <g key={x}><circle cx={x} cy="14" r="25" fill="none" strokeWidth="11" /><circle cx={x} cy="14" r="25" fill="none" stroke={i ? C.brass : C.haldi} strokeWidth="7" /></g>)}<path d="M-28 -26L-20 -38H-10L-2 -26L-15 -10Z" fill="#F7D6E0" /><path d="M-28 -26H-2M-20 -26L-15 -10L-10 -26" fill="none" strokeWidth="1.400" />{[[30, -34], [44, -20]].map(([x, y]) => <Marigold key={x} x={x} y={y} r={7} />)}</>}
        {kind === "kalash" && <><path d="M-18 -8C-46 0 -42 44 -14 48H14C42 44 46 0 18 -8Z" fill={C.brass} /><path d="M-32 14Q0 26 32 14" fill="none" stroke={C.kumkum} strokeWidth="5" />{[-60, -30, 60, 30].map((d) => <path key={d} transform={`translate(0 -10) rotate(${d})`} d="M0 2C-9 -8 -8 -26 0 -38C8 -26 9 -8 0 2Z" fill={C.leaf} />)}<path d="M-16 -14C-18 -34 -8 -46 0 -58C8 -46 18 -34 16 -14Z" fill="#8A4B22" /><path d="M-22 -14H22V-6H-22Z" fill={C.haldi} /></>}
      </g>
    </svg>
  );
}

/** Evening on the ghats. */
export function Ghat() {
  const lamp = (x: number, y: number) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.900" fill={C.haldi} className="sp-lamp" style={{ animationDelay: `${(x * 7) % 11 / 5}s` }} />;
  const tower = (x: number, h: number, w: number, c: string) => <g key={x}><path d={`M${x - w} 210V${210 - h * 0.4}C${x - w} ${210 - h * 0.7} ${x - w * 0.3} ${210 - h * 0.9} ${x} ${210 - h}C${x + w * 0.3} ${210 - h * 0.9} ${x + w} ${210 - h * 0.7} ${x + w} ${210 - h * 0.4}V210Z`} fill={c} /><path d={`M${x} ${212 - h}v-14l11 4l-11 4`} fill={C.saffron} stroke={c} strokeWidth="1.500" /></g>;
  return (
    <svg viewBox="0 0 390 300" className="sp-ghat" aria-hidden>
      <circle cx="292" cy="58" r="24" fill="#FFF0CF" />
      {tower(96, 120, 24, "#5B2A62")}{tower(250, 104, 20, "#5B2A62")}{tower(340, 128, 26, "#5B2A62")}
      <path d="M0 210V150H34V132H62V160H120V146H150V170H196V140H226V164H290V150H318V166H390V210Z" fill="#43204F" />
      {tower(172, 158, 34, "#331640")}{tower(26, 112, 22, "#331640")}{tower(300, 84, 18, "#331640")}
      {[[12, 170], [46, 150], [74, 176], [104, 172], [136, 160], [172, 176], [172, 150], [212, 158], [246, 180], [268, 176], [304, 162], [330, 180], [362, 178], [380, 182]].map(([x, y]) => lamp(x, y))}
      {ring(6).map((i) => <path key={i} d={`M${-10 + i * 3} ${206 + i * 15}H${400 - i * 3}V${222 + i * 15}H${-10 + i * 3}Z`} fill={i % 2 ? "#4E2342" : "#6A2F4C"} />)}
      {ring(5).map((r) => ring(13).map((i) => lamp(14 + i * 30 + (r % 2) * 13, 208 + r * 15)))}
      <path d="M0 296H390V300H0Z" fill="#2A1245" />
    </svg>
  );
}

/** A leaf bowl with flowers and a flame, set on the river. */
export function LeafLamp() {
  return (
    <svg viewBox="-34 -40 68 84" aria-hidden>
      <path d="M-14 16Q0 40 14 16Z" fill={C.haldi} opacity=".28" />
      <path d="M-30 0Q0 -10 30 0Q22 17 0 17Q-22 17 -30 0Z" fill={C.leaf} stroke="#12301A" strokeWidth="2" />
      <Marigold x={-14} y={0} r={7} /><Marigold x={14} y={0} r={7} c={C.haldi} /><Marigold x={0} y={2} r={7} c="#E8527A" />
      <g className="sp-flame"><circle cy="-16" r="18" fill={C.haldi} opacity=".25" /><path d="M0 -34C8 -22 7 -11 0 -6C-7 -11 -8 -22 0 -34Z" fill={C.saffron} /><path d="M0 -24C4 -17 3 -11 0 -7C-3 -11 -4 -17 0 -24Z" fill="#FFF3B0" /></g>
    </svg>
  );
}
