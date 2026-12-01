import type { Register, SessionUsage, ThemeSetArgs } from 'claude-code'

import type { UsageSnapshot } from '../types'

import { makeColors } from './make-colors.js'

// A pine forest at night: the "Christmas Vector UI" design, dark only.
const { theme, problems } = makeColors({
  label: 'Giáng sinh',
  only: 'dark',
  roles: { accent: '#10b981', danger: '#ef4444', success: '#34d399', warning: '#fbbf24', pro: '#ec4899' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#03140e',
        'surface-1': '#061c14',
        'surface-2': '#09251b',
        'surface-3': '#0e3124',
        'text-primary': '#f1f5f9',
        'text-secondary': '#cbd5e1',
        'text-muted': '#94a3b8',
      },
    },
  },
})

// A small seeded random, so the snow lies the same way each time.
let seed = 1225
const rand = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

const W = 1600
const H = 900

const flakes = Array.from({ length: 80 }, () => {
  const x = Math.round(rand() * W)
  const y = Math.round(rand() * H)
  const r = (1 + rand() * 2.6).toFixed(1)
  const dur = (18 + rand() * 22).toFixed(1)
  const delay = (-rand() * 40).toFixed(1)
  const sway = (6 + rand() * 6).toFixed(1)
  const alpha = (0.5 + rand() * 0.45).toFixed(2)
  return `<g class="sway" style="animation-duration:${sway}s;animation-delay:${delay}s"><circle class="flake" cx="${x}" cy="${y}" r="${r}" opacity="${alpha}" style="animation-duration:${dur}s;animation-delay:${delay}s"/></g>`
}).join('')

// Moon and sleigh sit in the space between the app's sidebar and the chat column.
const MX = 440
const MY = 330
const MR = 105

// One leaping reindeer in silhouette, facing right.
const deer = (x: number, y: number, phase: number) => `
<g class="gallop" style="animation-delay:${phase}s">
  <ellipse cx="${x}" cy="${y}" rx="20" ry="7" transform="rotate(-12 ${x} ${y})"/>
  <path d="M${x + 12} ${y - 6} L${x + 22} ${y - 20} L${x + 28} ${y - 17} L${x + 19} ${y - 3} Z"/>
  <ellipse cx="${x + 30}" cy="${y - 21}" rx="8" ry="4" transform="rotate(-10 ${x + 30} ${y - 21})"/>
  <path d="M${x + 24} ${y - 24} l-4 -10 m2 4 l-6 -1 M${x + 28} ${y - 24} l1 -11 m0 5 l5 -3" fill="none" stroke-width="2" stroke-linecap="round"/>
  <path d="M${x + 12} ${y + 2} L${x + 30} ${y + 1} M${x + 9} ${y + 4} L${x + 25} ${y + 11} M${x - 13} ${y + 3} L${x - 31} ${y + 9} M${x - 11} ${y + 4} L${x - 27} ${y + 14}" fill="none" stroke-width="3" stroke-linecap="round"/>
  <path d="M${x - 19} ${y - 3} l-6 -4 l1 6 Z"/>
</g>`

// Santa's sleigh and four reindeer as one dark silhouette across the moon.
const SLEIGH = `
<g transform="translate(${MX - 130} ${MY + 32}) scale(0.72)">
  <g class="float" fill="#050914" stroke="#050914">
    <path d="M58 -40 Q 110 -36 150 -38 Q 190 -50 220 -52 Q 260 -64 290 -66 Q 330 -78 360 -80" fill="none" stroke-width="1.6"/>
    ${deer(150, -30, 0)}
    ${deer(220, -44, -0.35)}
    ${deer(290, -58, -0.7)}
    ${deer(360, -72, -1.05)}
    <circle cx="20" cy="-40" r="15"/>
    <path d="M34 -22 Q 32 -52 48 -54 Q 64 -52 62 -22 Z"/>
    <circle cx="49" cy="-60" r="8"/>
    <path d="M41 -64 Q 48 -82 64 -74 L 68 -66 Z"/>
    <circle cx="69" cy="-66" r="3.5"/>
    <path d="M0 -10 Q -6 -32 10 -36 L 22 -36 L 26 -20 L 70 -20 Q 84 -20 88 -38 L 97 -38 Q 98 -2 72 0 L 10 0 Q 0 0 0 -10 Z"/>
    <path d="M10 0 L 8 10 M64 0 L 66 10" fill="none" stroke-width="3.5"/>
    <path d="M-8 10 L 86 10 Q 104 10 108 -4" fill="none" stroke-width="4" stroke-linecap="round"/>
  </g>
</g>`

