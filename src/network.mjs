// The Road77 network: where the cities are, which ones are depots, the routes between
// them and how they are grouped on the page. Names are not here; each language file
// in src/content/ has them under `cityNames` and `regionNames`, keyed by the ids below.
//
// To add a city: give it an id and its coordinates in CITIES, add the id to a region
// in REGIONS (and to a route if it should be joined up on the map), then add its name
// to `cityNames` in every language file.

// [longitude, latitude], ISO country code, and where its name goes on the map:
// `lab` = [dx, dy, anchor] in map units from the dot (anchor: s = start, e = end, m = middle).
// `minor` names are left out on small screens. Depots show their name in their yellow tag
// instead (placed in src/scenes.mjs), so their `lab` is not used.
export const CITIES = {
  aberdeen: { at: [-2.094, 57.149], cc: 'GB', lab: [10, 5, 's'] },
  glasgow: { at: [-4.251, 55.864], cc: 'GB', lab: [-10, 2, 'e'] },
  liverpool: { at: [-2.983, 53.408], cc: 'GB', lab: [-10, 10, 'e'], minor: true },
  cardiff: { at: [-3.179, 51.481], cc: 'GB', lab: [-10, 6, 'e'], minor: true },
  luton: { at: [-0.42, 51.879], cc: 'GB', lab: [0, 0, 's'] },
  dublin: { at: [-6.26, 53.35], cc: 'IE', lab: [-10, -6, 'e'] },
  oslo: { at: [10.752, 59.913], cc: 'NO', lab: [-10, 2, 'e'] },
  stockholm: { at: [18.069, 59.329], cc: 'SE', lab: [10, 5, 's'] },
  gothenburg: { at: [11.975, 57.709], cc: 'SE', lab: [-10, 4, 'e'], minor: true },
  copenhagen: { at: [12.568, 55.676], cc: 'DK', lab: [10, 5, 's'] },
  rotterdam: { at: [4.478, 51.924], cc: 'NL', lab: [10, -3, 's'] },
  ghent: { at: [3.725, 51.054], cc: 'BE', lab: [8, 16, 's'], minor: true },
  hamburg: { at: [9.993, 53.551], cc: 'DE', lab: [10, 5, 's'] },
  wuppertal: { at: [7.15, 51.256], cc: 'DE', lab: [10, 7, 's'], minor: true },
  karlsruhe: { at: [8.404, 49.007], cc: 'DE', lab: [8, 16, 's'], minor: true },
  nuremberg: { at: [11.077, 49.452], cc: 'DE', lab: [8, -8, 's'], minor: true },
  paris: { at: [2.352, 48.857], cc: 'FR', lab: [10, -2, 's'] },
  lyon: { at: [4.836, 45.764], cc: 'FR', lab: [10, 5, 's'] },
  marseille: { at: [5.37, 43.296], cc: 'FR', lab: [10, 5, 's'] },
  burgos: { at: [-3.7, 42.344], cc: 'ES', lab: [0, 0, 's'] },
  madrid: { at: [-3.704, 40.417], cc: 'ES', lab: [10, 15, 's'] },
  porto: { at: [-8.611, 41.15], cc: 'PT', lab: [-10, 5, 'e'] },
  lisbon: { at: [-9.139, 38.722], cc: 'PT', lab: [-10, 6, 'e'] },
  turin: { at: [7.686, 45.07], cc: 'IT', lab: [-4, 20, 'm'], minor: true },
  milan: { at: [9.19, 45.464], cc: 'IT', lab: [8, -8, 's'] },
  bologna: { at: [11.343, 44.494], cc: 'IT', lab: [10, 9, 's'], minor: true },
  brasov: { at: [25.601, 45.658], cc: 'RO', lab: [0, 0, 's'] },
  bucharest: { at: [26.103, 44.427], cc: 'RO', lab: [10, 11, 's'] },
  sofia: { at: [23.322, 42.698], cc: 'BG', lab: [-10, 5, 'e'] },
  athens: { at: [23.728, 37.984], cc: 'GR', lab: [10, 3, 's'] },
  lefkada: { at: [20.705, 38.833], cc: 'GR', lab: [-10, -2, 'e'], minor: true },
  zakynthos: { at: [20.897, 37.787], cc: 'GR', lab: [-10, 10, 'e'], minor: true },
  crete: { at: [25.134, 35.339], cc: 'GR', lab: [12, 6, 's'] },
};

