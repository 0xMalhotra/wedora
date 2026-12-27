/* Truck art, drawn from scratch in flat enamel colours. */

export const C = {
  red: "#C4162F", deep: "#8E0F26", orange: "#F2691B", yellow: "#FFC21A", teal: "#0B8E98", green: "#1F8A45",
  pink: "#F0508A", ivory: "#FFF3D0", ink: "#1D1033", blue: "#1C3FA0",
};

const ring = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Lotus({ x, y, r, a = C.pink, b = C.ivory }: { x: number; y: number; r: number; a?: string; b?: string }) {
  const petal = (s: number, w: number) => `M0 0C${-w} ${-s * 0.35} ${-w * 0.8} ${-s * 0.8} 0 ${-s}C${w * 0.8} ${-s * 0.8} ${w} ${-s * 0.35} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth={r * 0.035} strokeLinejoin="round">
      {[-78, 78, -52, 52].map((d) => <path key={d} d={petal(r, r * 0.3)} transform={`rotate(${d})`} fill={C.green} />)}
      {[-62, 62, -40, 40, -20, 20, 0].map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d={petal(r * 0.95, r * 0.27)} fill={a} />
          <path d={petal(r * 0.6, r * 0.12)} fill={b} stroke="none" />
        </g>
      ))}
      <ellipse rx={r * 0.5} ry={r * 0.1} cy={r * 0.04} fill={C.yellow} />
    </g>
  );
}

/** Concentric painted flower, the mark on every truck in north India. */
export function Chakri({ x, y, r, colors = [C.yellow, C.red, C.ivory, C.teal] }: { x: number; y: number; r: number; colors?: string[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={C.ink} />
      {ring(12).map((i) => <ellipse key={i} transform={`rotate(${i * 30})`} cy={-r * 0.68} rx={r * 0.17} ry={r * 0.27} fill={colors[i % 2]} />)}
      {ring(8).map((i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy={-r * 0.32} rx={r * 0.11} ry={r * 0.2} fill={colors[2]} />)}
      <circle r={r * 0.2} fill={colors[3]} stroke={C.yellow} strokeWidth={r * 0.05} />
    </g>
  );
}

export function Peacock({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* tail, sweeping down behind the body */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = 14 + i * 13;
        return (
          <g key={i} transform={`translate(8 6) rotate(${a})`}>
            <path d="M0 0C9 24 10 52 4 86C-6 54 -8 24 0 0Z" fill={i % 2 ? C.green : "#0F6E4C"} stroke={C.ink} strokeWidth="1.4" />
            <ellipse cx="2.5" cy="70" rx="7.5" ry="11" fill={C.yellow} stroke={C.ink} strokeWidth="1.2" />
            <ellipse cx="2.5" cy="71" rx="4.8" ry="7.5" fill={C.teal} />
            <ellipse cx="2.5" cy="73" rx="2.4" ry="4" fill={C.blue} />
          </g>
        );
      })}
      <path d="M2 -46C14 -44 13 -28 11 -18C24 -10 25 10 12 20C-4 28 -20 16 -17 0C-15 -12 -5 -16 -5 -28C-5 -36 -6 -44 2 -46Z" fill={C.blue} stroke={C.ink} strokeWidth="2" />
      <path d="M-10 -2C-2 -10 12 -8 15 2C10 12 -4 14 -10 -2Z" fill={C.teal} stroke={C.ink} strokeWidth="1.4" />
      <path d="M-6 0C2 -4 8 -3 11 2" fill="none" stroke={C.yellow} strokeWidth="1.8" />
      <path d="M-4 -40L-15 -35L-4 -33Z" fill={C.yellow} stroke={C.ink} strokeWidth="1.2" />
      <circle cx="1" cy="-38" r="3.2" fill={C.ivory} /><circle cx="0.4" cy="-38" r="1.5" fill={C.ink} />
      {[-16, 0, 16].map((d) => (
        <g key={d} transform={`translate(3 -46) rotate(${d})`}><path d="M0 0V-11" stroke={C.ink} strokeWidth="1.6" /><circle cy="-13" r="2.8" fill={C.yellow} stroke={C.ink} strokeWidth="1" /></g>
      ))}
      <path d="M-2 22V34M8 21V34M-8 35H1M3 35H12" stroke={C.orange} strokeWidth="2.6" fill="none" />
    </g>
  );
}

/** The painted crown board above the tailgate. */
export function Crown() {
  return (
    <svg viewBox="0 0 390 132" className="hw-crown" aria-hidden>
      <path d="M0 132V52C40 50 60 28 96 34C124 38 134 8 195 6C256 8 266 38 294 34C330 28 350 50 390 52V132Z" fill={C.yellow} stroke={C.ink} strokeWidth="3" />
      <path d="M10 132V62C46 60 66 38 98 44C130 48 140 18 195 16C250 18 260 48 292 44C324 38 344 60 380 62V132Z" fill={C.teal} stroke={C.ink} strokeWidth="2" />
      {ring(27).map((i) => {
        const t = i / 26, x = 5 + t * 380, d = Math.abs(t - 0.5) * 2;
        const y = 11 + 46 * Math.pow(d, 0.72) + (d > 0.42 && d < 0.62 ? 3 : 0);
        return <circle key={i} cx={x} cy={y + (d > 0.65 ? -6 : 0)} r="3.4" className="hw-bulb" style={{ animationDelay: `${(i % 3) * 0.3}s` }} />;
      })}
      <Chakri x={46} y={100} r={24} />
      <Chakri x={344} y={100} r={24} />
      <Lotus x={195} y={58} r={34} />
    </svg>
  );
}

/** One black parandi tassel with coloured beads. */
export function Tassels({ n = 13 }: { n?: number }) {
  return (
    <svg viewBox={`0 0 ${n * 30} 74`} className="hw-tassels" aria-hidden preserveAspectRatio="none">
      <path d={ring(n).map((i) => `M${i * 30} 0Q${i * 30 + 15} 22 ${i * 30 + 30} 0`).join("")} fill={C.orange} stroke={C.ink} strokeWidth="2" />
      {ring(n + 1).map((i) => (
        <g key={i} className="hw-swing" style={{ transformOrigin: `${i * 30}px 0`, animationDelay: `${-(i % 5) * 0.35}s` }}>
          <path d={`M${i * 30} 0V20`} stroke={C.ink} strokeWidth="2" />
          <circle cx={i * 30} cy="20" r="5" fill={[C.pink, C.yellow, C.ivory][i % 3]} stroke={C.ink} strokeWidth="1.4" />
          <path d={`M${i * 30 - 5} 26H${i * 30 + 5}L${i * 30 + 8} 66L${i * 30} 60L${i * 30 - 8} 66Z`} fill={i % 2 ? C.ink : C.teal} />
        </g>
      ))}
    </svg>
  );
}

/** The painted wedding gate at the end of the road. */
export function Pandal() {
  return (
    <svg viewBox="0 0 390 300" className="hw-pandal" aria-hidden>
      <path d="M0 262H390V300H0Z" fill={C.green} />
      <path d="M150 300L172 236H218L240 300Z" fill={C.red} stroke={C.yellow} strokeWidth="4" />
      {/* side towers */}
      {[0, 1].map((k) => (
        <g key={k} transform={k ? "translate(390 0) scale(-1 1)" : undefined} stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round">
          <rect x="24" y="104" width="62" height="160" fill={C.teal} />
          <path d="M18 104C18 62 44 60 55 34C66 60 92 62 92 104Z" fill={C.orange} />
          <path d="M55 34V18" /><circle cx="55" cy="16" r="5" fill={C.yellow} />
          <path d="M38 264V196Q38 170 55 164Q72 170 72 196V264Z" fill={C.ink} />
          <path d="M18 104H92V114H18Z" fill={C.yellow} />
        </g>
      ))}
      <Chakri x={55} y={138} r={17} /><Chakri x={335} y={138} r={17} />
      {/* the great arch */}
      <path d="M86 264V96Q86 84 98 84H292Q304 84 304 96V264H270V190C270 160 236 158 224 140C212 128 204 128 195 112C186 128 178 128 166 140C154 158 120 160 120 190V264Z" fill={C.yellow} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M112 262V188C112 154 148 152 160 134C172 122 184 118 195 100C206 118 218 122 230 134C242 152 278 154 278 188V262" fill="none" stroke={C.red} strokeWidth="4" />
      <path d="M78 84Q195 30 312 84Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <Lotus x={195} y={80} r={36} />
      {ring(13).map((i) => <circle key={i} cx={92 + i * 17.2} cy={90} r="3.4" className="hw-bulb" style={{ animationDelay: `${(i % 3) * 0.3}s` }} />)}
      {/* marigold strings */}
      {ring(9).map((i) => {
        const x = 127 + i * 17, top = 186 - Math.sin((i / 8) * Math.PI) * 58, n = 3 + Math.round(Math.abs(i - 4) * 0.9);
        return <g key={i} className="hw-swing" style={{ transformOrigin: `${x}px ${top}px`, animationDelay: `${-i * 0.4}s` }}>{ring(n).map((j) => <circle key={j} cx={x} cy={top + 5 + j * 9} r="5" fill={j % 2 ? C.yellow : C.orange} stroke={C.ink} strokeWidth="1" />)}</g>;
      })}
      <Peacock x={128} y={244} s={0.6} /><Peacock x={262} y={244} s={0.6} flip />
    </svg>
  );
}

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#17131d" /><circle r={r * 0.68} fill={C.red} stroke={C.yellow} strokeWidth="2.4" />
      <g className="hw-wheel">
        {ring(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 0L${-r * 0.13} ${-r * 0.56}H${r * 0.13}Z`} fill={i % 2 ? C.ivory : C.yellow} />)}
        <circle r={r * 0.2} fill={C.teal} stroke={C.ink} strokeWidth="1.5" />
      </g>
    </g>
  );
}