const MOON = `
<circle class="moon-glow" cx="${MX}" cy="${MY}" r="${MR * 2}" fill="url(#moonHalo)"/>
<circle cx="${MX}" cy="${MY}" r="${MR}" fill="url(#moonFace)"/>
<circle cx="${MX - 32}" cy="${MY - 28}" r="18" fill="#c9d3e6" opacity="0.35"/>
<circle cx="${MX + 30}" cy="${MY + 12}" r="24" fill="#c9d3e6" opacity="0.28"/>
<circle cx="${MX - 10}" cy="${MY + 42}" r="12" fill="#c9d3e6" opacity="0.3"/>
<circle cx="${MX + 44}" cy="${MY - 40}" r="9" fill="#c9d3e6" opacity="0.3"/>`

const CABIN = `
<g transform="translate(1050 610) scale(0.9)">
  <circle class="smoke" cx="95" cy="-35" fill="#e2e8f0" opacity="0.35" r="9"/>
  <circle class="smoke late" cx="104" cy="-60" fill="#e2e8f0" opacity="0.25" r="14"/>
  <circle class="smoke later" cx="116" cy="-90" fill="#e2e8f0" opacity="0.15" r="18"/>
  <rect fill="#991b1b" height="35" width="14" x="90" y="-15"/>
  <rect fill="#f8fafc" height="6" rx="2" width="18" x="88" y="-20"/>
  <rect fill="#9a3412" height="75" rx="3" width="100" x="20" y="30"/>
  <rect fill="#431407" height="50" rx="3" width="24" x="54" y="55"/>
  <circle cx="73" cy="78" fill="#f59e0b" r="2.5"/>
  <rect class="window" fill="#fef08a" height="20" rx="2" width="20" x="28" y="45"/>
  <path d="M38 45 L38 65 M28 55 L48 55" stroke="#78350f" stroke-width="1.5"/>
  <rect class="window" fill="#fef08a" height="20" rx="2" width="20" x="88" y="45"/>
  <path d="M98 45 L98 65 M88 55 L108 55" stroke="#78350f" stroke-width="1.5"/>
  <path d="M8 32 L70 -18 L132 32 Z" fill="#b91c1c"/>
  <path d="M3 33 Q18 18 70 -20 Q122 18 137 33 Q125 40 115 32 Q105 42 88 32 Q72 43 55 32 Q38 42 22 33 Q12 40 3 33 Z" fill="#f8fafc"/>
</g>`

const SNOWMAN = `
<g transform="translate(1210 670) scale(0.85)">
  <circle cx="40" cy="72" fill="#f8fafc" r="30"/>
  <circle cx="40" cy="30" fill="#f8fafc" r="22"/>
  <circle cx="40" cy="-4" fill="#f8fafc" r="15"/>
  <circle cx="35" cy="-7" fill="#1e293b" r="2"/>
  <circle cx="45" cy="-7" fill="#1e293b" r="2"/>
  <path d="M36 2 Q40 6 44 2" fill="none" stroke="#1e293b" stroke-linecap="round" stroke-width="1.5"/>
  <polygon fill="#ea580c" points="40,-3 54,0 40,3"/>
  <path d="M26 12 Q40 18 54 12 L51 18 Q40 23 29 18 Z" fill="#dc2626"/>
  <path d="M44 16 L46 36 L38 36 L38 17 Z" fill="#dc2626"/>
  <rect fill="#0f172a" height="4" rx="1.5" width="30" x="25" y="-16"/>
  <rect fill="#1e293b" height="16" rx="1" width="20" x="30" y="-31"/>
  <rect fill="#dc2626" height="3.5" width="20" x="30" y="-19"/>
  <circle cx="40" cy="25" fill="#1e293b" r="2.5"/>
  <circle cx="40" cy="36" fill="#1e293b" r="2.5"/>
  <path d="M20 28 L3 19 M8 22 L6 14" stroke="#78350f" stroke-linecap="round" stroke-width="2.5"/>
  <path d="M60 28 L78 18 M72 21 L78 28" stroke="#78350f" stroke-linecap="round" stroke-width="2.5"/>
</g>`