// Points the routes pass through that are not cities we list (no dot, or a small one).
export const WAYPOINTS = {
  folkestone: [1.18, 51.08],
  calais: [1.858, 50.951],
  bordeaux: [-0.579, 44.838],
  irun: [-1.789, 43.338],
  vienna: [16.373, 48.208],
  budapest: [19.04, 47.498],
  patras: [21.735, 38.246],
};

export const DEPOTS = ['luton', 'burgos', 'brasov'];

// The main line: UK depot to Spain, by road through France (Channel crossing at Dover/Calais).
export const MAIN_ROUTE = ['luton', 'folkestone', 'calais', 'paris', 'bordeaux', 'irun', 'burgos', 'madrid'];

// The rest of the network, as chains of ids. `sea: true` draws a dashed sea crossing.
export const ROUTES = [
  { via: ['luton', 'cardiff'] },
  { via: ['luton', 'liverpool', 'glasgow', 'aberdeen'] },
  { via: ['liverpool', 'dublin'], sea: true },
  { via: ['burgos', 'porto', 'lisbon'] },
  { via: ['madrid', 'lisbon'] },
  { via: ['paris', 'ghent', 'rotterdam', 'hamburg', 'copenhagen', 'gothenburg', 'oslo'] },
  { via: ['copenhagen', 'stockholm'] },
  { via: ['rotterdam', 'wuppertal', 'karlsruhe', 'nuremberg'] },
  { via: ['paris', 'lyon', 'marseille'] },
  { via: ['lyon', 'turin', 'milan', 'bologna'] },
  { via: ['nuremberg', 'vienna', 'budapest', 'brasov', 'bucharest', 'sofia', 'athens'] },
  { via: ['athens', 'patras', 'lefkada'] },
  { via: ['patras', 'zakynthos'], sea: true },
  { via: ['athens', 'crete'], sea: true },
];

// How the cities are grouped in the coverage section. Names: `regionNames` in each language file.
export const REGIONS = [
  { id: 'ukie', cities: ['aberdeen', 'glasgow', 'liverpool', 'cardiff', 'luton', 'dublin'] },
  { id: 'nordic', cities: ['oslo', 'stockholm', 'gothenburg', 'copenhagen'] },
  { id: 'benelux', cities: ['rotterdam', 'ghent', 'hamburg', 'wuppertal', 'karlsruhe', 'nuremberg'] },
  { id: 'france', cities: ['paris', 'lyon', 'marseille'] },
  { id: 'iberia', cities: ['burgos', 'madrid', 'porto', 'lisbon'] },
  { id: 'italy', cities: ['turin', 'milan', 'bologna'] },
  { id: 'east', cities: ['brasov', 'bucharest', 'sofia', 'athens', 'lefkada', 'zakynthos', 'crete'] },
];

// Country and sea names on the map: [lon, lat], and an optional rotation in degrees.
// The names themselves are in each language file under `map.countries` / `map.seas`.
export const COUNTRY_LABELS = {
  FR: [4.8, 47.2],
  ES: [-4.6, 39.2],
  PT: [-8.2, 39.75, -78],
  PL: [19.3, 52.1],
  IT: [13.2, 42.4, 0],
  RO: [22.5, 47.3],
  BG: [26.2, 42.4],
  GR: [21.9, 39.65],
  NO: [8.6, 61.2],
  SE: [15.2, 61.0],
  UA: [31.0, 49.3],
  TR: [33.0, 39.2],
};
export const SEA_LABELS = {
  atlantic: [-14.5, 47.5, -12],
  med: [5.6, 38.9],
  baltic: [19.4, 56.4, -55],
  black: [34.2, 43.4],
};

export const cityCount = Object.keys(CITIES).length;
export const countryCount = new Set(Object.values(CITIES).map((c) => c.cc)).size;
