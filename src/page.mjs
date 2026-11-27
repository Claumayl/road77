// Page templates. Each function returns a complete HTML document as a string.
// Text comes from src/content/<lang>.mjs, company details from src/site.mjs.

import { site } from './site.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const SHIELD =
  'M60 3C52 11 38 15 24 9L9 21C16 33 13 45 8 56C2 74 6 92 22 102C38 110 52 116 60 127C68 116 82 110 98 102C114 92 118 74 112 56C107 45 104 33 111 21L96 9C82 15 68 11 60 3Z';
const SEVEN = '3,0 36,0 34,9 17,44 5,44 21,11 0,11';

/** The flat Road77 shield. Text uses the page fonts, so it is always inlined. */
export const logo = (cls = 'logo-mark') => `
<svg class="${cls}" viewBox="0 0 120 130" aria-hidden="true" focusable="false">
  <path d="${SHIELD}" fill="#14161a" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="${SHIELD}" transform="translate(60 65) scale(.875) translate(-60 -65)" fill="#f7b516"/>
  <path d="${SHIELD}" transform="translate(60 65) scale(.79) translate(-60 -65)" fill="none" stroke="#14161a" stroke-width="1.8"/>
  <path d="M25.5 41h69" stroke="#14161a" stroke-width="2.4"/>
  <text x="60.7" y="36.5" text-anchor="middle" font-family="'Barlow Condensed',Arial,sans-serif" font-weight="700" font-size="18" letter-spacing="1.5" fill="#14161a">ROAD</text>
  <g fill="#14161a"><polygon points="${SEVEN}" transform="translate(27 45.5) scale(.88)"/><polygon points="${SEVEN}" transform="translate(61 45.5) scale(.88)"/></g>
  <text x="60.3" y="95" text-anchor="middle" font-family="'Barlow Condensed',Arial,sans-serif" font-weight="700" font-size="6.8" letter-spacing=".5" fill="#14161a">INTERNATIONAL</text>
</svg>`;

/** Standalone favicon: shield and the two sevens only, no text (no fonts needed). */
export const faviconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130">
  <path d="${SHIELD}" fill="#14161a" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="${SHIELD}" transform="translate(60 65) scale(.875) translate(-60 -65)" fill="#f7b516"/>
  <g fill="#14161a"><polygon points="${SEVEN}" transform="translate(13 30) scale(1.25)"/><polygon points="${SEVEN}" transform="translate(60 30) scale(1.25)"/></g>