// The big tree, in its own frame: trunk centred on x 90, foliage from y 55 to 345.
const TX = 90
const TTOP = 55
const TBASE = 345
const halfAt = (y: number) => 6 + ((y - TTOP) / (TBASE - TTOP)) * 112
const n1 = (v: number) => v.toFixed(1)

// One tier of branches: soft slopes and a hem of drooping branch tips.
const tierPath = (top: number, bot: number, w: number, tips: number) => {
  let d = `M${TX} ${n1(top)} Q${n1(TX - w * 0.45)} ${n1(top + (bot - top) * 0.45)} ${n1(TX - w)} ${n1(bot)}`
  for (let k = 0; k < tips; k++) {
    const x0 = TX - w + (2 * w * k) / tips
    const x1 = TX - w + (2 * w * (k + 1)) / tips
    const droop = 4 * Math.sin((Math.PI * (k + 0.5)) / tips)
    d += ` Q${n1((x0 + x1) / 2)} ${n1(bot - 15 + droop)} ${n1(x1)} ${n1(bot + droop * (k === tips - 1 ? 0 : 1))}`
  }
  d += ` Q${n1(TX + w * 0.45)} ${n1(top + (bot - top) * 0.45)} ${TX} ${n1(top)} Z`
  return d
}

// Snow resting on the left part of a tier's hem.
const tierSnow = (bot: number, w: number, tips: number) => {
  const upto = Math.ceil(tips * 0.6)
  let d = `M${n1(TX - w + 2)} ${n1(bot - 3)}`
  for (let k = 0; k < upto; k++) {
    const x0 = TX - w + (2 * w * k) / tips
    const x1 = TX - w + (2 * w * (k + 1)) / tips
    d += ` Q${n1((x0 + x1) / 2)} ${n1(bot - 17)} ${n1(x1)} ${n1(bot - 4)}`
  }
  return d
}

const treeTiers = () => {
  let out = ''
  const tiers = 7
  for (let i = tiers - 1; i >= 0; i--) {
    const top = TTOP + i * 38
    const bot = Math.min(TBASE, top + 70 + i * 4)
    const w = halfAt(bot)
    const tips = 4 + i
    // a soft shadow cast on the tier below, then the tier, its lit side, its snow
    out += `<path d="${tierPath(top + 6, bot + 9, w, tips)}" fill="#011a10" opacity="0.45"/>`
    out += `<path d="${tierPath(top, bot, w, tips)}" fill="url(#treeShade)"/>`
    out += `<path d="M${TX} ${n1(top)} Q${n1(TX - w * 0.45)} ${n1(top + (bot - top) * 0.45)} ${n1(TX - w)} ${n1(bot)} Q${n1(TX - w * 0.4)} ${n1(bot - 20)} ${n1(TX - 4)} ${n1(bot - 10)} Z" fill="#34d399" opacity="0.12"/>`
    out += `<path d="${tierSnow(bot, w, tips)}" fill="none" stroke="#f1f8f5" stroke-width="5" stroke-linecap="round" opacity="0.92"/>`
    out += `<path d="M${TX - 2} ${n1(top + 4)} Q${n1(TX - w * 0.35)} ${n1(top + (bot - top) * 0.35)} ${n1(TX - w * 0.62)} ${n1(top + (bot - top) * 0.62)}" fill="none" stroke="#e6f4ee" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`
  }
  return out
}

// Strings of warm bead lights swagged across the tree, chasing slowly.
const garlands = () =>
  [
    [110, 128, 8],
    [175, 200, 14],
    [245, 268, 10],
    [305, 330, 16],
  ]
    .map(([y0 = 0, y1 = 0, sag = 0], i) => {
      const l = TX - halfAt(y0) * 0.92
      const r = TX + halfAt(y1) * 0.92
      const d = `M${n1(l)} ${y0} Q${TX} ${y1 + sag} ${n1(r)} ${y1}`
      return `<path d="${d}" fill="none" stroke="#7c5a12" stroke-width="1.2" opacity="0.7"/><path class="chase" d="${d}" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 10" style="animation-delay:${-i * 0.8}s"/>`
    })
    .join('')

