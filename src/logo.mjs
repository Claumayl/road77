// The Road77 shield, drawn as vector shapes (no fonts, no image files).
// The outline, the digits and the letters were traced from the company's logo artwork.

const YELLOW = '#f7b516';
const BLACK = '#111';

// Outer outline of the shield, in a 120 x 123.5 box.
const SHIELD =
  'M60 6C60.47 6.3 61.47 7.07 62.83 7.82C64.18 8.58 66.36 9.82 68.12 10.51C69.87 11.21 71.52 11.7 73.33 12C75.14 12.31 76.8 12.66 78.97 12.33C81.14 12 84.15 11.09 86.36 10.02C88.57 8.94 91.27 6.58 92.25 5.89L112.21 27.85C111 29.68 106.41 35.98 104.94 38.85C103.47 41.73 103.68 43.21 103.41 45.09C103.15 46.97 103.19 48.53 103.35 50.14C103.5 51.74 103.87 53.2 104.32 54.73C104.78 56.26 105.42 57.75 106.06 59.34C106.71 60.93 107.52 62.55 108.18 64.28C108.85 66 109.52 67.8 110.06 69.68C110.61 71.56 111.2 73.56 111.44 75.53C111.67 77.5 111.66 79.53 111.46 81.51C111.27 83.48 110.85 85.46 110.29 87.37C109.72 89.28 109 91.2 108.07 92.96C107.13 94.73 106 96.44 104.69 97.94C103.37 99.43 101.78 100.74 100.17 101.92C98.57 103.1 96.85 104.19 95.05 105.03C93.24 105.86 91.24 106.41 89.34 106.93C87.45 107.46 85.53 107.84 83.66 108.19C81.8 108.55 79.95 108.76 78.16 109.07C76.38 109.38 74.65 109.6 72.94 110.05C71.23 110.49 69.62 111 67.92 111.75C66.22 112.5 64.09 113.59 62.77 114.55C61.45 115.51 60.46 117.01 60 117.5C59.54 117.01 58.55 115.51 57.23 114.55C55.91 113.59 53.78 112.5 52.08 111.75C50.38 111 48.77 110.49 47.06 110.05C45.35 109.6 43.62 109.38 41.84 109.07C40.05 108.76 38.2 108.55 36.34 108.19C34.47 107.84 32.55 107.46 30.66 106.93C28.76 106.41 26.76 105.86 24.95 105.03C23.15 104.19 21.43 103.1 19.83 101.92C18.22 100.74 16.63 99.43 15.31 97.94C14 96.44 12.87 94.73 11.93 92.96C11 91.2 10.28 89.28 9.71 87.37C9.15 85.46 8.73 83.48 8.54 81.51C8.34 79.53 8.33 77.5 8.56 75.53C8.8 73.56 9.39 71.56 9.94 69.68C10.48 67.8 11.15 66 11.82 64.28C12.48 62.55 13.29 60.93 13.94 59.34C14.58 57.75 15.22 56.26 15.68 54.73C16.13 53.2 16.5 51.74 16.65 50.14C16.81 48.53 16.85 46.97 16.59 45.09C16.32 43.21 16.53 41.73 15.06 38.85C13.59 35.98 9 29.68 7.79 27.85L27.75 5.89C28.73 6.58 31.43 8.94 33.64 10.02C35.85 11.09 38.86 12 41.03 12.33C43.2 12.66 44.86 12.31 46.67 12C48.48 11.7 50.13 11.21 51.88 10.51C53.64 9.82 55.82 8.58 57.17 7.82C58.53 7.07 59.53 6.3 60 6Z';
const SEVENS =
  'M29.38 46L58.12 46L58.12 51.5L44.5 85.25L35.75 85.25L48.67 53.25L36.62 53.25L36.62 59.75L29.38 59.75ZM60.88 46L89.62 46L89.62 51.5L76 85.25L67.25 85.25L80.17 53.25L68.12 53.25L68.12 59.75L60.88 59.75Z';

// "ROAD" and "INTERNATIONAL": letters drawn as strokes, the two A's as filled shapes.
const ROAD_STROKE =
  'M31.44 35.75V23.31H36.54a3.52 3.52 0 0 1 0 7.05H31.44M35.75 30.36L41.23 37.31M44.94 28.75a6.06 5.44 0 1 0 12.12 0a6.06 5.44 0 1 0 -12.12 0ZM77.44 23.31H82.88a5.44 5.44 0 0 1 0 10.88H77.44Z';