/** Side view, driving right. */
export function Truck({ initials }: { initials: string }) {
  return (
    <svg viewBox="0 0 380 226" className="hw-truck" aria-hidden>
      <ellipse cx="190" cy="214" rx="180" ry="7" fill="#0005" />
      {/* cargo body */}
      <path d="M12 58H246V176H12Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <path d="M4 58Q8 40 22 44Q34 26 50 42Q66 26 82 42Q98 26 114 42Q130 26 146 42Q162 26 178 42Q194 26 210 42Q226 26 238 44Q250 40 254 58Z" fill={C.yellow} stroke={C.ink} strokeWidth="2.6" />
      {ring(8).map((i) => <circle key={i} cx={24 + i * 30} cy="50" r="3.4" fill={i % 2 ? C.red : C.teal} />)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * 75} y="68" width="68" height="74" rx="5" fill={[C.teal, C.ivory, C.teal][i]} stroke={C.yellow} strokeWidth="3" />
          <rect x={20 + i * 75} y="68" width="68" height="74" rx="5" fill="none" stroke={C.ink} strokeWidth="1" />
        </g>
      ))}
      <Peacock x={50} y={98} s={0.52} /><Peacock x={208} y={98} s={0.52} flip />
      <Lotus x={129} y={136} r={22} />
      <text x="129" y="104" textAnchor="middle" fontFamily="'Rozha One',serif" fontSize="25" fill={C.red}>{initials}</text>
      {ring(15).map((i) => <path key={i} d={`M${16 + i * 15.2} 148h7.6l7.6 10h-7.6z M${16 + i * 15.2} 168h7.6l7.6 -10h-7.6z`} fill={i % 2 ? C.yellow : C.ivory} />)}
      {/* cabin */}
      <path d="M250 176V74Q250 64 260 64H312Q322 64 326 74L340 116L366 122Q372 124 372 132V176Z" fill={C.orange} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M244 66Q250 34 288 30Q330 32 342 66Q292 54 244 66Z" fill={C.green} stroke={C.ink} strokeWidth="2.6" />
      <Chakri x={290} y={48} r={11} />
      {ring(6).map((i) => <circle key={i} cx={256 + i * 15} cy={62 - Math.sin((i / 5) * Math.PI) * 3} r="2.6" className="hw-bulb" />)}
      <path d="M290 78H308Q314 78 316 84L326 114H290Z" fill="#BFE9F2" stroke={C.ink} strokeWidth="2.2" />
      <path d="M260 78H284V114H260Z" fill="#BFE9F2" stroke={C.ink} strokeWidth="2.2" />
      <path d="M288 78q-8 14 0 36" fill="none" stroke={C.pink} strokeWidth="4" strokeDasharray="1 5" strokeLinecap="round" />
      <path d="M256 124H338M256 132H368" stroke={C.yellow} strokeWidth="3" />
      <Lotus x={286} y={164} r={18} a={C.yellow} b={C.red} />
      <circle cx="364" cy="146" r="7" fill="#FFF6C9" stroke={C.ink} strokeWidth="2" />
      <path className="hw-beam" d="M370 142L470 128V190L370 152Z" fill="#FFF1A8" />
      <path d="M340 120V96M340 96h8v16h-8" stroke={C.ink} strokeWidth="2.4" fill={C.ivory} />
      <rect x="6" y="176" width="370" height="11" rx="3" fill={C.ink} />
      {ring(5).map((i) => <path key={i} className="hw-swing" style={{ transformOrigin: `${108 + i * 26}px 187px`, animationDelay: `${-i * 0.3}s` }} d={`M${108 + i * 26} 187v7l-4 12h8l-4 -12`} fill={C.red} stroke={C.ink} strokeWidth="1.6" />)}
      <Wheel x={58} y={188} r={25} /><Wheel x={318} y={188} r={25} />
    </svg>
  );
}

