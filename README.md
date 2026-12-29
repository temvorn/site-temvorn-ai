# site-temvorn-ai

The Temvorn website (www.temvorn.ai) as plain files.

## Layout

| Path | What it is |
|---|---|
| `docs/` | The served site: the web root |
| `docs/index.html` | The home page |
| `docs/labs.html` | Temvorn Labs |
| `docs/404.html` | The not-found page |
| `docs/assets/css/site.css` | The one stylesheet. All colours are in two token blocks at the top |
| `docs/assets/js/site.js` | The menu button on narrow screens. Nothing else |
| `docs/assets/fonts/` | Inter, Source Serif 4, IBM Plex Mono (SIL Open Font License; the licence texts sit beside them) |
| `docs/favicon.svg`, `docs/favicon-labs.svg` | The tab icons: Temvorn (home, not-found) and Temvorn Labs |
| `docs/assets/img/` | The share picture and the two touch icons (Temvorn, Temvorn Labs) |
| `docs/CNAME` | The served name |
| `gate/check-site.py` | The check to run before every commit |
| `ci/` | The improvement queue |
| `HISTORY.md` | What changed, newest at the bottom |

## Rules

1. No build step, no framework, no library. The HTML and CSS are edited directly; a push is the whole release.
2. No request to another host. Fonts, styles, script and pictures are all in `docs/`. A link a visitor clicks is fine; a thing the page loads by itself is not.
3. Nothing is stored on the visitor's device: no cookie, no local storage. So there is no consent banner.
4. Nothing in `docs/` is specific to one host. Any static host can serve the folder.

## The check

    python gate/check-site.py --strict

It must print PASS before a commit. It refuses an outside request, device storage, a broken link or anchor, a line ending that is not LF, and any placeholder (an element of class `ph`) or draft mark (`data-draft` on `<html>`). Without `--strict` it lists placeholders and the draft mark and does not fail on them, which is the mode for drafting a new section.

## Working on it

- Open `docs/index.html` in a browser; no server is needed. `docs/404.html` is the one page that needs a web address to show its styling.
- A new page: copy `labs.html`, keep the head block, and add the page to `docs/sitemap.xml` and to the nav of every page.
- Text files are LF (`.gitattributes`).
