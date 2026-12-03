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

## Facts to confirm

Some text was filled in when the site was redesigned (December 2026) and states facts
that Road77 still has to check. Every such line is marked `TO CONFIRM` in the three
files in `src/content/`:

- UK ⇄ Spain transit time (2–3 days door to door) and weekly departures
- help with customs papers after Brexit
- a tail lift on every vehicle
- the fleet figures: payload, box size, Euro pallets, tail lift capacity
- the ADR classes that are not carried (1 and 7)

## Where things are

| Path | What it is |
| --- | --- |
| `src/site.mjs` | Phone, e-mail, WhatsApp, domain, language list |
| `src/content/ro.mjs`, `en.mjs`, `es.mjs` | Every piece of text, one file per language |
| `src/network.mjs` | The cities (coordinates), depots, the main route, the other routes, the regions |
| `src/geo.mjs` | The map projection, shared by the map and everything drawn on it |
| `src/page.mjs` | The page layout (HTML) |
| `src/logo.mjs` | The shield logo, drawn as vector shapes |
| `src/scenes.mjs` | The drawings: the map overlay, the trucks, the ADR signs, the tail lift scene |
| `src/assets/img/europe-map.svg` | The map of Europe, made by `tools/map.mjs` (do not edit by hand) |
| `src/assets/css/style.css` | All styling and all animation |
| `src/assets/js/main.js` | Mobile menu, active menu entry, the scroll-driven hero, reveal effects, quote form |
| `src/static/` | Files copied as they are: `quote.php`, `.htaccess`, `favicon.ico` |
| `design/` | The two original images the site was built from |
| `tools/map.mjs` | Draws `europe-map.svg` from Natural Earth data (needs Node; downloads the data once) |
| `tools/og.py` | Makes the social preview `og.jpg` from the built page (needs Python + Pillow, Chrome) |
| `tools/images.py` | Recreates the brand images in `src/assets/img/` from `design/` (needs Python + Pillow) |
| `tools/icons.py` | Recreates the icon files from the logo (needs Python + Pillow, Node, Chrome) |
| `tools/deploy.py` | Uploads `dist/` to the server, backs up the server (needs Python) |

To change text, edit the three files in `src/content/` and rebuild.

To add a city: give it an id, its coordinates and the place of its name on the map in
`CITIES` in `src/network.mjs`, add the id to one of the `REGIONS` (and to a route in
`ROUTES` if it should be joined up on the map), then add its name to `cityNames` in
each language file. The city lists, the moving strip under the hero and the
"cities" and "countries" numbers are all worked out from `src/network.mjs`.

Depots are listed in `DEPOTS` in `src/network.mjs` (Luton, Burgos, Brașov) and shown
with a yellow tag on the map, in yellow in the city lists, and as cards in
`coverage.depots` in each language file. Where each tag sits on the map is set in
`DEPOT_TAGS` in `src/scenes.mjs`.

## The top of the page: map, route and trucks

The map is a real map of Europe: country outlines, coastlines, rivers, lakes and
major roads from [Natural Earth](https://www.naturalearthdata.com/) (public domain),
in the projection the EU uses for maps of Europe. `node tools/map.mjs` draws it into
`src/assets/img/europe-map.svg`; it has no text, so one file serves all languages.
The first run downloads the data into `design/geo/` (git-ignored).

Everything on top of the map is drawn by `src/scenes.mjs` in the same map units, from
the coordinates in `src/network.mjs`: country and sea names, the network, the main
route UK ⇄ Spain (Luton – Dover – Calais – Paris – Bordeaux – Burgos – Madrid) in
yellow, the city names and the depot tags. The two trucks (3.5 t box truck, 2.5 t box
van) are drawn there too, each with its folded tail lift, the orange ADR plate at the
back and a class 3 placard on the side.

On computers (1100 px and wider) the hero stays in place while the page scrolls on for
60% of a screen. During that stretch `main.js` sets `--p` from 0 to 1: the trucks
drive (the 2.5 t overtakes), the wheels turn, the road markings run, the white line
draws the route from Luton to Madrid and the small truck marker travels along it. On
tablets and phones the page scrolls normally and the same motion plays while the hero
leaves the screen. The phone and tablet framing of the map is set in `style.css`
under `.map-wrap`.

Visitors who have "reduce motion" switched on get a still scene with no pin, a static
city list and the lift drawing at rest. Without JavaScript the scene is complete and
nothing is pinned.

After a change to the hero, run `python tools/og.py` (after `node build.mjs`) to
refresh the picture shown when the site is shared.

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

`src/static/.htaccess` sends every http:// request to https:// (301), except
`/.well-known/`, which AutoSSL uses to renew the certificate.

## road77.eu

road77.eu (and www.road77.eu) is an alias of road77.ro in cPanel: it serves the same
`public_html`, so one deploy updates both. Its DNS is at EuroDNS, with an A record
pointing to the hosting server (93.114.248.78); if the hosting company moves the
account to another IP, update that record too. One Let's Encrypt certificate from
AutoSSL covers both domains. Every page's canonical link points to road77.ro, so
search engines treat .ro as the main address.

## Fonts

Barlow and Barlow Condensed (SIL Open Font License 1.1), self-hosted in
`src/assets/fonts/`, so the site makes no requests to third parties.
