# road77.ro

Presentation site for Road77 (express international transport). Static HTML in three
languages: Romanian at `/`, English at `/en/`, Spanish at `/es/`.

## Build and preview

Needs Node 18 or newer. No packages to install.

```
node build.mjs            # writes the finished site to dist/
node build.mjs --serve    # same, then previews it at http://localhost:8077
```

## Deploy

```
node build.mjs
python tools/deploy.py deploy
```

This uploads `dist/` into `public_html` over encrypted FTP, using the login in `.env`
(`CPANEL_USER`, `CPANEL_PASS`; the file is git-ignored). It only adds and overwrites
files, it never deletes anything on the server. The server's `.htaccess` is merged,
not replaced: the site's rules live in a `# BEGIN road77 … # END road77` block and
cPanel's own lines are left alone.

`python tools/deploy.py backup <folder>` downloads the whole of `public_html`.

## The previous site

The 2014 site's files are still in `public_html` (`despre.html`, `servicii.html`,
`images/`, `styles/` and so on). Its pages redirect (302) to the new site through
`src/static/.htaccess`. A copy from before the first deploy is in
`backup/public_html-2026-11-27/` (git-ignored).

## Company details

Phone, e-mail, WhatsApp number and registration details are in `src/site.mjs`. They
were copied from the 2014 site, so confirm they are still current.

## Where things are

| Path | What it is |
| --- | --- |
| `src/site.mjs` | Phone, e-mail, WhatsApp, domain, language list |
| `src/content/ro.mjs`, `en.mjs`, `es.mjs` | Every piece of text, one file per language |
| `src/page.mjs` | The page layout (HTML) |
| `src/logo.mjs` | The shield logo, drawn as vector shapes |
| `src/scenes.mjs` | The animated layer over the hero picture, and the tail lift drawing |
| `src/assets/css/style.css` | All styling and all animation |
| `src/assets/js/main.js` | Mobile menu, active menu entry, scroll effects, quote form |
| `src/static/` | Files copied as they are: `quote.php`, `.htaccess`, `favicon.ico` |
| `design/` | The two original images the site was built from |
| `tools/images.py` | Recreates the photos in `src/assets/img/` from `design/` (needs Python + Pillow) |
| `tools/icons.py` | Recreates the icon files from the logo (needs Python + Pillow, Node, Chrome) |
| `tools/deploy.py` | Uploads `dist/` to the server, backs up the server (needs Python) |

To change text, edit the three files in `src/content/` and rebuild. To add a city,
add it to `coverage.regions` in each language file; the moving strip under the hero
picture is built from the same list.

Depots are listed in `coverage.depots` in each language file. A depot whose `city`
is spelled the same as a city in `coverage.regions` is also marked in yellow in the
city lists and in the strip.

## The animated hero picture

The picture itself is a still image. The pulsing pins, the light streaks and the
depot tags are a separate layer on top, placed in `src/scenes.mjs` using the pixel
positions of the 2048 x 870 picture. If the hero picture is replaced or cropped
differently (see `tools/images.py`), those positions have to be measured again, and
so does the phone crop written in `style.css` under `.hero-fx`.

Visitors who have "reduce motion" switched on in their system get the still picture,
a static city list and the lift drawing at rest.

## The logo

The logo is drawn in `src/logo.mjs` from shapes traced from the company artwork, so
it needs no image or font file. After changing it, run `python tools/icons.py` to
recreate the browser-tab and phone icons.

To add a language, create `src/content/<code>.mjs` (copy an existing one) and add the
code to `languages` in `src/site.mjs`.

## Quote form

The form is for companies: the company name is required, both in the page and in
`quote.php`. Two tick boxes (ADR cargo, tail lift needed) are passed on in the e-mail
and flagged in its subject line.

The form posts to `quote.php`, which e-mails the request to the address in
`src/site.mjs` using PHP's `mail()`. The hosting account runs PHP 5.5, so the script
avoids newer syntax; keep it that way unless the PHP version is raised in cPanel. If
`mail()` fails, the page opens the visitor's own e-mail app with the message already
written, so a request is never lost silently.

`mailFrom` in `src/site.mjs` must be an address on the site's own domain, otherwise
many hosts refuse to send.

## HTTPS

The site answers on both http:// and https:// (the certificate is valid).
`src/static/.htaccess` contains a commented-out rule that forces HTTPS.

## Fonts

Barlow and Barlow Condensed (SIL Open Font License 1.1), self-hosted in
`src/assets/fonts/`, so the site makes no requests to third parties.
