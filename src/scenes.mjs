// Drawn pieces of the home page:
//   svgDefs()    - patterns and gradients shared by every drawing (placed once per page)
//   heroScene()  - the top of the page: the map of Europe with the Road77 network, and the
//                  road with two trucks that drive as the page is scrolled
//   truck()      - a Road77 truck, side view from behind, with its tail lift and ADR marks
//   adrSign()    - an ADR orange plate and a class 3 placard
//   liftScene()  - the drawing of a tail lift loading ADR drums
// Motion is in CSS (src/assets/css/style.css), driven on scroll by src/assets/js/main.js.

import { H, W, project } from './geo.mjs';
import { logo } from './logo.mjs';
import { CITIES, COUNTRY_LABELS, DEPOTS, MAIN_ROUTE, ROUTES, SEA_LABELS, WAYPOINTS } from './network.mjs';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;
const pt = ([x, y]) => `${r1(x)} ${r1(y)}`;
const posOf = (id) => project(CITIES[id] ? CITIES[id].at : WAYPOINTS[id]);

/** Patterns and gradients used by the drawings. Placed once, at the top of the page. */
export function svgDefs() {
  return `<svg class="svg-defs" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="r77-haz" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#f7b516"/><rect width="5" height="10" fill="#15171b"/></pattern>
    <linearGradient id="r77-beam" x1="0" x2="1"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></linearGradient>
    <linearGradient id="r77-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d8299"/><stop offset=".55" stop-color="#2b3747"/><stop offset="1" stop-color="#18202b"/></linearGradient>
    <radialGradient id="r77-tail"><stop offset="0" stop-color="#ff3b2f" stop-opacity=".7"/><stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/></radialGradient>
    <filter id="r77-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
  </defs>
</svg>`;
}

// ---------------------------------------------------------------- map

// Smooth curve through points (Catmull-Rom, as cubic Bézier pieces). Two points get a
// gentle arc instead of a straight line.
function curve(points, bend = 0.12) {
  if (points.length === 2) {
    const [a, b] = points;
    const q = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * bend, (a[1] + b[1]) / 2 - (b[0] - a[0]) * bend];
    return [[a, q, q, b]];
  }
  const segs = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    segs.push([
      p1,
      [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
      p2,
    ]);
  }
  return segs;
}
const pathOf = (segs) => `M${pt(segs[0][0])}${segs.map(([, a, b, p]) => `C${pt(a)} ${pt(b)} ${pt(p)}`).join('')}`;

