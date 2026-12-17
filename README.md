# Burrow website pages

Static pages served through Cloudflare on burrow.world.

- `intentional-internet-project/`: The Intentional Internet Project landing page.
  Served at burrow.world/intentional-internet-project by the Cloudflare Worker
  `intentional-internet-project`, which proxies these files (GitHub Pages) and
  answers `/intentional-internet-project/api` (live Flodesk segment count +
  fallback sign-up) with the FLODESK_API_KEY secret.