</svg>
`;

const icons = {
  van: '<path d="M2 7h11v9H2zM13 10h4.5l3.5 3.2V16h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  boxes: '<path d="M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z"/><path d="M7 13v2.5M17 13v2.5M12 3v2.5"/>',
  route: '<circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16" stroke-dasharray="2.6 2.6"/>',
  clock: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 2M9.5 2.5h5M12 2.5V6"/>',
  pin: '<path d="M12 21.5s6.5-6.1 6.5-11.2a6.5 6.5 0 1 0-13 0C5.500 15.400 12 21.500 12 21.500z"/><circle cx="12" cy="10.200" r="2.300"/>',
  phone: '<path d="M5 3.5h3.200l1.600 4.300-2.100 1.500a12 12 0 0 0 5.500 5.500l1.500-2.100 4.300 1.600V17.500a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 3 5.700a2 2 0 0 1 2-2.200z"/>',
  mail: '<path d="M3 5.500h18v13H3z"/><path d="m3.500 6 8.500 7 8.500-7"/>',
  chat: '<path d="M20.500 11.500a8.500 8.500 0 0 1-12.600 7.400L3.500 20l1.200-4.200A8.500 8.500 0 1 1 20.500 11.500z"/>',
  arrow: '<path d="M4 12h15M13.500 6.500 19 12l-5.500 5.500"/>',
};
const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;

/** URL of a language's home page, relative to the current page. */
const langHref = (code, base) =>
  code === site.languages[0] ? base || './' : `${base}${code}/`;
const absUrl = (code) =>
  code === site.languages[0] ? `${site.url}/` : `${site.url}/${code}/`;

function head(t, { base, version, robots }) {
  const img = `${site.url}/assets/img/og.jpg`;
  const alternates = site.languages
    .map((c) => `<link rel="alternate" hreflang="${c}" href="${absUrl(c)}">`)
    .join('\n  ');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/`,
    logo: `${site.url}/assets/img/icon-512.png`,
    image: img,
    foundingDate: String(site.founded),
    description: t.meta.description,
  };
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.meta.title)}</title>
  <meta name="description" content="${esc(t.meta.description)}">
  ${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${absUrl(t.code)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${absUrl(site.languages[0])}">`}
  <meta name="theme-color" content="#101216">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:title" content="${esc(t.meta.title)}">
  <meta property="og:description" content="${esc(t.meta.description)}">
  <meta property="og:url" content="${absUrl(t.code)}">
  <meta property="og:image" content="${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}favicon.ico" sizes="32x32">
  <link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">
  <link rel="preload" href="${base}assets/fonts/barlow-condensed-latin-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${base}assets/fonts/barlow-latin-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/css/style.css?v=${version}">
  ${robots ? '' : `<script type="application/ld+json">${JSON.stringify(ld)}</script>`}`;
}

function langSwitch(t, base, cls) {
  return `<ul class="${cls}" aria-label="${esc(t.language)}">
        ${site.languages
          .map((c) =>
            c === t.code
              ? `<li><a href="${langHref(c, base)}" lang="${c}" hreflang="${c}" aria-current="true">${c.toUpperCase()}</a></li>`
              : `<li><a href="${langHref(c, base)}" lang="${c}" hreflang="${c}">${c.toUpperCase()}</a></li>`
          )
          .join('\n        ')}
      </ul>`;
}

function header(t, base, home) {
  const links = [
    ['top', t.nav.home],
    ['services', t.nav.services],
    ['about', t.nav.about],
    ['coverage', t.nav.coverage],
    ['contact', t.nav.contact],
  ];
  return `<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="site-header" id="top">
  <div class="wrap header-row">
    <a class="brand" href="${home}#top" aria-label="${esc(site.name)} · ${esc(t.brandLine.join(' '))}">
      ${logo()}
      <span class="brand-text">${esc(t.brandLine[0])}<br>${esc(t.brandLine[1])}</span>
    </a>
    <nav class="nav" id="nav" aria-label="${esc(t.menu)}">
      <ul class="nav-list">
        ${links.map(([id, label]) => `<li><a href="${home}#${id}">${esc(label)}</a></li>`).join('\n        ')}
      </ul>
      ${langSwitch(t, base, 'lang')}
      <a class="btn btn-primary nav-cta" href="${home}#contact">${esc(t.nav.quote)}</a>
    </nav>
    <button class="nav-toggle" type="button" aria-controls="nav" aria-expanded="false" aria-label="${esc(t.menu)}">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>`;
}

function footer(t, base, home) {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="road-line" aria-hidden="true"></div>
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand" href="${home}#top" aria-label="${esc(site.name)}">
        ${logo()}
        <span class="brand-text">${esc(t.brandLine[0])}<br>${esc(t.brandLine[1])}</span>
      </a>
      <p>${esc(t.footer.tagline)}</p>
    </div>
    <div>
      <h2 class="footer-title">${esc(t.footer.navTitle)}</h2>
      <ul class="footer-list">
        <li><a href="${home}#services">${esc(t.nav.services)}</a></li>
        <li><a href="${home}#about">${esc(t.nav.about)}</a></li>
        <li><a href="${home}#coverage">${esc(t.nav.coverage)}</a></li>
        <li><a href="${home}#contact">${esc(t.nav.quote)}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">${esc(t.footer.contactTitle)}</h2>
      <ul class="footer-list">
        <li><a href="tel:${site.phoneRaw}">${esc(site.phone)}</a></li>
        <li><a href="mailto:${site.email}">${esc(site.email)}</a></li>
        <li><a href="https://wa.me/${site.whatsapp}" rel="noopener">${esc(t.contact.whatsapp)}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">${esc(t.footer.langTitle)}</h2>
      ${langSwitch(t, base, 'lang lang-footer')}
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${year} ${esc(site.legalName)} · CUI ${esc(site.cui)} · ${esc(site.regCom)} · ${esc(t.footer.rights)}</p>
    <a href="#top">${esc(t.footer.top)} ↑</a>
  </div>
</footer>`;
}

function quoteForm(t, base) {
  const f = t.contact.form;
  const opt = `<span class="opt">(${esc(f.optional)})</span>`;
  return `<form class="quote-form" id="quote-form" action="${base}quote.php" method="post"
        data-email="${site.email}" data-subject="${esc(f.mailSubject)}"
        data-sending="${esc(f.sending)}" data-success="${esc(f.success)}"
        data-fallback="${esc(f.fallback)}" data-error="${esc(f.error)}">
        <input type="hidden" name="lang" value="${t.code}">
        <p class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
        <div class="field">
          <label for="q-name">${esc(f.name)}</label>
          <input id="q-name" name="name" type="text" autocomplete="name" maxlength="100" required>
        </div>
        <div class="field">
          <label for="q-company">${esc(f.company)} ${opt}</label>
          <input id="q-company" name="company" type="text" autocomplete="organization" maxlength="100">
        </div>
        <div class="field">
          <label for="q-phone">${esc(f.phone)}</label>
          <input id="q-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" required>
        </div>
        <div class="field">
          <label for="q-email">${esc(f.email)} ${opt}</label>
          <input id="q-email" name="email" type="email" autocomplete="email" maxlength="120">
        </div>
        <div class="field">
          <label for="q-from">${esc(f.from)}</label>
          <input id="q-from" name="from" type="text" placeholder="${esc(f.placePh)}" maxlength="120" required>
        </div>
        <div class="field">
          <label for="q-to">${esc(f.to)}</label>
          <input id="q-to" name="to" type="text" placeholder="${esc(f.placePh)}" maxlength="120" required>
        </div>
        <div class="field field-wide">
          <label for="q-date">${esc(f.date)} ${opt}</label>
          <input id="q-date" name="date" type="date">
        </div>
        <div class="field field-wide">
          <label for="q-details">${esc(f.details)}</label>
          <textarea id="q-details" name="details" rows="4" placeholder="${esc(f.detailsPh)}" maxlength="3000" required></textarea>
        </div>
        <div class="form-foot field-wide">
          <button class="btn btn-primary" type="submit">${esc(f.submit)} ${icon('arrow')}</button>
          <p class="form-note">${esc(f.privacy)}</p>
        </div>
        <p class="form-status field-wide" role="status" aria-live="polite" hidden></p>
      </form>`;
}

export function renderHome(t, { base, version }) {
  const img = `${base}assets/img/`;
  const cities = t.coverage.regions.flatMap((r) => r.cities);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;

  return `<!doctype html>
<html lang="${t.code}">
<head>
  ${head(t, { base, version })}
</head>
<body>
${header(t, base, '')}

<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-copy">
      <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
      <h1 id="hero-title">${t.hero.title.join('<br>')}</h1>
      <p class="lead">${esc(t.hero.lead)}</p>
      <div class="actions">
        <a class="btn btn-primary btn-lg" href="#contact">${esc(t.hero.primary)} ${icon('arrow')}</a>
        <a class="btn btn-ghost btn-lg" href="tel:${site.phoneRaw}">${icon('phone')} ${esc(t.hero.secondary)}: ${esc(site.phone)}</a>
      </div>
    </div>
    <div class="hero-visual">
      <picture>
        <source media="(max-width: 640px)" srcset="${img}hero-mobile.webp" type="image/webp" width="970" height="620">
        <source srcset="${img}hero-1280.webp 1280w, ${img}hero-2048.webp 2048w" sizes="100vw" type="image/webp">
        <img src="${img}hero-1600.jpg" width="2048" height="870" alt="${esc(t.hero.imageAlt)}" fetchpriority="high">
      </picture>
    </div>
    <div class="city-strip">
      <p class="wrap"><strong>${esc(t.coverage.kicker)}:</strong> ${cities.map((c) => `<span>${esc(c)}</span>`).join(' ')}</p>
    </div>
    <dl class="wrap stats">
      ${t.stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="section" id="services" aria-labelledby="services-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.services.kicker)}</p>
        <h2 id="services-title">${esc(t.services.title)}</h2>
        <p class="lead">${esc(t.services.lead)}</p>
      </header>
      <ul class="cards">
        ${t.services.items
          .map(
            (s, i) => `<li class="card">
          <span class="card-num">0${i + 1}</span>
          ${icon(s.icon, 'icon card-icon')}
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </li>`
          )
          .join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="section story" id="about" aria-labelledby="about-title">
    <div class="wrap story-grid">
      <div class="story-side">
        <p class="kicker">${esc(t.story.kicker)}</p>
        <h2 id="about-title">${esc(t.story.title)}</h2>
        <img class="plate" src="${img}brand-band.webp" width="1580" height="620" loading="lazy" alt="${esc(t.story.imageAlt)}">
        <blockquote class="pull">
          <p>${esc(t.story.quote)}</p>
          <footer>${esc(t.story.signature)}</footer>
        </blockquote>
      </div>
      <div class="story-text">
        ${t.story.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="coverage" aria-labelledby="coverage-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.coverage.kicker)}</p>
        <h2 id="coverage-title">${esc(t.coverage.title)}</h2>
        <p class="lead">${esc(t.coverage.lead)}</p>
      </header>
      <ul class="regions">
        ${t.coverage.regions
          .map(
            (r) => `<li class="region">
          <h3>${esc(r.name)}</h3>
          <ul class="chips">${r.cities.map((c) => `<li>${icon('pin')}${esc(c)}</li>`).join('')}</ul>
        </li>`
          )
          .join('\n        ')}
        <li class="region region-other">
          <h3>${esc(t.coverage.other.title)}</h3>
          <p>${esc(t.coverage.other.text)}</p>
          <a class="btn btn-ghost" href="#contact">${esc(t.coverage.other.cta)} ${icon('arrow')}</a>
        </li>
      </ul>
    </div>
  </section>

  <section class="section steps-section" aria-labelledby="steps-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.steps.kicker)}</p>
        <h2 id="steps-title">${esc(t.steps.title)}</h2>
      </header>
      <ol class="steps">
        ${t.steps.items
          .map(
            (s, i) => `<li>
          <span class="step-num" aria-hidden="true">${i + 1}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </li>`
          )
          .join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section" id="contact" aria-labelledby="contact-title">
    <div class="wrap contact-grid">
      <div class="contact-info">
        <p class="kicker">${esc(t.contact.kicker)}</p>
        <h2 id="contact-title">${esc(t.contact.title)}</h2>
        <p class="lead">${esc(t.contact.lead)}</p>
        <ul class="contact-list">
          <li>${icon('phone')}<div><span>${esc(t.contact.phone)}</span><a href="tel:${site.phoneRaw}">${esc(site.phone)}</a></div></li>
          <li>${icon('mail')}<div><span>${esc(t.contact.email)}</span><a href="mailto:${site.email}">${esc(site.email)}</a></div></li>
        </ul>
        <a class="btn btn-ghost" href="${wa}" rel="noopener">${icon('chat')} ${esc(t.contact.whatsappCta)}</a>
      </div>
      ${quoteForm(t, base)}
    </div>
  </section>
</main>

${footer(t, base, '')}
<script src="${base}assets/js/main.js?v=${version}" defer></script>
</body>
</html>
`;
}

/** 404 page. Served from any URL depth, so every path in it is root-absolute. */
export function renderNotFound(t, { version }) {
  const base = '/';
  return `<!doctype html>
<html lang="${t.code}">
<head>
  ${head({ ...t, meta: { ...t.meta, title: `${t.notFound.title} · ${site.name}` } }, { base, version, robots: 'noindex' })}
</head>
<body>
${header(t, base, base)}
<main id="main" class="notfound">
  <div class="wrap">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1>${esc(t.notFound.title)}</h1>
    <p class="lead">${esc(t.notFound.text)}</p>
    <a class="btn btn-primary btn-lg" href="/">${esc(t.notFound.cta)} ${icon('arrow')}</a>
  </div>
</main>
${footer(t, base, base)}
<script src="/assets/js/main.js?v=${version}" defer></script>
</body>
</html>
`;
}