function cubicLength([a, b, c, d]) {
  let len = 0;
  let prev = a;
  for (let i = 1; i <= 32; i++) {
    const t = i / 32;
    const u = 1 - t;
    const p = [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
    len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    prev = p;
  }
  return len;
}

// A map pin, point at 0,0 (same shape as the pins of the old picture).
const pin = (fill, dark) =>
  `<path d="M0 0C-2.5-7-10-11.5-10-19a10 10 0 1 1 20 0C10-11.5 2.5-7 0 0z" fill="${fill}" stroke="#0b0d10" stroke-width="1.5"/><circle cy="-19" r="4.2" fill="${dark}"/>`;

// Where each depot's tag goes: its top-left corner relative to the depot, and whether it
// sits above the pin (the leader runs from the pin's head to the tag's bottom-left corner)
// or below it (from the pin's side to the tag's top-left corner).
const DEPOT_TAGS = {
  luton: { dx: 34, dy: -110, above: true },
  burgos: { dx: 24, dy: 14, above: false },
  brasov: { dx: 26, dy: -66, above: true },
};

function depotTag(id, word, name) {
  const [x, y] = posOf(id);
  const o = DEPOT_TAGS[id];
  const w1 = Math.round(word.length * 9.6 + 18);
  const w2 = Math.round(name.length * 12.4 + 20);
  const tx = x + o.dx;
  const ty = y + o.dy;
  const from = o.above ? [x, y - 26] : [x + 9, y - 8];
  const to = o.above ? [tx + 10, ty + 32] : [tx + 10, ty];
  return `<path class="dtag-line" d="M${pt(from)}L${pt(to)}"/>
          <g class="dtag" transform="translate(${r1(tx)} ${r1(ty)})"><rect width="${w1 + w2}" height="32" rx="5" class="dtag-bg"/><rect width="${w1}" height="32" rx="5" class="dtag-k-bg"/><rect x="${w1 - 6}" width="6" height="32" class="dtag-k-bg"/><text x="${w1 / 2}" y="21.5" class="dtag-k">${esc(word)}</text><text x="${w1 + w2 / 2}" y="23" class="dtag-n">${esc(name)}</text></g>`;
}

function mapOverlay(t) {
  const m = t.map;
  const names = t.cityNames;

  const countries = Object.entries(COUNTRY_LABELS)
    .map(([cc, [lon, lat, rot]]) => {
      const [x, y] = project([lon, lat]);
      return `<text class="m-country" x="${r1(x)}" y="${r1(y)}"${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}>${esc(m.countries[cc])}</text>`;
    })
    .join('');
  const seas = Object.entries(SEA_LABELS)
    .map(([k, [lon, lat, rot]]) => {
      const [x, y] = project([lon, lat]);
      return `<text class="m-sea" x="${r1(x)}" y="${r1(y)}"${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}>${esc(m.seas[k])}</text>`;
    })
    .join('');

  // the network: a faint line, and dashes flowing along it
  const net = ROUTES.map((r, i) => `<path id="net-${i}" d="${pathOf(curve(r.via.map(posOf)))}"/>`).join('');
  const netUse = (cls) =>
    ROUTES.map((r, i) => `<use href="#net-${i}" class="${cls}${r.sea ? ' is-sea' : ''}"/>`).join('');

  // the main route, and how far along it each stop is (0..1), for main.js
  const segs = curve(MAIN_ROUTE.map(posOf));
  const lens = segs.map(cubicLength);
  const total = lens.reduce((a, b) => a + b, 0);
  const along = {};
  MAIN_ROUTE.reduce((acc, id, i) => {
    along[id] = acc / total;
    return acc + (lens[i] || 0);
  }, 0);
  const mainD = pathOf(segs);
  const onMain = (id) => (id in along ? ` data-at="${along[id].toFixed(3)}"` : '');

  const cities = Object.entries(CITIES).filter(([id]) => !DEPOTS.includes(id));
  const dots = cities
    .map(([id, c]) => {
      const [x, y] = posOf(id);
      return `<circle class="dot${c.minor ? ' is-minor' : ''}${id in along ? ' stop' : ''}" cx="${r1(x)}" cy="${r1(y)}" r="5"${onMain(id)}/>`;
    })
    .join('');
  const labels = cities
    .map(([id, c]) => {
      const [x, y] = posOf(id);
      const [dx, dy, a] = c.lab;
      const anchor = { s: 'start', e: 'end', m: 'middle' }[a];
      return `<text class="m-city${c.minor ? ' is-minor' : ''}" x="${r1(x + dx)}" y="${r1(y + dy)}" text-anchor="${anchor}">${esc(names[id])}</text>`;
    })
    .join('');

  // waypoints of the main route that are not cities: small dots; Bordeaux also gets a name
  const ways = MAIN_ROUTE.filter((id) => !CITIES[id])
    .map((id) => {
      const [x, y] = posOf(id);
      return `<circle class="dot way stop" cx="${r1(x)}" cy="${r1(y)}" r="3.6"${onMain(id)}/>`;
    })
    .join('');
  const [bx, by] = posOf('bordeaux');
  const [cx, cy] = posOf('calais');

  const depots = DEPOTS.map((id) => {
    const [x, y] = posOf(id);
    return `<g class="depot${id in along ? ' stop' : ''}" transform="translate(${r1(x)} ${r1(y)})"${onMain(id)}><circle class="pulse" r="22"/><g transform="scale(1.25)">${pin('#f7b516', '#7a5600')}</g></g>`;
  }).join('');
  const tags = DEPOTS.map((id) => depotTag(id, t.coverage.depotTag.toUpperCase(), names[id].toUpperCase())).join('');

  // the label of the main route, in the Atlantic west of France
  const [lx, ly] = project([-12.6, 47.6]);
  const pillW = Math.max(t.hero.routeLabel.length * 15 + 40, t.hero.routeTag.length * 9 + 40);
  // leader from the label to the route, halfway between Paris and Bordeaux
  const [ax, ay] = [0, 1].map((k) => (posOf('paris')[k] + posOf('bordeaux')[k]) / 2);
  const [start] = segs[0];

  return `<defs><path id="mr" d="${mainD}"/>${net}</defs>
          <g class="m-labels">${seas}${countries}</g>
          <g class="net">${netUse('net-line')}${netUse('net-flow')}</g>
          <g class="main-route">
            <use href="#mr" class="mr-casing"/>
            <use href="#mr" class="mr-glow"/>
            <use href="#mr" class="mr-line"/>
            <use href="#mr" class="mr-flow"/>
            <path class="mr-progress" d="${mainD}" pathLength="1"/>
          </g>
          <g class="pins">${dots}${ways}${labels}
            <text class="m-way" x="${r1(bx + 10)}" y="${r1(by + 5)}">${esc(names.bordeaux)}</text>
            <text class="m-cross" x="${r1(cx - 12)}" y="${r1(cy + 22)}" text-anchor="end">${esc(t.hero.crossing)}</text>
            ${depots}${tags}
          </g>
          <g class="mr-pill" transform="translate(${r1(lx)} ${r1(ly)})">
            <path class="mr-pill-line" d="M${r1(pillW)} 34L${r1(ax - lx - 8)} ${r1(ay - ly)}"/>
            <rect width="${pillW}" height="68" rx="8"/>
            <text x="20" y="26" class="mr-pill-tag">${esc(t.hero.routeTag.toUpperCase())}</text>
            <text x="20" y="54" class="mr-pill-name">${esc(t.hero.routeLabel.toUpperCase())}</text>
          </g>
          <g class="runner" transform="translate(${pt(start)})">
            <circle class="runner-halo" r="24"/>
            <circle r="14" fill="#f7b516" stroke="#0b0d10" stroke-width="3"/>
            <path d="M-9-5h10v9H-9zM1-2h4.5L8 1v3H1z" fill="#15171b"/><circle cx="-5" cy="5.5" r="2.4" fill="#15171b"/><circle cx="4.5" cy="5.5" r="2.4" fill="#15171b"/>
          </g>`;
}

// Light streaks along the road: [lane position from the top of the road in %, length in % of
// the road width, seconds per pass, delay, colour].
const ROAD_STREAKS = [
  [16, 22, 2.6, 0, 'amber'],
  [16, 14, 2.6, 1.3, 'hot'],
  [47, 30, 2.1, 0.4, 'hot'],
  [47, 18, 2.1, 1.5, 'red'],
  [82, 26, 1.8, 0.9, 'amber'],
  [82, 16, 1.8, 0.1, 'hot'],
];

function road(t) {
  const streaks = ROAD_STREAKS.map(
    ([top, len, time, delay, tone]) =>
      `<i class="streak streak-${tone}" style="top:${top}%;width:${len}%;--a:0deg;--d:${Math.round(10000 / len)}%;--t:${time}s;--dl:${-delay}s"></i>`
  ).join('');
  return `<div class="road" aria-hidden="true">
          <i class="lane lane-top"></i><i class="lane lane-mid"></i><i class="lane lane-bottom"></i>
          <div class="road-streaks">${streaks}</div>
          <div class="truck-slot slot-25"><div class="truck-move">${truck('25')}</div></div>
          <div class="truck-slot slot-35"><div class="truck-move">${truck('35', { tags: t.lift })}</div></div>
        </div>`;
}

/** The top of the home page: the map with the network, and the road with the trucks. */
export function heroScene(t, base, version) {
  return `<div class="scene" role="img" aria-label="${esc(t.hero.mapAlt)}">
        <div class="map-wrap">
          <svg class="map" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <image href="${base}assets/img/europe-map.svg?v=${version}" width="${W}" height="${H}"/>
            ${mapOverlay(t)}
          </svg>
        </div>
        ${road(t)}
      </div>`;
}

// ---------------------------------------------------------------- trucks

// The trucks are seen from the side and slightly from behind: the far side of each box is
// shifted by D, so the roof and the back (with the folded tail lift) show.
const D = [-56, -24];
const GROUND = 292;
const AXLE = 260;
const quad = (pts) => `<polygon points="${pts.map(pt).join(' ')}"`;

const PALETTE = {
  orange: { side: '#f26a1b', roof: '#ff9550', rear: '#b9490b', rail: '#c9520e', cab: '#2c313a', cabRoof: '#4a515c' },
  silver: { side: '#dde1e6', roof: '#f3f5f7', rear: '#9aa2ab', rail: '#b9c0c8', cab: '#cfd4da', cabRoof: '#eceff2' },
};

function wheel(x, twin) {
  const lugs = [0, 72, 144, 216, 288]
    .map((a) => {
      const r = (a * Math.PI) / 180;
      return `<circle cx="${r1(x + 10.5 * Math.cos(r))}" cy="${r1(AXLE + 10.5 * Math.sin(r))}" r="2.3" fill="#2b3038"/><circle cx="${r1(x + 15 * Math.cos(r + 0.63))}" cy="${r1(AXLE + 15 * Math.sin(r + 0.63))}" r="2.6" fill="#59626d"/>`;
    })
    .join('');
  return `${twin ? `<circle cx="${x - 8}" cy="${AXLE - 3}" r="31" fill="#0a0b0d"/>` : ''}<g class="wheel"><circle cx="${x}" cy="${AXLE}" r="32" fill="#131518"/><circle cx="${x}" cy="${AXLE}" r="29.5" fill="none" stroke="#2a2e35" stroke-width="2"/><circle cx="${x}" cy="${AXLE}" r="19" fill="#a7b0ba"/><circle cx="${x}" cy="${AXLE}" r="17" fill="#848e99"/><circle cx="${x}" cy="${AXLE}" r="6.5" fill="#2b3038"/>${lugs}</g>`;
}

// Class 3 (flammable) placard, centre at x,y, half-diagonal s.
function placard(x, y, s) {
  const k = s / 30;
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(k * 100) / 100})">
    <path d="M0-30 30 0 0 30-30 0z" fill="#e1251b" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M0-26.5 26.5 0 0 26.5-26.5 0z" fill="none" stroke="#15171b" stroke-width="1.2"/>
    <path d="M0-19c1.6 6 7.4 7.8 7.4 14.3a7.4 7.4 0 0 1-14.8 0c0-2.9 1.3-4.9 3-6.7.7 2.3 2 3 2.8 2.6C-2.5-12.3-1.8-15.8 0-19z" fill="#15171b"/>
    <text y="22" text-anchor="middle" class="tr-num">3</text>
  </g>`;
}

/**
 * A Road77 truck. kind '35' = 3.5 t box truck (orange box, twin rear wheels),
 * kind '25' = 2.5 t box van (silver). Both carry a folded tail lift and ADR marks.
 * `tags` ({ lift, adr }) adds the two yellow call-outs; `deploy` also draws the lift
 * lowered, shown instead of the folded one when the card around it is hovered.
 */
export function truck(kind, { tags = null, deploy = false } = {}) {
  const big = kind === '35';
  const P = big ? PALETTE.orange : PALETTE.silver;
  const b0 = 100;
  const b1 = big ? 452 : 372;
  const top = big ? 46 : 78;
  const bot = 214;
  const c0 = b1 + 6;
  const fw = c0 + 84;
  const rw = big ? 198 : 176;
  const pTop = big ? 104 : 118;
  const pBot = bot + 12;
  const [dx, dy] = D;
  const add = ([x, y], [u, v]) => [x + u, y + v];
  const far = (p) => add(p, D);
  const mid = [D[0] / 2, D[1] / 2];
  const dX = b1 - (big ? 58 : 48);
  const dY = (top + bot) / 2 - 2;

  const brand = big
    ? `<text x="${(b0 + dX - 34) / 2 + 2}" y="${dY + 12}" text-anchor="middle" class="tr-brand">road77.eu</text>
       <text x="${(b0 + dX - 34) / 2 + 2}" y="${dY + 34}" text-anchor="middle" class="tr-sub">TRANSPORT EXPRESS INTERNAȚIONAL</text>`
    : `<path d="M${b0} ${bot - 30}C${b0 + 90} ${bot - 34} ${b0 + 170} ${bot - 66} ${b1} ${bot - 96}V${bot - 62}C${b0 + 190} ${bot - 30} ${b0 + 110} ${bot - 14} ${b0} ${bot - 12}Z" fill="#f26a1b"/>
       <text x="${(b0 + dX - 30) / 2}" y="${top + 52}" text-anchor="middle" class="tr-brand tr-brand-s">road77.eu</text>`;

  // folded tail lift: the platform stands upright behind the doors
  const liftUp = `<g class="lift-up">
      ${quad([[b0 - 10, pTop], [b0 - 10, pBot], far([b0 - 10, pBot]), far([b0 - 10, pTop])])} fill="#c3cad2"/>
      ${[0.3, 0.55, 0.8].map((f) => { const y = pTop + (pBot - pTop) * f; return `<path d="M${pt([b0 - 10, y])}L${pt(far([b0 - 10, y]))}" stroke="#97a0aa" stroke-width="2"/>`; }).join('')}
      ${quad([[b0 - 10, pTop], [b0 - 10, pTop + 11], far([b0 - 10, pTop + 11]), far([b0 - 10, pTop])])} fill="url(#r77-haz)"/>
      <rect x="${b0 - 10}" y="${pTop}" width="10" height="${pBot - pTop}" fill="url(#r77-haz)"/>
      <rect x="${b0 - 10}" y="${pTop}" width="10" height="${pBot - pTop}" fill="none" stroke="#15171b" stroke-width="1.2"/>
      <rect x="${b0 - 14}" y="${pTop - 16}" width="7" height="15" rx="1.5" fill="#e1251b"/><rect x="${b0 - 14}" y="${pTop - 11}" width="7" height="4" fill="#fff"/>
      <rect x="${b0 - 14 + dx}" y="${pTop - 16 + dy}" width="7" height="15" rx="1.5" fill="#e1251b"/><rect x="${b0 - 14 + dx}" y="${pTop - 11 + dy}" width="7" height="4" fill="#fff"/>
    </g>`;
  // the same lift lowered to the ground, for the fleet cards
  const liftDown = deploy
    ? `<g class="lift-down">
      ${quad([[b0 - 10, GROUND - 14], [b0 - 140, GROUND - 14], far([b0 - 140, GROUND - 14]), far([b0 - 10, GROUND - 14])])} fill="#c3cad2"/>
      ${quad([[b0 - 10, GROUND - 14], [b0 - 140, GROUND - 14], [b0 - 140, GROUND - 4], [b0 - 10, GROUND - 4]])} fill="url(#r77-haz)" stroke="#15171b" stroke-width="1.2"/>
      <path d="M${b0 - 4} ${bot + 6}L${b0 - 14} ${GROUND - 14}M${b0 + 40} ${bot + 10}L${b0 - 12} ${GROUND - 18}" stroke="#3a4049" stroke-width="7" stroke-linecap="round"/>
      <path d="M${b0 + 40} ${bot + 10}L${b0 + 4} ${GROUND - 30}" stroke="#d5dbe1" stroke-width="3" stroke-linecap="round"/>
    </g>`
    : '';

  const tagW = (s) => Math.round(s.length * 13.4 + 30);
  const callouts = tags
    ? `<g class="tr-tags">
      <path d="M${dX} ${dY - (big ? 30 : 26)}V-8M${b0 - 38} ${pTop - 18}V-8" stroke="#f7b516" stroke-width="3"/>
      <circle cx="${dX}" cy="${dY - 30}" r="4.5" fill="#f7b516"/><circle cx="${b0 - 38}" cy="${pTop - 18}" r="4.5" fill="#f7b516"/>
      <rect x="${dX - tagW(tags.adr) / 2}" y="-48" width="${tagW(tags.adr)}" height="40" rx="6" fill="#f7b516"/>
      <text x="${dX}" y="-20" text-anchor="middle" class="tr-tag">${esc(tags.adr)}</text>
      <rect x="${b0 - 78}" y="-48" width="${tagW(tags.lift)}" height="40" rx="6" fill="#f7b516"/>
      <text x="${b0 - 78 + tagW(tags.lift) / 2}" y="-20" text-anchor="middle" class="tr-tag">${esc(tags.lift)}</text>
    </g>`
    : '';

  const cab = `
      ${quad([[c0 + 8, 80], [c0 + 92, 80], far([c0 + 92, 80]), far([c0 + 8, 80])])} fill="${P.cabRoof}"/>
      ${quad([[c0 + 92, 80], [c0 + 126, 122], far([c0 + 126, 122]), far([c0 + 92, 80])])} fill="#1a222c"/>
      <path d="M${c0} ${bot + 22}V92q0-12 12-12h78c14 0 22 12 30 26l20 36q5 9 14 12l6 4v62q0 10-10 10H${fw + 40}a40 40 0 0 0-80 0z" fill="${P.cab}"/>
      <path d="M${c0 + 14} 94h74q10 0 16 12l18 34H${c0 + 14}z" fill="url(#r77-glass)"/>
      <path d="M${c0 + 22} 96l26 0-30 40h-4z" fill="#fff" opacity=".08"/>
      <path d="M${c0 + 10} 92v134M${c0 + 128} 148v76" stroke="#000" stroke-opacity=".28" stroke-width="2"/>
      <rect x="${c0 + 96}" y="152" width="20" height="5" rx="2.5" fill="#000" opacity=".35"/>
      <path d="M${c0 + 122} 116l12 2v8h-12z" fill="#1d2127"/><rect x="${c0 + 132}" y="102" width="10" height="28" rx="3" fill="#1d2127"/>
      ${logo('truck-logo', `x="${c0 + 34}" y="150" width="42" height="43"`)}
      <path d="M${c0 + 150} 156l10 6v10h-12z" fill="#fff4d0"/><circle cx="${c0 + 156}" cy="165" r="12" fill="#ffe7a8" opacity=".35" filter="url(#r77-blur)"/>
      <rect x="${c0 + 150}" y="${bot - 2}" width="18" height="24" rx="3" fill="#1b1e23"/>
      <rect x="${c0 + 6}" y="${bot + 8}" width="40" height="7" rx="2" fill="#1b1e23"/>
      <rect x="${c0 + 60}" y="${bot - 10}" width="8" height="4" rx="2" fill="#ff9a1f"/>`;

  const box = `
      <rect x="${b0 + 6}" y="${bot}" width="${c0 + 24 - b0}" height="12" fill="#1c2026"/>
      ${quad([[b0, top], [b1, top], far([b1, top]), far([b0, top])])} fill="${P.roof}"/>
      ${quad([[b0, top], [b0, bot], far([b0, bot]), far([b0, top])])} fill="${P.rear}"/>
      <path d="M${pt(add([b0, top + 6], mid))}L${pt(add([b0, bot - 4], mid))}" stroke="#000" stroke-opacity=".35" stroke-width="2"/>
      <rect x="${b0}" y="${top}" width="${b1 - b0}" height="${bot - top}" fill="${P.side}"/>
      <rect x="${b0}" y="${top}" width="${b1 - b0}" height="7" fill="${P.rail}"/>
      <rect x="${b0}" y="${bot - 9}" width="${b1 - b0}" height="9" fill="#a9b1ba"/>
      <rect x="${b0}" y="${top}" width="6" height="${bot - top}" fill="#a9b1ba"/>
      <rect x="${b1 - 6}" y="${top}" width="6" height="${bot - top}" fill="#a9b1ba"/>
      ${brand}
      ${placard(dX, dY, big ? 30 : 26)}
      <circle cx="${b0 + 40}" cy="${bot - 4}" r="3" fill="#ff9a1f"/><circle cx="${(b0 + b1) / 2}" cy="${bot - 4}" r="3" fill="#ff9a1f"/>`;

  // under the back: lift frame and ram, the rear bar with the ADR plate and the tail lights
  const rear = `
      <rect x="${b0 - 4}" y="${bot + 4}" width="${big ? 64 : 56}" height="16" rx="2" fill="#2a2f37"/>
      <path d="M${b0 + (big ? 56 : 48)} ${bot + 9}L${b0 + 4} ${bot + 16}" stroke="#d5dbe1" stroke-width="3.5" stroke-linecap="round"/>
      ${quad([[b0 - 2, bot + 16], [b0 - 2, bot + 30], far([b0 - 2, bot + 30]), far([b0 - 2, bot + 16])])} fill="#23272e"/>
      ${quad([[b0 - 14, bot + 14], [b0 - 14, bot + 36], add([b0 - 14, bot + 36], [-30, -13]), add([b0 - 14, bot + 14], [-30, -13])])} fill="#ff8a00" stroke="#15171b" stroke-width="2"/>
      ${quad([[b0 - 3, bot + 17], [b0 - 3, bot + 27], add([b0 - 3, bot + 27], [-8, -3.4]), add([b0 - 3, bot + 17], [-8, -3.4])])} fill="#ff3b2f"/>
      ${quad([...[[b0 - 3, bot + 17], [b0 - 3, bot + 27]].map((p) => add(p, [dx + 8, dy + 3.4])), ...[[b0 - 3, bot + 27], [b0 - 3, bot + 17]].map(far)])} fill="#ff3b2f"/>
      <circle cx="${b0 - 8}" cy="${bot + 22}" r="16" fill="url(#r77-tail)" class="tail-glow"/>`;

  const guard = big
    ? `<rect x="${rw + 46}" y="${bot + 14}" width="${fw - rw - 92}" height="5" rx="2" fill="#8d96a1"/><rect x="${rw + 46}" y="${bot + 26}" width="${fw - rw - 92}" height="5" rx="2" fill="#8d96a1"/>`
    : `<rect x="${rw + 44}" y="${bot + 12}" width="56" height="18" rx="4" fill="#2a2f37"/>`;
  const mudguard = `<path d="M${rw - 42} ${bot + 14}a42 42 0 0 1 84 0" fill="none" stroke="#1b1e23" stroke-width="8"/>`;

  const x0 = b0 - (deploy ? 156 : 94) + dx + 40;
  const width = c0 + 172 - x0;
  return `<svg class="truck truck-${kind}" viewBox="${x0} -56 ${width} 356" aria-hidden="true" focusable="false">
      <path class="beam" d="M${c0 + 156} 158L${c0 + 420} 226V${GROUND}H${c0 + 150}z" fill="url(#r77-beam)"/>
      <ellipse cx="${(b0 + c0 + 150) / 2}" cy="${GROUND - 1}" rx="${(c0 + 190 - b0) / 2}" ry="9" fill="#000" opacity=".55"/>
      <g class="truck-body">${cab}${box}${rear}${guard}${mudguard}${liftUp}</g>
      ${liftDown}
      ${wheel(rw, big)}${wheel(fw, false)}
      ${callouts}
    </svg>`;
}

/** An ADR orange plate and a class 3 placard, for the ADR card. */
export function adrSign() {
  return `<svg class="adr-sign" viewBox="0 0 250 120" aria-hidden="true" focusable="false">
        <rect x="6" y="18" width="120" height="90" rx="6" fill="#ff8a00" stroke="#15171b" stroke-width="7"/>
        ${placard(190, 62, 52)}
      </svg>`;
}

// ---------------------------------------------------------------- tail lift drawing

const drum = (x) => `<g transform="translate(${x} 0)">
            <rect x="0" y="-68" width="42" height="60" rx="4" fill="#2f6fae"/>
            <rect x="0" y="-68" width="10" height="60" rx="4" fill="#4a8bcb"/>
            <path d="M0-49h42M0-28h42" stroke="#1d4f82" stroke-width="2.500"/>
            <rect x="-1" y="-70" width="44" height="5" rx="2" fill="#1d4f82"/>
            <g transform="translate(21 -38.500)">
              <path d="M0-11.500 11.500 0 0 11.500-11.500 0z" fill="#e1251b" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/>
              <path d="M0-6.300c.800 3 3.700 3.900 3.700 7.100a3.700 3.700 0 0 1-7.400 0c0-1.500.700-2.400 1.500-3.300.400 1.100 1 1.500 1.400 1.300C-1.300-3.300-.900-5 0-6.300z" fill="#fff"/>
            </g>
          </g>`;

// Width of a call-out label, from its text (condensed capitals, about 11.5 px each).
const wide = (text) => Math.round(text.length * 11.5 + 26);

/** Tail lift raising a pallet of ADR drums into the vehicle. `t` supplies the labels. */
export function liftScene(t) {
  const s = t.lift;
  return `<svg class="lift-scene" viewBox="34 30 600 342" role="img" aria-label="${s.alt.replace(/"/g, '&quot;')}" focusable="false">
        <defs>
          <linearGradient id="ls-floor" x1="0" x2="1"><stop offset="0" stop-color="#f7b516" stop-opacity="0"/><stop offset=".25" stop-color="#f7b516"/><stop offset=".8" stop-color="#f7b516"/><stop offset="1" stop-color="#f7b516" stop-opacity="0"/></linearGradient>
          <pattern id="ls-haz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#f7b516"/><rect width="6" height="12" fill="#15171b"/></pattern>
        </defs>

        <!-- road -->
        <path d="M34 322h600" stroke="#343a45" stroke-width="2"/>
        <path d="M330 346h290" stroke="url(#ls-floor)" stroke-width="3" stroke-dasharray="34 22" opacity=".55"/>

        <!-- the load: slides onto the platform, rides up, rolls into the vehicle -->
        <g class="ls-cargo">
          <g transform="translate(154 262)">
            ${drum(4)}
            ${drum(50)}
            <rect x="0" y="-8" width="96" height="4" fill="#c79a5b"/>
            <path d="M2-4h15v4H2zM40.500-4h15v4h-15zM79-4h15v4H79z" fill="#a67c43"/>
          </g>
        </g>

        <!-- platform of the tail lift -->
        <g class="ls-platform">
          <rect x="150" y="262" width="104" height="7" rx="1.500" fill="#d5d9df"/>
          <rect x="150" y="262" width="22" height="7" rx="1.500" fill="url(#ls-haz)"/>
          <rect x="246" y="250" width="8" height="19" fill="#8f98a3"/>
        </g>

        <!-- vehicle -->
        <rect x="246" y="118" width="10" height="200" rx="2" fill="#565e69"/>
        <rect x="254" y="262" width="356" height="16" rx="3" fill="#20242b"/>
        <path d="M252 104h270a6 6 0 0 1 6 6v152H252z" fill="#f26a1b"/>
        <path d="M252 104h270a6 6 0 0 1 6 6v8H252z" fill="#d85a12"/>
        <path d="M252 104v158" stroke="#b9480a" stroke-width="4"/>
        <text x="392" y="196" text-anchor="middle" class="ls-brand">road77.eu</text>
        <text x="392" y="217" text-anchor="middle" class="ls-brand-sub">TRANSPORT EXPRESS INTERNAȚIONAL</text>
        <!-- ADR placards on the body -->
        <g transform="translate(288 150)">
          <path d="M0-19 19 0 0 19-19 0z" fill="#e1251b" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/>
          <path d="M0-10.500c1.300 4.900 6.100 6.400 6.100 11.700a6.100 6.100 0 0 1-12.200 0c0-2.400 1.100-4 2.500-5.500.600 1.900 1.700 2.500 2.300 2.100C-2.100-5.500-1.500-8.400 0-10.500z" fill="#fff"/>
        </g>
        <rect x="266" y="232" width="44" height="20" rx="2" fill="#ff8a00" stroke="#15171b" stroke-width="2.500"/>
        <path d="M266 242h44" stroke="#15171b" stroke-width="2"/>
        <!-- cab -->
        <path d="M528 278V152a8 8 0 0 1 8-8h30c5 0 9 2 12 6l26 38c4 6 6 12 6 19v71z" fill="#2c313a"/>
        <path d="M542 156h24l28 40h-52z" fill="#8fa6bd"/>
        <path d="M542 156h8l16 40h-24z" fill="#a9bdd0"/>
        <rect x="540" y="208" width="14" height="4" rx="2" fill="#8f98a3"/>
        <rect x="598" y="226" width="12" height="9" rx="2" fill="#ffd772"/>
        <rect x="596" y="262" width="20" height="14" rx="3" fill="#15171b"/>
        <!-- wheels -->
        <g fill="#15171b"><circle cx="314" cy="292" r="29"/><circle cx="556" cy="292" r="29"/></g>
        <g fill="#8f98a3"><circle cx="314" cy="292" r="12"/><circle cx="556" cy="292" r="12"/></g>
        <g fill="#15171b"><circle cx="314" cy="292" r="4"/><circle cx="556" cy="292" r="4"/></g>

        <!-- call-outs: one on the ADR placard, one on the lift column -->
        <g class="ls-note">
          <path d="M288 130V78" fill="none" stroke="#f7b516" stroke-width="2"/>
          <rect x="262" y="46" width="${wide(s.adr)}" height="32" rx="5" fill="#f7b516"/>
          <text x="275" y="69" class="ls-label">${s.adr}</text>
        </g>
        <g class="ls-note">
          <path d="M251 320v14" fill="none" stroke="#f7b516" stroke-width="2"/>
          <rect x="${300 - wide(s.lift)}" y="334" width="${wide(s.lift)}" height="32" rx="5" fill="#f7b516"/>
          <text x="${313 - wide(s.lift)}" y="357" class="ls-label">${s.lift}</text>
        </g>
      </svg>`;
}
