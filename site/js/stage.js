// The Stage: every scene is drawn as an engraved playhouse in SVG, in a 960 x 420 design space.
// Each character is a silhouette with a rim and halo in that character's own hue (the same hue as their name on the page).
export const HUE = {
  prompter: '#E6DCC0', stranger: '#7C93E0', astronomer: '#52BFA0', alchemist: '#EE6A4F', fool: '#F0B93A', player: '#D77CB0',
};
const GOLD = '#D4A94A', BLACK = '#0B0708', VELVET = '#5E1424', VELVET_D = '#3A0C16', MAHOG = '#24110D', BRONZE = '#7D6B3E', IVORY = '#EDE3C8', FLOOR = '#1B0F0C';

// Slots: where each character stands in each place (x, y = feet), and a scale.
const SLOTS = {
  stage: { prompter: [250, 318, 1], stranger: [680, 204, 1], fool: [600, 318, 0.95], alchemist: [800, 318, 1] },
  cellar: { astronomer: [330, 330, 1.05], prompter: [150, 330, 1] },
  lectern: { alchemist: [690, 330, 1.05] },
};
export function focusX(spec) {
  const slots = SLOTS[spec.place] || SLOTS.stage, who = spec.focus || spec.present?.[spec.present.length - 1];
  return slots[who]?.[0] ?? 480;
}