/** Repeating roadside layers. Each is one tile wide and drawn to join up with itself. */
export const layer = {
  hills: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 140' preserveAspectRatio='none'><path d='M0 90Q70 20 150 70T300 60T450 40T600 90V140H0Z' fill='#6D7FB3'/><path d='M0 110Q90 60 190 96T400 84T600 110V140H0Z' fill='#4E8A78'/></svg>`,
  fields: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150'><path d='M0 78Q160 62 320 78T640 78V150H0Z' fill='#E9B411'/><path d='M0 98Q160 84 320 98T640 98V150H0Z' fill='#C99A0C'/><g fill='#FFE05A'>${ring(46).map((i) => `<circle cx='${(i * 53) % 640}' cy='${84 + ((i * 29) % 52)}' r='${2 + (i % 3)}'/>`).join("")}</g><g fill='#1F6B3B'><path d='M84 84v-26h7v26z' fill='#5A3B22'/><circle cx='88' cy='44' r='24'/><circle cx='70' cy='54' r='16'/><circle cx='106' cy='54' r='17'/><path d='M452 82v-20h6v20z' fill='#5A3B22'/><circle cx='455' cy='48' r='19'/><circle cx='441' cy='56' r='13'/><circle cx='469' cy='56' r='13'/></g><g><path d='M236 84V46H316V84Z' fill='#F7E4C0'/><path d='M228 46L276 22L324 46Z' fill='#B8442B'/><path d='M268 84V62a9 9 0 0 1 18 0V84Z' fill='#5B2A45'/><path d='M246 58h12v12h-12zM296 58h12v12h-12z' fill='#0B8E98'/></g><g><path d='M548 82V36h40V82Z' fill='#F3C9A5'/><path d='M548 36q20 -30 40 0z' fill='#E7A06F'/><path d='M568 20v-12' stroke='#8E0F26' stroke-width='2'/><path d='M560 82V60a8 8 0 0 1 16 0V82Z' fill='#7A2B3A'/></g></svg>`,
};
export const tile = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
