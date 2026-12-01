// Draws the map of Europe behind the hero: src/assets/img/europe-map.svg
//
// Run from the repo root:  node tools/map.mjs
// Needs Node 18 or newer and, the first time, an internet connection: the map data
// (Natural Earth, public domain, naturalearthdata.com) is downloaded once into
// design/geo/ (git-ignored) and reused after that.
//
// The map has no text on it, so one file serves all three languages. Names of
// countries, seas and cities are drawn on top of it by src/scenes.mjs, which uses the
// same projection (src/geo.mjs).

import { existsSync } from 'node:fs';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { H, W, project } from '../src/geo.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const cache = join(root, 'design', 'geo');
const out = join(root, 'src', 'assets', 'img', 'europe-map.svg');
const SOURCE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';

async function load(name) {
  const file = join(cache, `${name}.geojson`);
  if (!existsSync(file)) {
    await mkdir(cache, { recursive: true });
    process.stdout.write(`downloading ${name} ... `);
    const res = await fetch(`${SOURCE}${name}.geojson`);
    if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log('done');
  }
  return JSON.parse(await readFile(file, 'utf8')).features;
}

// ---------------------------------------------------------------- geometry helpers

// Area around Europe that is worth projecting at all (degrees), and the drawing area
// (map units) with a margin, so clipped edges never show.
const GEO_BOX = [-60, 20, 75, 80];
const PAD = 12;
const BOX = [-PAD, -PAD, W + PAD, H + PAD];

/** Sutherland-Hodgman: clip a closed ring to an axis-aligned box. */
function clipRing(ring, [x0, y0, x1, y1]) {
  const edges = [
    (p) => p[0] >= x0, (a, b) => { const t = (x0 - a[0]) / (b[0] - a[0]); return [x0, a[1] + t * (b[1] - a[1])]; },
    (p) => p[0] <= x1, (a, b) => { const t = (x1 - a[0]) / (b[0] - a[0]); return [x1, a[1] + t * (b[1] - a[1])]; },
    (p) => p[1] >= y0, (a, b) => { const t = (y0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), y0]; },
    (p) => p[1] <= y1, (a, b) => { const t = (y1 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), y1]; },
  ];
  let pts = ring;
  for (let e = 0; e < edges.length && pts.length; e += 2) {
    const inside = edges[e];
    const cross = edges[e + 1];
    const res = [];
    for (let i = 0; i < pts.length; i++) {
      const cur = pts[i];
      const prev = pts[(i + pts.length - 1) % pts.length];
      if (inside(cur)) {
        if (!inside(prev)) res.push(cross(prev, cur));
        res.push(cur);
      } else if (inside(prev)) {
        res.push(cross(prev, cur));
      }
    }
    pts = res;
  }
  return pts;
}

/** Liang-Barsky: clip an open line to a box. Returns the pieces that are inside. */
function clipLine(line, [x0, y0, x1, y1]) {
  const pieces = [];
  let cur = null;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1];
    const [bx, by] = line[i];
    const dx = bx - ax;
    const dy = by - ay;
    let t0 = 0;
    let t1 = 1;
    let keep = true;
    for (const [p, q] of [[-dx, ax - x0], [dx, x1 - ax], [-dy, ay - y0], [dy, y1 - ay]]) {
      if (p === 0) {
        if (q < 0) keep = false;
      } else {
        const r = q / p;
        if (p < 0) { if (r > t1) keep = false; else if (r > t0) t0 = r; }
        else { if (r < t0) keep = false; else if (r < t1) t1 = r; }
      }
    }
    if (!keep) { cur = null; continue; }
    const a = [ax + t0 * dx, ay + t0 * dy];
    const b = [ax + t1 * dx, ay + t1 * dy];
    if (!cur || t0 > 0) { cur = [a]; pieces.push(cur); }
    cur.push(b);
    if (t1 < 1) cur = null;
  }
  return pieces;
}

/** Douglas-Peucker simplification, tolerance in map units. */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  const tol2 = tol * tol;
  while (stack.length) {
    const [s, e] = stack.pop();
    const [ax, ay] = pts[s];
    const [bx, by] = pts[e];
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy;
    let max = 0;
    let idx = -1;
    for (let i = s + 1; i < e; i++) {
      const [px, py] = pts[i];
      let d2;
      if (len2 === 0) d2 = (px - ax) ** 2 + (py - ay) ** 2;
      else {
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
        d2 = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2;
      }
      if (d2 > max) { max = d2; idx = i; }
    }
    if (max > tol2) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

const area = (ring) => {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a / 2);
};

// Long edges are split before projecting, so straight lines in degrees bend properly.
function densify(pts, step = 1) {
  const res = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const n = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / step);
    for (let j = 1; j <= n; j++) res.push([ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n]);
  }
  return res;
}

// Path data with relative steps rounded to 0.1, computed from rounded absolute points
// so the rounding never drifts.
function pathData(pts, closed) {
  const r = (v) => Math.round(v * 10) / 10;
  const n = (v) => String(v).replace(/^(-?)0\./, '$1.');
  let px = r(pts[0][0]);
  let py = r(pts[0][1]);
  let steps = '';
  for (let i = 1; i < pts.length; i++) {
    const x = r(pts[i][0]);
    const y = r(pts[i][1]);
    const dx = r(x - px);
    const dy = r(y - py);
    if (dx === 0 && dy === 0) continue;
    for (const s of [n(dx), n(dy)]) steps += steps === '' || s.startsWith('-') ? s : ` ${s}`;
    px = x;
    py = y;
  }
  const d = `M${n(r(pts[0][0]))} ${n(r(pts[0][1]))}${steps ? `l${steps}` : ''}`;
  return closed ? `${d}z` : d;
}

// ---------------------------------------------------------------- layers

