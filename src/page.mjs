// Page templates. Each function returns a complete HTML document as a string.
// Text comes from src/content/<lang>.mjs, company details from src/site.mjs, the
// cities and routes from src/network.mjs, the logo from src/logo.mjs and the drawings
// (map, trucks, tail lift) from src/scenes.mjs.

import { site } from './site.mjs';
import { logo } from './logo.mjs';
import { DEPOTS, REGIONS, cityCount, countryCount } from './network.mjs';
import { adrSign, heroScene, liftScene, svgDefs, truck } from './scenes.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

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
  lift: '<path d="M2.500 4h9.500v10.500H2.500z"/><circle cx="6.500" cy="17.500" r="2"/><path d="M12 14.500v4.500h9.500M17 14.500V6M14 9l3-3 3 3"/>',
  adr: '<path d="M12 2.500 21.500 12 12 21.500 2.500 12z"/><path d="M12 7.500c.700 2.300 2.800 3.100 2.800 5.500a2.800 2.800 0 0 1-5.600 0c0-1.100.500-1.800 1.100-2.500.300.900.800 1.100 1.100.900-.300-1.400 0-2.800.600-3.900z"/>',
  depot: '<path d="M3 20.500V9.500l9-5 9 5v11"/><path d="M7 20.500v-7.500h10v7.500M7 16.700h10"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  ferry: '<path d="M3 15.500 4.800 20h14.400l1.800-4.500zM6 15.500V10h12v5.500M9 10V6.500h6V10M12 3.500v3"/>',
};
const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;

/** URL of a language's home page, relative to the current page. */
const langHref = (code, base) =>
  code === site.languages[0] ? base || './' : `${base}${code}/`;
const absUrl = (code) =>
  code === site.languages[0] ? `${site.url}/` : `${site.url}/${code}/`;

function head(t, { base, version, robots, home }) {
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
    areaServed: 'Europe',
  };
  const faq = home && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  // JSON inside <script>: "<" is escaped so no text can close the tag early.
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.className += ' js';</script>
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
  ${home ? `<link rel="preload" href="${base}assets/img/europe-map.svg?v=${version}" as="image" type="image/svg+xml">` : ''}
  <link rel="stylesheet" href="${base}assets/css/style.css?v=${version}">
  ${robots ? '' : `<script type="application/ld+json">${json(ld)}</script>`}
  ${faq ? `<script type="application/ld+json">${json(faq)}</script>` : ''}`;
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
    ['capabilities', t.nav.capabilities],
    ['route', t.nav.route],
    ['services', t.nav.services],
    ['coverage', t.nav.coverage],
    ['about', t.nav.about],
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
        <li><a href="${home}#capabilities">${esc(t.capabilities.title)}</a></li>
        <li><a href="${home}#route">${esc(t.hero.routeLabel)}</a></li>
        <li><a href="${home}#fleet">${esc(t.fleet.kicker)}</a></li>
        <li><a href="${home}#services">${esc(t.nav.services)}</a></li>
        <li><a href="${home}#coverage">${esc(t.coverage.kicker)}</a></li>
        <li><a href="${home}#about">${esc(t.nav.about)}</a></li>
        <li><a href="${home}#faq">${esc(t.faq.kicker)}</a></li>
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
          <label for="q-company">${esc(f.company)}</label>
          <input id="q-company" name="company" type="text" autocomplete="organization" maxlength="100" required>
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
        <fieldset class="checks field-wide">
          <legend>${esc(f.needs)} ${opt}</legend>
          <label class="check"><input type="checkbox" name="adr" value="1"><span>${esc(f.adr)}</span></label>
          <label class="check"><input type="checkbox" name="lift" value="1"><span>${esc(f.lift)}</span></label>
        </fieldset>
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
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;
  const names = t.cityNames;
  const isDepot = (id) => DEPOTS.includes(id);
  const cityLi = (id, mark) =>
    isDepot(id) ? `<li class="is-depot">${icon('depot')}${esc(names[id])}</li>` : `<li>${mark}${esc(names[id])}</li>`;
  // The moving strip under the hero: the list twice in a row, so it loops without a gap.
  const cities = REGIONS.flatMap((r) => r.cities);
  const stripList = (hidden) => `<ul class="ticker-list"${hidden ? ' aria-hidden="true"' : ''}>
          ${cities.map((id) => cityLi(id, '')).join('')}
        </ul>`;
  const title = Array.isArray(t.hero.title) ? t.hero.title.join('<br>') : t.hero.title;
  const count = { cities: cityCount, countries: countryCount };
  const depotNames = new Set(DEPOTS.map((id) => names[id]));

  return `<!doctype html>
<html lang="${t.code}">
<head>
  ${head(t, { base, version, home: true })}
</head>
<body>
${svgDefs()}
${header(t, base, '')}

