// Builds the site into dist/. No dependencies:  node build.mjs
// Add --serve to also preview it at http://localhost:8077

import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/site.mjs';
import { iconSvg } from './src/logo.mjs';
import { renderHome, renderNotFound } from './src/page.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const src = join(root, 'src');
const dist = join(root, 'dist');

const [defaultLang] = site.languages;
const content = {};
for (const code of site.languages) {
  content[code] = (await import(`./src/content/${code}.mjs`)).default;
}

// Version stamp for the CSS, JS and map URLs, so browsers pick up changes after each deploy.
const hash = createHash('sha1');
for (const f of ['assets/css/style.css', 'assets/js/main.js', 'assets/img/europe-map.svg']) hash.update(await readFile(join(src, f)));
const version = hash.digest('hex').slice(0, 8);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(src, 'assets'), join(dist, 'assets'), { recursive: true });
await cp(join(src, 'static'), dist, { recursive: true });
await writeFile(join(dist, 'assets/img/favicon.svg'), iconSvg());

for (const code of site.languages) {
  const isDefault = code === defaultLang;
  const dir = isDefault ? dist : join(dist, code);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), renderHome(content[code], { base: isDefault ? '' : '../', version }));
}
await writeFile(join(dist, '404.html'), renderNotFound(content[defaultLang], { version }));

// quote.php: fill in the mailbox and the language list.
const php = (await readFile(join(dist, 'quote.php'), 'utf8'))
  .replaceAll('{{MAIL_TO}}', site.email)
  .replaceAll('{{MAIL_FROM}}', site.mailFrom)
  .replaceAll("'{{LANGS}}'", site.languages.map((c) => `'${c}'`).join(', '))
  .replaceAll('{{DEFAULT_LANG}}', defaultLang);
await writeFile(join(dist, 'quote.php'), php);

const pageUrl = (code) => (code === defaultLang ? `${site.url}/` : `${site.url}/${code}/`);
const today = new Date().toISOString().slice(0, 10);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${site.languages
  .map(
    (code) => `  <url>
    <loc>${pageUrl(code)}</loc>
    <lastmod>${today}</lastmod>
${site.languages.map((c) => `    <xhtml:link rel="alternate" hreflang="${c}" href="${pageUrl(c)}"/>`).join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`
);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`Built ${site.languages.length} languages into dist/ (assets v=${version})`);

if (process.argv.includes('--serve')) {
  const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript',
    '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
    '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
  };
  createServer(async (req, res) => {
    let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (path.endsWith('/') || path.endsWith('\\')) path += 'index.html';
    const file = join(dist, path);
    try {
      if (!file.startsWith(dist) || extname(file) === '.php') throw new Error('not served');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': types['.html'] });
      res.end(await readFile(join(dist, '404.html')));
    }
  }).listen(8077, () => console.log('Preview: http://localhost:8077  (Ctrl+C to stop; the quote form needs PHP, so here it falls back to e-mail)'));
}
