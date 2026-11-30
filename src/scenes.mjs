// Animated pieces of the home page:
//   heroFx()    - the layer over the hero picture (pulsing pins, light streaks, depot markers)
//   liftScene() - the drawing of a tail lift loading ADR drums
// All motion is in CSS (src/assets/css/style.css). This file only places the elements.

// The hero picture is 2048 x 870. Every position below is in those pixels, and is
// turned into percentages, so the layer stays glued to the picture at any size.
const W = 2048;
const H = 870;
const pct = (v, of) => `${((v / of) * 100).toFixed(3).replace(/\.?0+$/, '')}%`;

// Where each pin of the picture touches the map.
const PINS = [
  [221, 438], // Lisbon
  [318, 376], // Porto
  [488, 409], // Madrid
  [652, 136], // Dublin
  [726, 93], // Glasgow
  [763, 60], // Aberdeen
  [797, 81], // Liverpool
  [765, 163], // Cardiff
  [803, 170], // Luton
  [954, 183], // Rotterdam
  [942, 205], // Ghent
  [862, 253], // Paris
  [928, 319], // Lyon
  [928, 373], // Marseille
  [1072, 346], // Turin
  [1096, 326], // Bologna
  [1132, 161], // Hamburg
  [1037, 200], // Wuppertal
  [1061, 271], // Karlsruhe
  [1184, 245], // Nuremberg
  [1152, 36], // Oslo
  [1178, 77], // Gothenburg
  [1203, 118], // Copenhagen
  [1330, 44], // Stockholm
  [1766, 345], // Bucharest
  [1696, 391], // Sofia
  [1706, 492], // Lefkada
  [1714, 523], // Zakynthos
];

// Depots get a stronger, yellow pulse and a tag. Burgos is already in the picture;
// Brașov is not, so its pin and name are drawn here.
const BURGOS = [498, 368];
const BRASOV = [1741, 312];

// Light streaks on the road. The road's lines all run out of one point at the far
// left of the picture (the vanishing point), so a streak is defined by its slope `k`
// from that point and by the stretch of the picture it crosses: its tail travels from
// x = `from` to x = `to`, and the streak itself is `len` long.
const VANISH = [-209, 659];
const ROAD = [
  { k: 0.07, from: 945, to: 2120, len: 300, time: 2.6, delay: 0, tone: 'hot' },
  { k: 0.07, from: 945, to: 2120, len: 210, time: 2.6, delay: 1.5, tone: 'amber' },
  { k: 0.086, from: 945, to: 2120, len: 380, time: 3.3, delay: 0.7, tone: 'red' },
  { k: 0.1, from: 945, to: 2000, len: 280, time: 2.9, delay: 2.2, tone: 'amber' },
  { k: 0.17, from: -90, to: 1060, len: 340, time: 2.4, delay: 0.4, tone: 'hot' },
  { k: 0.17, from: -90, to: 1060, len: 230, time: 2.4, delay: 1.7, tone: 'red' },
  { k: 0.205, from: -90, to: 880, len: 380, time: 2.1, delay: 1.1, tone: 'amber' },
  // behind the white van: these run up to its tail (x 320) and fade there
  { k: 0.024, from: -90, to: 140, len: 180, time: 1.7, delay: 0.2, tone: 'hot', flat: true },
  { k: -0.03, from: -90, to: 180, len: 140, time: 1.7, delay: 1.1, tone: 'amber', flat: true },
];

// The curved trail behind the small truck, top right: part of a circle.
const ARC = { cx: 1426, cy: -871, r: 1083, start: 52.5, end: 74.5 };
const ARCS = [
  { dr: 0, len: 190, time: 2.3, delay: 0, tone: 'hot' },
  { dr: -13, len: 140, time: 2.3, delay: 0.9, tone: 'amber' },
  { dr: 12, len: 230, time: 2.8, delay: 1.6, tone: 'red' },
];

function roadStreak(s) {
  const y = (x) => VANISH[1] + s.k * (x - VANISH[0]);
  const run = Math.hypot(s.to - s.from, y(s.to) - y(s.from));
  const angle = (Math.atan(s.k) * 180) / Math.PI;
  const style = [
    `left:${pct(s.from, W)}`,
    `top:${pct(y(s.from), H)}`,
    `width:${pct(s.len, W)}`,
    `--a:${angle.toFixed(2)}deg`,
    `--d:${((run / s.len) * 100).toFixed(0)}%`,
    `--t:${s.time}s`,
    `--dl:${-s.delay}s`,
  ].join(';');
  return `<i class="streak streak-${s.tone}${s.flat ? ' streak-flat' : ''}" style="${style}"></i>`;
}

function arcStreak(s) {
  const r = ARC.r + s.dr;
  const style = [
    `left:${pct(ARC.cx, W)}`,
    `top:${pct(ARC.cy - s.len, H)}`,
    `width:${pct(r, W)}`,
    `height:${pct(s.len, H)}`,
    `--a0:${ARC.start}deg`,
    `--a1:${ARC.end}deg`,
    `--t:${s.time}s`,
    `--dl:${-s.delay}s`,
  ].join(';');
  return `<i class="arc arc-${s.tone}" style="${style}"></i>`;
}

const ping = ([x, y], i, cls = '') =>
  `<i class="ping${cls}" style="left:${pct(x, W)};top:${pct(y, H)};--dl:${(-((i * 0.47) % 3)).toFixed(2)}s"></i>`;

// A pin in the style of the ones painted into the picture, with its point at 0,0.
const PIN_SHAPE =
  '<path d="M0 0C-2.500-7-10-11.500-10-19a10 10 0 1 1 20 0C10-11.500 2.500-7 0 0z" fill="#e9722a"/><circle cy="-19" r="4.200" fill="#a94d1c"/><circle r="2.300" fill="#fff"/>';

const tag = (x, y, text) => {
  const w = Math.round(text.length * 10.2 + 18);
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="24" rx="4" fill="#f7b516"/><text x="${w / 2}" y="18" text-anchor="middle" class="fx-tag">${text}</text></g>`;
};

/** The animated layer that sits on top of the hero picture. Purely decorative. */
export function heroFx(t) {
  const depot = t.coverage.depotTag.toUpperCase();
  return `<div class="hero-fx" aria-hidden="true">
        <div class="streaks">
          ${ROAD.map(roadStreak).join('\n          ')}
          ${ARCS.map(arcStreak).join('\n          ')}
        </div>
        ${PINS.map((p, i) => ping(p, i)).join('')}
        ${ping(BURGOS, 2, ' ping-depot')}${ping(BRASOV, 5, ' ping-depot')}
        <svg class="fx-labels" viewBox="0 0 ${W} ${H}" focusable="false">
          ${tag(516, 313, depot)}
          <g transform="translate(${BRASOV[0]} ${BRASOV[1]})">${PIN_SHAPE}</g>
          <text x="${BRASOV[0] + 24}" y="${BRASOV[1] - 4}" class="fx-city">BRAȘOV</text>
          ${tag(BRASOV[0] + 24, BRASOV[1] - 60, depot)}
        </svg>
      </div>`;
}

// ---------------------------------------------------------------------------------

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