const ROAD_FILL = 'M59.12 35.75L65 21.75L68.5 21.75L74.38 35.75L70.88 35.75L69.64 32.81L63.86 32.81L62.62 35.75ZM64.97 30.15L66.75 25.92L68.53 30.15Z';
const INTL_STROKE =
  'M29.48 89.38V94.38M31.96 95.55V89.26L35.29 94.49V88.2M36.62 89.96H40.88M38.75 89.38V94.38M45.38 89.96H42.21V93.79H45.38M42.21 91.88H44.92M47.21 94.38V89.96H49.04a1.24 1.24 0 0 1 0 2.49H47.21M48.75 92.45L50.73 94.96M52.71 95.55V89.26L56.04 94.49V88.2M62.88 89.96H67.12M65 89.38V94.38M68.47 89.38V94.38M70.71 91.88a2.04 1.91 0 1 0 4.08 0a2.04 1.91 0 1 0 -4.08 0ZM77.21 95.55V89.26L80.54 94.49V88.2M88.71 89.38V93.79H91.62';
const INTL_FILL =
  'M57.38 94.38L59.35 89.38L60.65 89.38L62.62 94.38L61.38 94.38L60.96 93.33L59.04 93.33L58.62 94.38ZM59.41 92.38L60 90.89L60.58 92.38ZM82.12 94.38L84.1 89.38L85.4 89.38L87.38 94.38L86.12 94.38L85.71 93.33L83.79 93.33L83.38 94.38ZM84.17 92.38L84.75 90.89L85.33 92.38Z';

// Yellow field with the double black outline: three strokes clipped to the shield.
// `p` is the id of the shield path, defined once per drawing and reused.
const body = (p, extra = '') => `<g clip-path="url(#${p}c)">
    <use href="#${p}" fill="${YELLOW}"/>${extra}
    <use href="#${p}" fill="none" stroke="${BLACK}" stroke-width="18"/>
    <use href="#${p}" fill="none" stroke="${YELLOW}" stroke-width="10.5"/>
    <use href="#${p}" fill="none" stroke="${BLACK}" stroke-width="4.25"/>
  </g>`;

let count = 0;

/** The full logo, inlined in the page. Each copy gets its own ids.
 *  `attrs` places it inside another drawing, e.g. 'x="10" y="20" width="40" height="41"'. */
export function logo(cls = 'logo-mark', attrs = '') {
  const p = `r77-${++count}`;
  return `
<svg class="${cls}" viewBox="0 0 120 123.5"${attrs ? ` ${attrs}` : ''} aria-hidden="true" focusable="false">
  <defs>
    <path id="${p}" d="${SHIELD}"/>
    <clipPath id="${p}c"><use href="#${p}"/></clipPath>
    <clipPath id="${p}r"><rect x="25.88" y="21.75" width="70" height="14"/></clipPath>
    <clipPath id="${p}i"><rect x="25.88" y="89.38" width="70" height="5"/></clipPath>
  </defs>
  <use href="#${p}" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  ${body(p, `
    <path d="M15.88 40.19H104.12" stroke="${BLACK}" stroke-width="3.38"/>`)}
  <g clip-path="url(#${p}r)">
    <path d="${ROAD_STROKE}" fill="none" stroke="${BLACK}" stroke-width="3.12" stroke-miterlimit="10"/>
    <path d="${ROAD_FILL}" fill="${BLACK}" fill-rule="evenodd"/>
  </g>
  <g clip-path="url(#${p}i)">
    <path d="${INTL_STROKE}" fill="none" stroke="${BLACK}" stroke-width="1.18" stroke-miterlimit="10"/>
    <path d="${INTL_FILL}" fill="${BLACK}" fill-rule="evenodd"/>
  </g>
  <path d="${SEVENS}" fill="${BLACK}"/>
</svg>`;
}

/** Simplified mark for the browser tab and app icons: the shield and a large 77, no lettering. */
export const iconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 123.5">
  <defs>
    <path id="s" d="${SHIELD}"/>
    <clipPath id="c"><use href="#s"/></clipPath>
  </defs>
  <use href="#s" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <g clip-path="url(#c)">
    <use href="#s" fill="${YELLOW}"/>
    <use href="#s" fill="none" stroke="${BLACK}" stroke-width="13"/>
  </g>
  <path d="${SEVENS}" fill="${BLACK}" transform="translate(59.5 64.5) scale(1.06) translate(-59.5 -65.6)"/>
</svg>
`;