// Little lights scattered over the branches, each with its own glow.
const LIGHT_COLORS = ['#fff7d6', '#fde68a', '#fde68a', '#fca5a5', '#93c5fd']
const treeLights = () =>
  Array.from({ length: 46 }, () => {
    const y = TTOP + 18 + rand() * (TBASE - TTOP - 30)
    const half = halfAt(y) * 0.8
    const x = TX + (rand() * 2 - 1) * half
    const color = LIGHT_COLORS[Math.floor(rand() * LIGHT_COLORS.length)] ?? '#fde68a'
    const r = 1.6 + rand() * 1.4
    const delay = n1(-rand() * 4)
    const dur = n1(2.6 + rand() * 2.4)
    return `<g class="tw" style="animation-delay:${delay}s;animation-duration:${dur}s"><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 3.2)}" fill="${color}" opacity="0.22"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${color}"/></g>`
  }).join('')

// Glass baubles with a highlight and a tiny cap.
const BAUBLES: [number, number, string][] = [
  [72, 120, '#ef4444'], [112, 150, '#fbbf24'], [58, 205, '#3b82f6'], [128, 222, '#ef4444'],
  [90, 190, '#e5e7eb'], [40, 262, '#fbbf24'], [100, 250, '#ec4899'], [148, 280, '#3b82f6'],
  [20, 318, '#ef4444'], [70, 300, '#e5e7eb'], [120, 322, '#fbbf24'], [170, 330, '#ec4899'],
]
const baubles = () =>
  BAUBLES.map(([x, y, c], i) => {
    const r = i % 3 === 0 ? 8 : 6.5
    return `<g><rect x="${x - 2}" y="${y - r - 3}" width="4" height="3" fill="#d4af37"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${n1(x - r * 0.35)}" cy="${n1(y - r * 0.35)}" r="${n1(r * 0.3)}" fill="#ffffff" opacity="0.75"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000000" stroke-opacity="0.2" stroke-width="1"/></g>`
  }).join('')

// A five-point star centred on (TX, 36).
const starPoints = (outer: number, inner: number) =>
  Array.from({ length: 10 }, (_, k) => {
    const a = -Math.PI / 2 + (k * Math.PI) / 5
    const rr = k % 2 === 0 ? outer : inner
    return `${n1(TX + Math.cos(a) * rr)},${n1(36 + Math.sin(a) * rr)}`
  }).join(' ')