const MERGE_X = 470;
const rim = (h) => `stroke="${h}" stroke-width="2" stroke-linejoin="round"`;
function halo(h, cx, cy, r) { return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${h}" opacity=".13"/><circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="${h}" opacity=".10"/>`; }

const FIG = {
  prompter(h) {
    return `${halo(h, 0, -150, 70)}
    <path d="M-36,0 C-42,-60 -30,-120 -14,-148 L14,-148 C30,-120 42,-60 36,0 Z" fill="#17100F" ${rim(h)}/>
    <path d="M-14,-148 L0,-122 L14,-148" fill="none" stroke="${IVORY}" stroke-width="2.5" opacity=".8"/>
    <circle cx="0" cy="-166" r="16" fill="#1D1516" ${rim(h)}/>
    <path d="M-9,-168 q9,6 18,0" fill="none" stroke="${h}" stroke-width="1.4" opacity=".7"/>
    <g transform="translate(0,-96) rotate(-4)"><rect x="-17" y="-12" width="34" height="26" rx="1.5" fill="#CDBE98" stroke="#6b5a3a" stroke-width="1.5"/><path d="M0,-12 V14" stroke="#6b5a3a" stroke-width="1.5"/><path d="M-12,-5 h8 M-12,0 h8 M-12,5 h8 M4,-5 h8 M4,0 h8 M4,5 h8" stroke="#8a7650" stroke-width="1"/></g>`;
  },
  stranger(h) {
    return `${halo(h, 0, -78, 64)}
    <path d="M-44,0 L-38,-58 C-30,-84 -14,-92 0,-92 C14,-92 30,-84 38,-58 L44,0 Z" fill="#141017" ${rim(h)}/>
    <path d="M-18,-96 C-18,-122 18,-122 18,-96 L16,-84 L-16,-84 Z" fill="#141017" ${rim(h)}/>
    <ellipse cx="0" cy="-100" rx="14" ry="19" fill="${IVORY}" stroke="${h}" stroke-width="1.6"/>
    <path d="M-9,-104 q4,-3 8,0 M2,-104 q4,-3 8,0" fill="none" stroke="#141017" stroke-width="2.2"/>
    <path d="M0,-98 V-90" stroke="#9a8d70" stroke-width="1.4"/>`;
  },
  astronomer(h) {
    return `${halo(h, 0, -100, 68)}
    <path d="M-40,0 C-46,-34 -34,-70 -16,-92 L16,-92 C34,-70 44,-34 38,0 Z" fill="#1A1613" ${rim(h)}/>
    <circle cx="0" cy="-108" r="17" fill="#CDBF9F" stroke="${h}" stroke-width="1.6"/>
    <rect x="-18" y="-114" width="36" height="9" fill="#0B0708"/>
    <path d="M-12,-98 C-14,-72 14,-72 12,-98 C6,-88 -6,-88 -12,-98Z" fill="#D8D2C0" stroke="#8d8672" stroke-width="1"/>
    <line x1="14" y1="-66" x2="128" y2="-184" stroke="#B58B3C" stroke-width="8" stroke-linecap="round"/>
    <line x1="14" y1="-66" x2="128" y2="-184" stroke="#0B0708" stroke-width="1.2" opacity=".6"/>
    <circle cx="128" cy="-184" r="9" fill="none" stroke="${h}" stroke-width="2.2"/>
    <circle cx="-3" cy="-66" r="6" fill="#CDBF9F"/>`;
  },
  alchemist(h) {
    return `${halo(h, 30, -86, 56)}
    <path d="M-38,0 C-44,-56 -32,-110 -16,-138 L16,-138 C32,-110 44,-56 38,0 Z" fill="#1B1311" ${rim(h)}/>
    <path d="M-22,-96 L22,-96 L28,0 L-28,0 Z" fill="#3A2A1E" stroke="${h}" stroke-width="1.2" opacity=".95"/>
    <path d="M-17,-138 C-17,-168 17,-168 17,-138 Z" fill="#1B1311" ${rim(h)}/>
    <path d="M-10,-140 q10,8 20,0" fill="#2c1f1b" stroke="${h}" stroke-width="1.2"/>
    <path d="M24,-92 L40,-86" stroke="#1B1311" stroke-width="9" stroke-linecap="round"/>
    <circle cx="48" cy="-96" r="14" fill="${h}" opacity=".85" stroke="#fff2dc" stroke-width="1.2"/>
    <path d="M44,-110 L44,-122 L52,-122 L52,-110" fill="none" stroke="#fff2dc" stroke-width="2"/>
    <circle cx="48" cy="-96" r="6" fill="#fff2dc" opacity=".5"/>`;
  },
  fool(h) {
    const diamond = (x, y, c) => `<polygon points="${x},${y - 11} ${x + 9},${y} ${x},${y + 11} ${x - 9},${y}" fill="${c}" opacity=".92"/>`;
    return `${halo(h, 0, -118, 64)}
    <path d="M-30,0 L-24,-64 C-18,-92 18,-92 24,-64 L30,0 Z" fill="#241A1A" ${rim(h)}/>
    ${diamond(-10, -22, '#9c5a4a')}${diamond(10, -22, '#5f7a8a')}${diamond(0, -44, '#9b8a4a')}${diamond(-12, -64, '#6a8a6a')}${diamond(12, -64, '#8a6a8a')}
    <circle cx="0" cy="-100" r="15" fill="#D9CBA8" stroke="${h}" stroke-width="1.6"/>
    <path d="M-5,-102 a2,2 0 1 1 0.1,0 M6,-102 a2,2 0 1 1 0.1,0" fill="#241A1A" stroke="#241A1A"/>
    <path d="M-6,-94 q6,6 12,0" fill="none" stroke="#7a3a2a" stroke-width="1.6"/>
    <path d="M-15,-108 C-30,-118 -42,-132 -50,-130 C-36,-148 -14,-124 0,-122 C14,-124 36,-148 50,-130 C42,-132 30,-118 15,-108 Z" fill="#7a2a32" ${rim(h)}/>
    <circle cx="-50" cy="-128" r="5" fill="${h}"/><circle cx="50" cy="-128" r="5" fill="${h}"/><circle cx="0" cy="-124" r="4" fill="${h}"/>`;
  },
};

function curtains() {
  const folds = (side) => {
    let d = '';
    for (let i = 1; i <= 5; i++) { const x = side === 'L' ? i * 25 : 960 - i * 25; d += `<path d="M${x},0 C${x - 8 * (side === 'L' ? 1 : -1)},140 ${x + 10 * (side === 'L' ? 1 : -1)},280 ${x - 6 * (side === 'L' ? 1 : -1)},420" fill="none" stroke="${VELVET_D}" stroke-width="3" opacity=".75"/>`; }
    return d;
  };
  return `<g>
    <path d="M0,0 H160 C128,120 148,260 96,420 H0 Z" fill="url(#velvet)"/>${folds('L')}
    <path d="M960,0 H800 C832,120 812,260 864,420 H960 Z" fill="url(#velvet)"/>${folds('R')}
    <path d="M0,0 H960 V44 Q840,76 720,42 Q600,76 480,42 Q360,76 240,42 Q120,76 0,44 Z" fill="url(#velvet)"/>
    <path d="M0,44 Q120,76 240,42 Q360,76 480,42 Q600,76 720,42 Q840,76 960,44" fill="none" stroke="${GOLD}" stroke-width="3"/>
    ${Array.from({ length: 24 }, (_, i) => `<path d="M${20 + i * 40},${i % 2 ? 56 : 62} v12" stroke="${GOLD}" stroke-width="2" opacity=".7"/>`).join('')}
  </g>`;
}
function frame() {
  return `<g fill="none" stroke="${GOLD}">
    <rect x="6" y="6" width="948" height="408" stroke-width="5"/><rect x="16" y="16" width="928" height="388" stroke-width="1.4" opacity=".75"/>
    <path d="M16,16 l22,22 M944,16 l-22,22 M16,404 l22,-22 M944,404 l-22,-22" stroke-width="1.4" opacity=".75"/>
  </g>`;
}
function floor() {
  let l = '';
  for (let i = -6; i <= 6; i++) l += `<line x1="${480 + i * 14}" y1="300" x2="${480 + i * 128}" y2="420" stroke="#3a2118" stroke-width="1.3" opacity=".8"/>`;
  l += [312, 330, 354, 386].map((y) => `<line x1="0" y1="${y}" x2="960" y2="${y}" stroke="#3a2118" stroke-width="1" opacity=".7"/>`).join('');
  return `<rect x="0" y="300" width="960" height="120" fill="${FLOOR}"/>${l}`;
}
FIG.merged = (h1, h2) => `${halo(h1, -14, -150, 70)}${halo(h2, 14, -100, 66)}
    <path d="M-40,0 C-46,-60 -34,-120 -16,-148 L16,-148 C34,-120 46,-60 40,0 Z" fill="#17100F" stroke="${h2}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-40,0 C-46,-60 -34,-120 -16,-148 L0,-148 L0,0 Z" fill="#1d1415" stroke="${h1}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-168" rx="16" ry="19" fill="${IVORY}" stroke="${h2}" stroke-width="1.6"/>
    <path d="M0,-187 A16,19 0 0 0 0,-149 Z" fill="#1D1516" stroke="${h1}" stroke-width="1.4"/>
    <path d="M2,-172 q4,-3 8,0" fill="none" stroke="#141017" stroke-width="2.2"/><path d="M-9,-170 q9,6 9,6" fill="none" stroke="${h1}" stroke-width="1.4"/>
    <path d="M0,-146 V0" stroke="${IVORY}" stroke-width="1.2" opacity=".5" stroke-dasharray="4 5"/>`;
function audience(lit) {
  let s = '';
  for (let r = 0; r < 3; r++) for (let i = 0; i < (r % 2 ? 8 : 9); i++) { const x = 79 + i * 104 + (r % 2) * 40, y = 392 + r * 9; s += `<circle cx="${x}" cy="${y - 7}" r="${5.5 + r * .6}" fill="${lit ? '#9b8460' : '#17100f'}" stroke="#2a1713"/><rect x="${x - 7}" y="${y - 2}" width="14" height="6" rx="2" fill="${lit ? '#6f5a3c' : '#120b0a'}"/>`; }
  return `<g>${s}</g>`;
}
function flood() {
  let w = '';
  for (let i = 0; i < 7; i++) w += `<path d="M0,${340 + i * 11} q60,-7 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0" fill="none" stroke="#7fa6a0" stroke-width="1.3" opacity="${.55 - i * .05}"/>`;
  return `<rect x="0" y="334" width="960" height="86" fill="#0f2a2a" opacity=".62"/>${w}`;
}
function tornFrame() {
  return `<g fill="none" stroke="${GOLD}"><path d="M6,6 H400 M470,6 H954 V150 M954,200 V414 H560 M500,414 H6 V300 M6,250 V6" stroke-width="5"/>
    <path d="M16,16 H360 M520,16 H944 M944,230 V404 M16,404 H300 M16,330 V16" stroke-width="1.4" opacity=".75"/>
    <path d="M400,6 l16,-10 l8,16 l-18,6 Z M954,150 l12,8 l-8,16 l-14,-8 Z M560,414 l-14,6 l-6,-12 l16,-6 Z" fill="${GOLD}" stroke="none" opacity=".85"/></g>`;
}
function benches() {
  let s = '';
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const y = 392 + r * 9, x = 40 + i * 104 + (r % 2) * 40; s += `<rect x="${x}" y="${y}" width="78" height="8" fill="#0d0809" stroke="#2a1713" stroke-width="1"/>`; }
  return `<g opacity=".95">${s}</g>`;
}
function backdrop(place, spec) {
  if (place === 'cellar') {
    let a = '';
    for (let i = 0; i < 5; i++) a += `<path d="M${100 + i * 190},300 V150 Q${100 + i * 190 + 95},70 ${100 + i * 190 + 190},150 V300" fill="none" stroke="#3a2418" stroke-width="12"/>`;
    let stars = [[560, 70], [610, 52], [700, 88], [470, 60], [790, 64], [390, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${IVORY}" opacity=".5"/>`).join('');
    return `<rect x="0" y="0" width="960" height="300" fill="#0d0a0a"/>${a}${stars}
      <circle cx="610" cy="52" r="9" fill="none" stroke="#52BFA0" stroke-width="1.4" stroke-dasharray="3 3" opacity=".7"/>
      <g><path d="M500,168 V196" stroke="#5a4a28" stroke-width="3"/>
      <ellipse cx="500" cy="236" rx="78" ry="13" fill="#2a2214" stroke="${BRONZE}" stroke-width="3"/>
      <path d="M422,236 C428,290 462,322 500,332 C538,322 572,290 578,236 Z" fill="url(#bronze)" stroke="#3b2f18" stroke-width="2"/>
      <path d="M452,250 C456,286 470,308 486,322" fill="none" stroke="#b5a468" stroke-width="2" opacity=".45"/>
      <circle cx="500" cy="338" r="8" fill="${BRONZE}" stroke="#3b2f18" stroke-width="2"/></g>`;
  }
  if (place === 'lectern') {
    return `<rect x="0" y="0" width="960" height="300" fill="#0d0a0b"/>
      <path d="M170,300 V120 H300 V300 M660,300 V120 H790 V300" fill="#14090a" stroke="#2c1a14" stroke-width="3"/>
      <g><path d="M390,300 L408,214" stroke="#3b2418" stroke-width="12"/><path d="M570,300 L552,214" stroke="#3b2418" stroke-width="12"/>
      <path d="M360,214 L600,214 L572,158 L388,158 Z" fill="#2b170f" stroke="${GOLD}" stroke-width="2"/>
      <path d="M394,208 L566,208 L548,166 L412,166 Z" fill="#D9CCA6" stroke="#8a7650" stroke-width="1.5"/>
      ${[176, 184, 192, 200].map((y, i) => `<path d="M${424 + i * 2},${y} H${540 - i * 3}" stroke="#4a3a24" stroke-width="2" stroke-dasharray="${i % 2 ? '10 3 2 3' : '14 2 6 2'}"/>`).join('')}
      <circle cx="480" cy="186" r="62" fill="url(#glow)" opacity=".5"/>
      <ellipse cx="454" cy="166" rx="12" ry="5" fill="#bfe9e0" opacity=".55"/></g>`;
  }
  // stage: the painted moon over a desolate kingdom, and the balcony
  return `<rect x="0" y="0" width="960" height="300" fill="#0c080a"/>
    <g transform="translate(${(spec && spec.moonX) ? spec.moonX - 470 : 0},34)"><circle cx="470" cy="118" r="58" fill="#D9CDA8" opacity=".9"/><circle cx="486" cy="104" r="50" fill="#0c080a" opacity=".18"/></g>
    <path d="M150,300 V240 L176,196 L204,240 V268 L250,268 V214 L282,172 L314,214 V300 M610,300 V250 L636,214 L662,250 V300" fill="#120a0c" stroke="#2a1a1c" stroke-width="2"/>
    <path d="M0,258 Q140,228 280,262 T560,254 T820,262 T960,250 V300 H0 Z" fill="#100809"/>
    <g transform="translate(-90,28)"><rect x="690" y="176" width="200" height="14" fill="#2b170f" stroke="${GOLD}" stroke-width="2"/>
    <path d="M700,176 v-34 M730,176 v-34 M760,176 v-34 M790,176 v-34 M820,176 v-34 M850,176 v-34 M880,176 v-34 M694,142 H888" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
    <path d="M706,190 V300 M874,190 V300" stroke="#2b170f" stroke-width="14"/></g>`;
}
function promptBox() {
  return `<g><path d="M168,334 Q250,262 332,334 Z" fill="#2b170f" stroke="${GOLD}" stroke-width="2.4"/>
    <path d="M196,332 Q250,288 304,332" fill="none" stroke="${GOLD}" stroke-width="1" opacity=".6"/></g>`;
}
function candle(state, spot) {
  const [x, y] = spot || [480, 332];
  const base = `<ellipse cx="${x}" cy="${y + 2}" rx="17" ry="4" fill="#6b5420" stroke="${GOLD}" stroke-width="1.5"/><rect x="${x - 6}" y="${y - 38}" width="12" height="40" fill="${IVORY}" stroke="#8a7650" stroke-width="1"/>`;
  const flame = (s = 1, c = '#FFD36B') => `<g class="flame" style="transform-origin:${x}px ${y - 40}px"><path d="M${x},${y - 40 - 24 * s} C${x + 9 * s},${y - 40 - 10 * s} ${x + 7 * s},${y - 40} ${x},${y - 40} C${x - 7 * s},${y - 40} ${x - 9 * s},${y - 40 - 10 * s} ${x},${y - 40 - 24 * s}Z" fill="${c}"/><path d="M${x},${y - 40 - 14 * s} C${x + 4 * s},${y - 40 - 7 * s} ${x + 3 * s},${y - 40} ${x},${y - 40} C${x - 3 * s},${y - 40} ${x - 4 * s},${y - 40 - 7 * s} ${x},${y - 40 - 14 * s}Z" fill="#FFF3C4"/></g>`;
  const glow = (r, o) => `<circle class="glow" cx="${x}" cy="${y - 52}" r="${r}" fill="url(#glow)" opacity="${o}"/>`;
  switch (state) {
    case 'low': return glow(110, 0.55) + base + flame(0.6);
    case 'kept': return glow(230, 0.8) + base + flame(1.1) + `<path d="M${x - 30},${y - 16} C${x - 34},${y - 58} ${x - 18},${y - 72} ${x - 8},${y - 60} M${x + 30},${y - 16} C${x + 34},${y - 58} ${x + 18},${y - 72} ${x + 8},${y - 60}" fill="none" stroke="${HUE.player}" stroke-width="3" stroke-linecap="round"/>`;
    case 'snuffed': return `${base}<path d="M${x},${y - 42} C${x + 14},${y - 70} ${x - 16},${y - 92} ${x + 6},${y - 128} C${x + 16},${y - 148} ${x - 4},${y - 160} ${x},${y - 180}" fill="none" stroke="#8a8070" stroke-width="3" opacity=".55" stroke-linecap="round"/>`;
    case 'drowned': return `<ellipse cx="${x}" cy="${y + 2}" rx="26" ry="6" fill="#d7ccae" opacity=".9"/>${base}<ellipse cx="${x}" cy="${y - 38}" rx="9" ry="3" fill="#bdb190"/>`;
    case 'unwritten': return glow(220, 0.8) + base + flame(1.2, '#FFE9A0') + `<path d="M${x - 150},${y - 150} C${x - 80},${y - 190} ${x - 20},${y - 120} ${x + 40},${y - 160} S${x + 130},${y - 200} ${x + 170},${y - 150}" fill="none" stroke="${HUE.player}" stroke-width="2" stroke-dasharray="2 7" opacity=".9" stroke-linecap="round"/>`;
    case 'shared': return '';
    default: return glow(170, 0.7) + base + flame(1);
  }
}

// The whole picture. `spec` = { place, present, candle, focus, chest, merged, audience, flood, breach }. Returns an SVG string.
export function stageSVG(spec, { viewBox = '0 0 960 420', title = '' } = {}) {
  const place = spec.place || 'stage', slots = SLOTS[place] || SLOTS.stage;
  const present = (spec.present || []).filter((id) => slots[id]);
  const mergeNow = !!spec.merged && present.includes('prompter') && present.includes('stranger');
  const figs = mergeNow ? `<g transform="translate(${MERGE_X},318)" class="fig fig-merged">${FIG.merged(HUE.prompter, HUE.stranger)}</g>` : present.map((id) => { const [x, y, s] = slots[id]; return `<g transform="translate(${x},${y}) scale(${s})" class="fig fig-${id}">${FIG[id](HUE[id])}</g>`; }).join('');
  const hasPrompter = present.includes('prompter') && place === 'stage';
  const shared = spec.candle === 'shared';
  const foolAt = slots.fool ? [slots.fool[0] + 38, slots.fool[1] - 52] : null;
  const snuffedDim = spec.candle === 'snuffed' || spec.candle === 'drowned';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${title.replace(/"/g, '&quot;')}" preserveAspectRatio="xMidYMid slice" class="stage-svg">
  <defs>
    <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A0C16"/><stop offset=".5" stop-color="${VELVET}"/><stop offset="1" stop-color="#4a0f1d"/></linearGradient>
    <linearGradient id="bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a8650"/><stop offset=".55" stop-color="${BRONZE}"/><stop offset="1" stop-color="#4b4224"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#FFD36B" stop-opacity=".9"/><stop offset=".45" stop-color="#E0A040" stop-opacity=".28"/><stop offset="1" stop-color="#E0A040" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx=".5" cy=".62" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
  </defs>
  <rect width="960" height="420" fill="${BLACK}"/>
  ${backdrop(place, spec)}
  ${place === 'stage' ? floor() : place === 'cellar' ? `<rect x="0" y="300" width="960" height="120" fill="#120b09"/><path d="M0,330 H960 M0,368 H960" stroke="#2a1812" stroke-width="1.2"/>` : floor()}
  ${figs}
  ${hasPrompter ? promptBox() : ''}
  ${place === 'stage' ? benches() : ''}
  ${spec.audience ? audience(spec.audience === 'lit') : ''}
  ${spec.flood ? flood() : ''}
  ${shared && foolAt ? candle('lit', foolAt) : candle(spec.candle || 'lit', place === 'lectern' ? [480, 340] : place === 'cellar' ? [610, 340] : [480, 326])}
  ${curtains()}
  <rect width="960" height="420" fill="url(#vig)"/>
  ${snuffedDim ? `<rect width="960" height="420" fill="#000" opacity=".5"/>` : ''}
  ${spec.breach ? tornFrame() : frame()}
</svg>`;
}
