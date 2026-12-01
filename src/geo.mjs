// The map projection, shared by tools/map.mjs (which draws the map) and src/scenes.mjs
// (which places the cities and routes on it), so the two always line up.
//
// Lambert azimuthal equal-area, centred on 10°E 52°N: the projection the EU uses for
// maps of Europe (EPSG:3035). Output is in the map's own units, a 1920 x 1000 box.

export const W = 1920;
export const H = 1000;

const RAD = Math.PI / 180;
const LON0 = 10 * RAD;
const LAT0 = 52 * RAD;

// Scale and offset, chosen so that 61°N..35°N fill the band y 40..720 (the road with
// the trucks sits below it) and Lisbon lands a little left of the middle, leaving the
// Atlantic on the left free for the headline.
const SCALE = 1502.5;
const CX = 1318;
const CY = 275.8;

/** [lon, lat] in degrees -> [x, y] in map units. */
export function project([lon, lat]) {
  const l = lon * RAD - LON0;
  const p = lat * RAD;
  const k = Math.sqrt(2 / (1 + Math.sin(LAT0) * Math.sin(p) + Math.cos(LAT0) * Math.cos(p) * Math.cos(l)));
  const x = k * Math.cos(p) * Math.sin(l);
  const y = k * (Math.cos(LAT0) * Math.sin(p) - Math.sin(LAT0) * Math.cos(p) * Math.cos(l));
  return [CX + SCALE * x, CY - SCALE * y];
}