<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-track">
      <div class="hero-stage">
        ${heroScene(t, base, version)}
        <div class="hero-copy">
          <div class="wrap">
            <div class="hero-text">
              <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
              <h1 id="hero-title">${title}</h1>
              <p class="lead">${esc(t.hero.lead)}</p>
              <div class="actions">
                <a class="btn btn-primary btn-lg" href="#contact">${esc(t.hero.primary)} ${icon('arrow')}</a>
                <a class="btn btn-ghost btn-lg" href="tel:${site.phoneRaw}" aria-label="${esc(t.hero.secondary)}: ${esc(site.phone)}">${icon('phone')} <span class="call-label">${esc(t.hero.secondary)}:</span> ${esc(site.phone)}</a>
              </div>
              <ul class="hero-points">
                ${t.hero.points.map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('\n                ')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="city-strip">
      <div class="wrap strip-row">
        <strong class="strip-label">${esc(t.coverage.stripLabel)}</strong>
        <div class="ticker">
        ${stripList(false)}
        ${stripList(true)}
        </div>
      </div>
    </div>
    <dl class="wrap stats">
      ${t.stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value ?? count[s.count])}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="section band" id="capabilities" aria-labelledby="capabilities-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.capabilities.kicker)}</p>
        <h2 id="capabilities-title">${esc(t.capabilities.title)}</h2>
        <p class="lead">${esc(t.capabilities.lead)}</p>
      </header>
      <ul class="caps">
        ${t.capabilities.items
          .map(
            (c) => `<li class="cap cap-key">
          ${c.visual === 'lift'
            ? `<figure class="cap-visual lift-card">
            ${liftScene(t)}
            <figcaption>${esc(t.lift.caption)}</figcaption>
          </figure>`
            : `<div class="cap-visual adr-card">${adrSign()}</div>`}
          <div class="cap-title">${icon(c.icon, 'icon cap-icon')}<h3>${esc(c.title)}</h3></div>
          <p>${esc(c.text)}</p>
          <ul class="ticks">${c.points.map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul>
        </li>`
          )
          .join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="section route-sec" id="route" aria-labelledby="route-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.route.kicker)}</p>
        <h2 id="route-title">${esc(t.route.title)}</h2>
        <p class="lead">${esc(t.route.lead)}</p>
      </header>
      <ol class="route-line">
        ${t.route.stops
          .map((s) => {
            const kind = depotNames.has(s.name) ? 'depot' : s.name === t.hero.crossing ? 'ferry' : 'pin';
            return `<li${kind === 'depot' ? ' class="is-depot"' : ''}>
          <span class="route-dot" aria-hidden="true">${icon(kind)}</span>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.note)}</p>
        </li>`;
          })
          .join('\n        ')}
      </ol>
      <div class="route-foot">
        <dl class="route-facts">
          ${t.route.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('\n          ')}
        </dl>
        <a class="btn btn-primary btn-lg" href="#contact">${esc(t.route.cta)} ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section band" id="fleet" aria-labelledby="fleet-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.fleet.kicker)}</p>
        <h2 id="fleet-title">${esc(t.fleet.title)}</h2>
        <p class="lead">${esc(t.fleet.lead)}</p>
      </header>
      <ul class="fleet">
        ${t.fleet.items
          .map(
            (v) => `<li class="vehicle">
          <div class="vehicle-art">${truck(v.kind, { deploy: true })}</div>
          <p class="vehicle-tag">${esc(v.tag)}</p>
          <h3>${esc(v.name)}</h3>
          <dl class="specs">
            ${v.specs.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('\n            ')}
          </dl>
        </li>`
          )
          .join('\n        ')}
      </ul>
      <p class="fleet-note">${esc(t.fleet.note)} <span class="fleet-hint">${esc(t.fleet.hint)}</span></p>
    </div>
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

  <section class="section band" id="coverage" aria-labelledby="coverage-title">
    <div class="wrap">
      <header class="section-head">
        <p class="kicker">${esc(t.coverage.kicker)}</p>
        <h2 id="coverage-title">${esc(t.coverage.title)}</h2>
        <p class="lead">${esc(t.coverage.lead)}</p>
      </header>
      <ul class="depots">
        ${t.coverage.depots
          .map(
            (d) => `<li class="depot">
          ${icon('depot', 'icon depot-icon')}
          <p class="depot-tag">${esc(t.coverage.depotTag)}</p>
          <h3>${esc(names[d.id])} <span>${esc(d.country)}</span></h3>
          <p class="depot-near">${d.near.map((id) => esc(names[id])).join(' · ')}</p>
        </li>`
          )
          .join('\n        ')}
      </ul>
      <h3 class="sub-title">${esc(t.coverage.citiesTitle)}</h3>
      <ul class="regions">
        ${REGIONS.map(
          (r) => `<li class="region">
          <h4>${esc(t.regionNames[r.id])}</h4>
          <ul class="chips">${r.cities.map((id) => cityLi(id, icon('pin'))).join('')}</ul>
        </li>`
        ).join('\n        ')}
        <li class="region region-other">
          <h4>${esc(t.coverage.other.title)}</h4>
          <p>${esc(t.coverage.other.text)}</p>
          <a class="btn btn-ghost" href="#contact">${esc(t.coverage.other.cta)} ${icon('arrow')}</a>
        </li>
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="steps-title">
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

  <section class="section band" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <header class="section-head">
        <p class="kicker">${esc(t.faq.kicker)}</p>
        <h2 id="faq-title">${esc(t.faq.title)}</h2>
      </header>
      <div class="faq">
        ${t.faq.items
          .map(
            (f) => `<details>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`
          )
          .join('\n        ')}
      </div>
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