const TREE = `
<g transform="translate(1357 382) scale(1.4)">
  <ellipse cx="${TX}" cy="210" rx="150" ry="200" fill="url(#treeGlow)"/>
  <!-- snow mound and trunk -->
  <ellipse cx="${TX}" cy="388" rx="140" ry="16" fill="#e8f1ee" opacity="0.9"/>
  <rect x="77" y="335" width="26" height="50" rx="3" fill="#5b2e0e"/>
  <rect x="77" y="335" width="9" height="50" rx="3" fill="#7c3f14"/>
  ${treeTiers()}
  ${garlands()}
  ${baubles()}
  ${treeLights()}
  <!-- the star, with slowly turning rays -->
  <g transform="translate(${TX} 36)"><g class="rays">
    <path d="M0 -44 L0 44 M-44 0 L44 0 M-30 -30 L30 30 M-30 30 L30 -30" stroke="#fde68a" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
  </g></g>
  <circle cx="${TX}" cy="36" r="30" fill="url(#starGlow)"/>
  <polygon class="star" points="${starPoints(22, 9)}" fill="#eab308"/>
  <polygon points="${starPoints(14, 6)}" fill="#fef08a"/>
  <!-- presents under the tree -->
  <rect x="18" y="356" width="40" height="32" rx="3" fill="#b91c1c"/>
  <rect x="35" y="356" width="6" height="32" fill="#fbbf24"/>
  <rect x="18" y="368" width="40" height="6" fill="#fbbf24"/>
  <path d="M38 356 q-12 -12 -14 -2 q6 4 14 2 q8 2 14 -2 q-2 -10 -14 2" fill="#fde68a"/>
  <rect x="118" y="362" width="46" height="27" rx="3" fill="#1d4ed8"/>
  <rect x="138" y="362" width="6" height="27" fill="#e5e7eb"/>
  <rect x="118" y="372" width="46" height="5" fill="#e5e7eb"/>
  <path d="M141 362 q-10 -10 -12 -1 q5 3 12 1 q7 2 12 -1 q-2 -9 -12 1" fill="#ffffff"/>
  <rect x="62" y="370" width="30" height="20" rx="2" fill="#15803d"/>
  <rect x="74" y="370" width="5" height="20" fill="#fca5a5"/>
</g>`

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<style>
  .flake { fill: #ffffff; animation-name: fall; animation-timing-function: linear; animation-iteration-count: infinite }
  .sway { animation-name: sway; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate }
  .float { animation: float 6s ease-in-out infinite }
  .gallop { animation: gallop 1.4s ease-in-out infinite alternate }
  .moon-glow { animation: breathe 5s ease-in-out infinite }
  .nose, .bauble, .window { animation: twinkle 5s ease-in-out infinite }
  .star { animation: twinkle 7s ease-in-out infinite }
  .smoke { animation: rise 6s ease-in-out infinite alternate }
  .late { animation-delay: -1.6s }
  .later { animation-delay: -3.2s }
  @keyframes fall { from { transform: translateY(-900px) } to { transform: translateY(900px) } }
  @keyframes sway { from { transform: translateX(-14px) } to { transform: translateX(14px) } }
  @keyframes float { 0%, 100% { transform: translateY(0px) } 50% { transform: translateY(-9px) } }
  @keyframes gallop { from { transform: translateY(-2px) } to { transform: translateY(2px) } }
  @keyframes breathe { 0%, 100% { opacity: 0.9 } 50% { opacity: 1 } }
  @keyframes twinkle { 0%, 100% { opacity: 1 } 50% { opacity: 0.7 } }
  @keyframes rise { from { transform: translateY(0px) } to { transform: translateY(-8px) } }
  .tw { animation: glint 3.2s ease-in-out infinite }
  .chase { animation: chase 2.4s linear infinite }
  .rays { transform-box: fill-box; transform-origin: center; animation: spin 40s linear infinite }
  @keyframes glint { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }
  @keyframes chase { to { stroke-dashoffset: -20 } }
  @keyframes spin { to { transform: rotate(360deg) } }
</style>
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#03150e"/>
    <stop offset="0.5" stop-color="#052016"/>
    <stop offset="1" stop-color="#010e08"/>
  </linearGradient>
  <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#fffbeb" stop-opacity="1"/>
    <stop offset="70%" stop-color="#fef08a" stop-opacity="0.9"/>
    <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
    <stop offset="0.45" stop-color="#e8f0ff" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="moonFace" cx="45%" cy="42%" r="60%">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="0.7" stop-color="#f1f5ff"/>
    <stop offset="1" stop-color="#d6e0f5"/>
  </radialGradient>
  <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0b3829"/>
    <stop offset="1" stop-color="#041a12"/>
  </linearGradient>
  <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0e4331" stop-opacity="0.7"/>
    <stop offset="1" stop-color="#061c14" stop-opacity="0.8"/>
  </linearGradient>
  <linearGradient id="treeShade" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#11885a"/>
    <stop offset="0.5" stop-color="#076b45"/>
    <stop offset="1" stop-color="#033b27"/>
  </linearGradient>
  <radialGradient id="treeGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#fbbf24" stop-opacity="0.22"/>
    <stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#fef3c7" stop-opacity="0.9"/>
    <stop offset="1" stop-color="#fde68a" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<!-- rolling snow dunes -->
<path d="M-100 900 Q 200 680 700 730 T 1700 710 L 1700 900 Z" fill="url(#hillBack)"/>
<path d="M-50 900 Q 350 690 900 740 Q 1300 770 1700 720 L 1700 900 Z" fill="url(#hillFront)"/>
<path d="M0 830 Q 400 750 950 780 Q 1350 800 1650 770 L 1650 900 L 0 900 Z" fill="#03160e"/>
<!-- moon with Santa across it -->
${MOON}
${SLEIGH}
<!-- village: cabin, snowman, big tree -->
${CABIN}
${SNOWMAN}
${TREE}
<!-- snow in front of everything -->
<g>${flakes}</g>
</svg>`

// The bow on the person's bubble, drawn around its knot at (0, 0), then turned
// 35 degrees, scaled and pinned near the bubble's top right corner.
const tilt = (d: string, deg = 35, s = 1, tx = 95, ty = 23.5) => {
  const r = (deg * Math.PI) / 180
  return d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, a: string, b: string) => {
    const x = Number(a) * s
    const y = Number(b) * s
    // keep every point inside the 120 by 120 drawing
    const clamp = (v: number) => Math.min(120, Math.max(0, v)).toFixed(1)
    return `${clamp(tx + x * Math.cos(r) - y * Math.sin(r))} ${clamp(ty + x * Math.sin(r) + y * Math.cos(r))}`
  })
}

const BOW = [
  // tails, behind the loops: flared ribbon with a V cut, and a glimpse of the reverse side
  { d: tilt('M-2 3 C -4 8 -7 14 -12 21 L -7 19.5 L -4.5 24 C -2 17 0 10 1.5 4 Z'), color: '#b51c1c' },
  { d: tilt('M-2 3 C -3.5 7 -5 10 -7 13.5 L -5.5 13 C -3.5 9.5 -2 6.5 -0.5 3.5 Z'), color: '#7f1212' },
  { d: tilt('M2 3 C 5 9 9 14 15 19 L 10 19.5 L 9 24 C 5 17 2 10 -0.5 4 Z'), color: '#a01818' },
  // loops: teardrops that swell outward and pinch in at the knot
  { d: tilt('M-3 -3 C -9 -12 -20 -15 -24 -8 C -27 -2 -20 6 -12 5 C -8 4.5 -5 3.5 -3 3 Z'), color: '#d42020' },
  { d: tilt('M3 -3 C 9 -13 19 -15 23 -9 C 26 -3 20 5 12 4.5 C 8 4 5 3 3 3 Z'), color: '#c21b1b' },
  // the hollow inside each loop
  { d: tilt('M-5 -1 C -9 -6 -16 -8 -19 -6 C -20 -4 -16 -1 -9 0 Z'), color: '#7f1212' },
  { d: tilt('M5 -1 C 9 -6 15 -8 18 -6.5 C 19 -4.5 15 -1.5 9 -0.5 Z'), color: '#701010' },
  // creases where each loop is gathered into the knot
  { d: tilt('M-3 3 C -6 3.5 -10 4.5 -13 4.8 C -9 2.5 -6 1 -3 0 Z'), color: '#9b1515' },
  { d: tilt('M3 3 C 6 3.5 9 4.2 12 4.4 C 8.5 2.4 6 1 3 0 Z'), color: '#8c1414' },
  // light along the top of each loop
  { d: tilt('M-6 -7 C -11 -11.5 -18 -12.5 -21 -9.5 C -17 -10.5 -12 -10 -6 -7 Z'), color: '#ef5350' },
  { d: tilt('M6 -7.5 C 11 -11.5 17 -12.5 20 -10 C 16.5 -10.8 11.5 -10.3 6 -7.5 Z'), color: '#e04848' },
  // the knot: a gathered band with a fold down it and a catch of light
  { d: tilt('M-4 -4.5 C -1.5 -6 1.5 -6 4 -4.5 C 5 -1.5 5 1.5 4 4.5 C 1.5 6 -1.5 6 -4 4.5 C -5 1.5 -5 -1.5 -4 -4.5 Z'), color: '#b81c1c' },
  { d: tilt('M-1.5 -5 C -0.5 -2 -0.5 2 -1.5 5 L -0.5 5.4 C 0.5 2 0.5 -2 -0.5 -5.4 Z'), color: '#8a1414' },
  { d: tilt('M-3 -3.5 C -2 -4.5 0 -4.7 1.5 -4.3 C 0 -3.6 -1.5 -3.2 -3 -2.2 Z'), color: '#e66060' },
] as const

const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'snowfall', glass: { blur: 4, tint: '#03140e', opacity: 0.3 } },
  style: {
    Heading: { color: '#ffffff', fontWeight: 'semibold' },
    // A plain pine-green bubble with a soft gold rim, and a full satin bow
    // pinned on its top right corner, no ribbon across the words.
    UserMessage: {
      backgroundColor: '#15472f',
      color: '#fdf8ec',
      paddingLeft: 16,
      paddingRight: 50,
      paddingTop: 14,
      paddingBottom: 12,
      shadow: { y: 4, blur: 16, color: '#00000055' },
      fill: {
        vector: {
          viewBox: 120,
          slice: [48, 48, 26, 26],
          paths: [
            // soft gold rim, then the green paper inside it (the box starts 12 down, so the bow can rise above it)
            { d: 'M20 12 H100 A20 20 0 0 1 120 32 V100 A20 20 0 0 1 100 120 H20 A20 20 0 0 1 0 100 V32 A20 20 0 0 1 20 12 Z', color: '#9c8443' },
            { d: 'M20 13.2 H100 A18.8 18.8 0 0 1 118.8 32 V100 A18.8 18.8 0 0 1 100 118.8 H20 A18.8 18.8 0 0 1 1.2 100 V32 A18.8 18.8 0 0 1 20 13.2 Z', color: '#15472f' },
            // the bow, tilted across the corner: crisp flat shapes only, no thin lines
            ...BOW,
          ],
        },
      },
    },
    AssistantMessage: {
      backgroundColor: '#061c14',
      color: '#f1f5f9',
      radius: 16,
      padding: 20,
      borderColor: '#065f46',
      borderWidth: 1,
      shadow: { y: 8, blur: 24, color: '#00000088' },
    },
    ToolUse: { backgroundColor: '#09251b', color: '#cbd5e1', radius: 10, paddingX: 8, borderColor: '#064e3b', borderWidth: 1 },
  },
  sound: {
    ambience: {
      layers: [
        { wave: 'bell', notes: ['G5', 'B5', 'D6', 'E6', 'G6'], scatter: 0.12, gain: 0.12, release: 2.5, attack: 0.005 },
        { wave: 'pink', drone: true, gain: 0.04, filter: { type: 'lowpass', hz: 600 } },
      ],
      reverb: 0.5,
    },
    cues: {
      done: { layers: [{ wave: 'bell', notes: ['E6', 'E6', 'E6'], step: 0.16, gain: 0.3, release: 0.8 }], reverb: 0.3 },
      send: { layers: [{ wave: 'bell', notes: ['G6'], gain: 0.18, release: 0.5 }] },
    },
  },
}

const { style: _style, sound: _sound, ...PLAIN } = LOOK

// The same look with a plain bubble, in case the app refuses the bow.
const NO_BOW: ThemeSetArgs = {
  ...LOOK,
  style: {
    ...LOOK.style,
    UserMessage: {
      backgroundColor: '#15472f',
      fill: { gradient: { stops: ['#1c5c3e', '#0f3a27'], angle: 135 } },
      color: '#fdf8ec',
      radius: 18,
      paddingX: 16,
      paddingY: 12,
      borderColor: '#a8893a',
      borderWidth: 1,
      shadow: { y: 4, blur: 14, color: '#00000066' },
    },
  },
}

// Usage band above the prompt.

const snapshot = (u: Pick<SessionUsage, 'context' | 'rateLimits' | 'cost'>): UsageSnapshot => ({
  contextPercent: u.context.percent,
  contextTokens: u.context.tokens,
  contextWindow: u.context.window,
  limits: u.rateLimits.map(l => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt })),
  costUsd: u.cost?.usd,
})

// Each metric keeps its own color, as in the design: icon, label, meter.
type Metric = { icon: string; name: string; bar: string; text: string }
const CTX: Metric = { icon: '❄️', name: 'ctx', bar: '#38bdf8', text: '#7dd3fc' }
const LIMITS: Record<string, Metric> = {
  five_hour: { icon: '🔔', name: '5h', bar: '#fbbf24', text: '#fcd34d' },
  seven_day: { icon: '🎁', name: '7d', bar: '#fb7185', text: '#fda4af' },
  spend_limit: { icon: '🧦', name: 'limit', bar: '#a78bfa', text: '#c4b5fd' },
}
const ALERT = '#ef4444'
const TRACK = '#0e3124'
const BORDER = '#065f46'

const resetIn = (iso: string | undefined, now: number) => {
  if (iso === undefined) return ''
  const mins = Math.max(0, Math.round((Date.parse(iso) - now) / 60000))
  if (mins >= 1440) return `↻ ${Math.round(mins / 1440)}d`
  if (mins >= 60) return `↻ ${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')}`
  return `↻ ${mins}m`
}

const BAR = 5

export const register: Register = on => {
  on('session.measure', async ($, e, next) => {
    await $.state.set({ plugin: 'christmas', key: 'usage' }, snapshot(e))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const { value: usage = null } = await $.state.get({ plugin: 'christmas', key: 'usage' })
    const { value: isHidden = false } = await $.state.get({ plugin: 'christmas', key: 'isUsageHidden' })
    if (e.props.hasSurvey || usage === null || isHidden) {
      return next(e)
    }
    const { Box, Text, Button } = $.ui.resolve(e)
    const now = await $.clock.now()

    // A slim line meter in the metric's own color, red once nearly full.
    const slim = (percent: number, color: string) => {
      const filled = Math.max(0, Math.min(BAR, Math.round((percent / 100) * BAR)))
      return (
        <Text>
          <Text color={color}>{'━'.repeat(filled)}</Text>
          <Text color={TRACK}>{'━'.repeat(BAR - filled)}</Text>
        </Text>
      )
    }

    const item = (key: string, m: Metric, percent: number | undefined, extra?: string) => {
      const color = percent !== undefined && percent >= 90 ? ALERT : m.bar
      const text = percent !== undefined && percent >= 90 ? ALERT : m.text
      return (
        <Box key={key} flexDirection="row" flexShrink={0} alignItems="center" columnGap={1}>
          <Text>{m.icon}</Text>
          <Text color={text}>{m.name}</Text>
          {percent !== undefined ? slim(percent, color) : null}
          <Text tabular weight="medium" color={text}>
            {percent !== undefined ? `${Math.round(percent)}%` : '—'}
          </Text>
          {extra ? <Text tabular color="#94a3b8">{extra}</Text> : null}
        </Box>
      )
    }

    const sections = [
      item('ctx', CTX, usage.contextPercent),
      ...usage.limits.map(l =>
        item(
          `lim-${l.kind}`,
          LIMITS[l.kind] ?? { icon: '⭐', name: l.kind, bar: '#a78bfa', text: '#c4b5fd' },
          l.percentUsed,
          resetIn(l.resetsAt, now),
        ),
      ),
      ...(usage.costUsd !== undefined
        ? [
            <Box key="cost" flexDirection="row" flexShrink={0} columnGap={1}>
              <Text>🍪</Text>
              <Text tabular color="#fde68a">{`~$${usage.costUsd.toFixed(2)}`}</Text>
            </Box>,
          ]
        : []),
    ]

    return (
      <Box
        flexDirection="row"
        flexWrap="nowrap"
        alignItems="center"
        columnGap={2}
        paddingX={1}
        overflow="hidden"
      >
        {sections.flatMap((section, i) =>
          i === 0
            ? [section]
            : [
                <Box key={`sep-${i}`} flexShrink={0}>
                  <Text color={BORDER}>│</Text>
                </Box>,
                section,
              ],
        )}
        <Box flexGrow={1} />
        <Button key="hide-usage" label="✕" onPress={async () => {
            await $.state.set({ plugin: 'christmas', key: 'isUsageHidden' }, true)
            $.ui.toast('Đã ẩn thanh usage. Gõ /usagebar để hiện lại.')
          }} />
      </Box>
    )
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    // Try the full look, then without the bow, then without any style or sound,
    // and say on screen why a step was refused.
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.toast(`Theme: kiểu có nơ bị từ chối: ${String(error).slice(0, 300)}`)
      try {
        set = await $.theme.set(NO_BOW)
      } catch (again) {
        $.ui.toast(`Theme: kiểu bong bóng bị từ chối: ${String(again).slice(0, 300)}`)
        set = await $.theme.set(PLAIN)
      }
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    await $.state.set({ plugin: 'christmas', key: 'usage' }, snapshot(await $.session.usage()))
    await $.command.register({ name: 'usagebar', description: 'Hiện hoặc ẩn thanh usage trên ô chat' })
    return next(e)
  })

  on('command.run', { command: 'usagebar' }, async $ => {
    const { value: isHidden = false } = await $.state.get({ plugin: 'christmas', key: 'isUsageHidden' })
    await $.state.set({ plugin: 'christmas', key: 'isUsageHidden' }, !isHidden)
    return { text: isHidden ? 'Đã hiện thanh usage 🎄' : 'Đã ẩn thanh usage. Gõ /usagebar để hiện lại.' }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return (
      <Svg
        source={SCENE}
        alt="Đêm Giáng sinh: ông già Noel bay qua vầng trăng, nhà gỗ, người tuyết và cây thông lớn"
      />
    )
  })
}