function polygons(features, { tol = 0.7, minArea = 3, filter = () => true } = {}) {
  const groups = new Map();
  for (const f of features) {
    if (!f.geometry || !filter(f)) continue;
    const g = f.geometry;
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    const parts = [];
    for (const poly of polys) {
      for (const ring of poly) {
        let pts = clipRing(ring.slice(0, -1), GEO_BOX);
        if (pts.length < 3) continue;
        pts = clipRing(densify(pts).map(project), BOX);
        if (pts.length < 3 || area(pts) < minArea) continue;
        pts = simplify([...pts, pts[0]], tol).slice(0, -1);
        if (pts.length < 3) continue;
        parts.push(pathData(pts, true));
      }
    }
    if (parts.length) groups.set(f, parts.join(''));
  }
  return groups;
}

function lines(features, { tol = 0.7, minLen = 2, filter = () => true } = {}) {
  const parts = [];
  for (const f of features) {
    if (!f.geometry || !filter(f)) continue;
    const g = f.geometry;
    const ls = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
    for (const l of ls) {
      for (const geo of clipLine(l, GEO_BOX)) {
        for (let pts of clipLine(densify(geo).map(project), BOX)) {
          pts = simplify(pts, tol);
          let len = 0;
          for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          if (pts.length >= 2 && len >= minLen) parts.push(pathData(pts, false));
        }
      }
    }
  }
  return parts.join('');
}

function graticule() {
  const parts = [];
  for (let lon = -60; lon <= 70; lon += 10) {
    const pts = [];
    for (let lat = 20; lat <= 80; lat += 1) pts.push([lon, lat]);
    for (const p of clipLine(pts.map(project), BOX)) parts.push(pathData(p, false));
  }
  for (let lat = 30; lat <= 70; lat += 10) {
    const pts = [];
    for (let lon = -60; lon <= 75; lon += 1) pts.push([lon, lat]);
    for (const p of clipLine(pts.map(project), BOX)) parts.push(pathData(p, false));
  }
  return parts.join('');
}

// ---------------------------------------------------------------- build

// Countries along the main UK - Spain route get a slightly warmer land colour.
const ROUTE_COUNTRIES = new Set(['GBR', 'FRA', 'ESP', 'PRT']);
const iso = (f) => (f.properties.ADM0_A3 || f.properties.ISO_A3 || '').toUpperCase();

const [countries, coast, borders, lakes, rivers, roads] = await Promise.all([
  load('ne_50m_admin_0_countries'),
  load('ne_50m_coastline'),
  load('ne_50m_admin_0_boundary_lines_land'),
  load('ne_50m_lakes'),
  load('ne_50m_rivers_lake_centerlines'),
  load('ne_10m_roads'),
]);

// Europe is the subject; the land around it (Africa, Asia) is drawn darker.
const land = polygons(countries);
const landEurope = [];
const landRoute = [];
const landOther = [];
for (const [f, d] of land) {
  if (ROUTE_COUNTRIES.has(iso(f))) landRoute.push(d);
  else if (f.properties.CONTINENT === 'Europe') landEurope.push(d);
  else landOther.push(d);
}

const lakeD = [...polygons(lakes, { minArea: 6, filter: (f) => (f.properties.scalerank ?? 9) <= 4 }).values()].join('');
const riverD = lines(rivers, { tol: 0.9, minLen: 12, filter: (f) => (f.properties.scalerank ?? 9) <= 5 && f.properties.featurecla !== 'Lake Centerline' });
const coastD = lines(coast, { tol: 0.6, minLen: 1 });
const borderD = lines(borders, { tol: 0.7, minLen: 1 });

const inEurope = (f) => {
  const p = f.properties;
  return p.continent === 'Europe' && p.type !== 'Ferry Route';
};
const majorD = lines(roads, { tol: 1, minLen: 6, filter: (f) => inEurope(f) && f.properties.type === 'Major Highway' });
const minorD = lines(roads, { tol: 1.2, minLen: 10, filter: (f) => inEurope(f) && f.properties.type === 'Secondary Highway' && (f.properties.scalerank ?? 99) <= 6 });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<!-- Map data: Natural Earth (public domain). Drawn by tools/map.mjs, do not edit by hand. -->
<defs>
<radialGradient id="s" cx="1250" cy="380" r="950" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0f151e"/><stop offset=".6" stop-color="#0a0d13"/><stop offset="1" stop-color="#06080b"/></radialGradient>
<path id="c" d="${coastD}"/>
</defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
<path d="${graticule()}" fill="none" stroke="#172030" stroke-width=".8"/>
<g fill="none" stroke-linejoin="round" stroke="#2f4a66">
<use href="#c" stroke-opacity=".22" stroke-width="9"/>
<use href="#c" stroke-opacity=".4" stroke-width="3.5"/>
</g>
<path d="${landOther.join('')}" fill="#161a21"/>
<path d="${landEurope.join('')}" fill="#1f252f"/>
<path d="${landRoute.join('')}" fill="#2b2922"/>
<path d="${lakeD}" fill="#0d1219"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="${riverD}" stroke="#25405c" stroke-opacity=".7" stroke-width=".8"/>
<path d="${minorD}" stroke="#f26a1b" stroke-opacity=".08" stroke-width=".8"/>
<path d="${majorD}" stroke="#f26a1b" stroke-opacity=".2" stroke-width="1"/>
<path d="${borderD}" stroke="#4a5466" stroke-width=".9" stroke-dasharray="4 2.5"/>
<use href="#c" stroke="#4f627a" stroke-width="1"/>
</g>
</svg>
`;

await writeFile(out, svg);
const size = (await stat(out)).size;
console.log(`europe-map.svg  ${(size / 1024).toFixed(1)} KB`);
