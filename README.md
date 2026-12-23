# Burrow website pages

Static pages served through Cloudflare on burrow.world.

- `intentional-internet-project/`: The Intentional Internet Project landing page.
  Served at burrow.world/intentional-internet-project by the Cloudflare Worker
  `intentional-internet-project`, which proxies these files (GitHub Pages) and
  answers `/intentional-internet-project/api` (live Flodesk segment count +
  fallback sign-up) with the FLODESK_API_KEY secret.
- `landing/`: Proposed clean-up of the burrow.world home page. Plain HTML, CSS
  and one small script for the Research Club form (Kit). Not served on
  burrow.world yet; the live home page is built elsewhere.
  `live.css` holds the rules carried over from the live page; `clean.css` holds
  everything the clean-up changes.
  The product demos are the Burrow app itself on sample data, and the cards are
  the app's own cards. `demo/`, `cards.css` and the cards inside `index.html` are
  generated: change `app-demos/` and run
  `BURROW_APP=/path/to/burrow node landing/app-demos/build.mjs`.
  `like-sublime.html`, `like-mymind.html` and `like-arena.html` are three style
  studies: Burrow's content in the structure and tone of those sites. They share
  `parts.css`, `parts.js`, `tabs.js`, the cards and the demos with the main page.
  `blend.html` combines the strongest parts of the Sublime and mymind studies in
  one page, in their styles. `blend-burrow.html` is the same page in Burrow's own
  colors and fonts (`blend-burrow.css`, loaded after `blend.css`).
  `blend-niki.html` is the copy Niki is editing (`blend-niki.css`, also on top).
  `thread.html` (`thread.css`, `thread.js`) is Burrow's own direction, on white: one
  saved thought followed down the page by a pink thread, dictionary-entry headings, and
  margin notes that change with the thinker type the reader picks. It stands alone.
  `turf/` holds the scripts that made the grass wordmark (`img/turf.webp`):
  `volume.py` builds the shape from Nunito Black (`n.ttf`) and `render.html`
  draws it with three.js.
