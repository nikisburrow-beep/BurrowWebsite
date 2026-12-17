// Cloudflare Worker "intentional-internet-project".
// Serves burrow.world/intentional-internet-project from the static files in
// github.com/nikisburrow-beep/BurrowWebsite (branch below), cached at the edge,
// and answers /intentional-internet-project/api with the live Flodesk count
// (GET) and a fallback sign-up (POST). Secret: FLODESK_API_KEY.
const SRC = 'https://raw.githubusercontent.com/nikisburrow-beep/BurrowWebsite/claude/project-thread-8s82n3';
const BASE = '/intentional-internet-project';
const SEG = '6b18340d518655fb75166b2a';
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', webp: 'image/webp', jpg: 'image/jpeg' };
const json = (b, s = 200, h = {}) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json', ...h } });
const fd = (env, p, init = {}) => fetch('https://api.flodesk.com/v1' + p, { ...init, headers: { Authorization: 'Basic ' + btoa(env.FLODESK_API_KEY + ':'), 'Content-Type': 'application/json', 'User-Agent': 'Burrow (burrow.world)' } });

async function api(req, env, ctx) {
  if (!env.FLODESK_API_KEY) return json({ error: 'not configured' }, 503);
  if (req.method === 'GET') {
    const key = new Request(new URL(req.url).origin + BASE + '/api');
    const hit = await caches.default.match(key);
    if (hit) return hit;
    const r = await fd(env, '/segments/' + SEG);
    const count = r.ok ? Number((await r.json()).total_active_subscribers) : NaN;
    if (!Number.isFinite(count)) return json({ error: 'unavailable' }, 502, { 'Cache-Control': 'no-store' });
    const out = json({ count }, 200, { 'Cache-Control': 'public, max-age=60' });
    ctx.waitUntil(caches.default.put(key, out.clone()));
    return out;
  }
  if (req.method === 'POST') {
    let b; try { b = await req.json(); } catch { return json({ error: 'bad request' }, 400); }
    const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
    const first = typeof b.first_name === 'string' ? b.first_name.trim().slice(0, 80) : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return json({ error: 'invalid email' }, 400);
    const up = await fd(env, '/subscribers', { method: 'POST', body: JSON.stringify({ email, ...(first ? { first_name: first } : {}), segment_ids: [SEG], double_optin: env.FLODESK_IIP_DOUBLE_OPTIN === 'true' }) });
    if (!up.ok) return json({ error: 'could not subscribe' }, 502);
    await fd(env, '/subscribers/' + encodeURIComponent(email) + '/segments', { method: 'POST', body: JSON.stringify({ segment_ids: [SEG] }) });
    return json({ ok: true });
  }
  return json({ error: 'method not allowed' }, 405);
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    let path = url.pathname;
    if (path === '/' && url.hostname.endsWith('workers.dev')) return Response.redirect(url.origin + BASE, 302);
    if (path === BASE + '/api') return api(req, env, ctx);
    if (path === BASE || path === BASE + '/') path = BASE + '/index.html';
    if (!path.startsWith(BASE + '/') || !/^[\w\/-]+\.(html|js|webp|jpg)$/.test(path)) return new Response('Not found', { status: 404 });
    const cacheKey = new Request(url.origin + path);
    const hit = await caches.default.match(cacheKey);
    if (hit) return hit;
    const r = await fetch(SRC + path, { cf: { cacheTtl: 300 } });
    if (!r.ok) return new Response('Not found', { status: 404 });
    const ext = path.split('.').pop();
    const out = new Response(r.body, { headers: { 'Content-Type': TYPES[ext], 'Cache-Control': ext === 'html' ? 'public, max-age=300' : 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' } });
    ctx.waitUntil(caches.default.put(cacheKey, out.clone()));
    return out;
  },
};
