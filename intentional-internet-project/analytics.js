// Visitor analytics for the Intentional Internet Project page (PostHog, the
// same project the Thinker Quiz and the app report to).
//
//   - clicks, page views and page leaves, plus heatmaps with scroll depth
//   - "challenge_section_time": seconds each section was on screen
//   - "challenge_form_submitted": a sign-up form was sent, and which one
//
// What people type is never captured, session replay is off, and browsers that
// send "Do Not Track" are left out. If PostHog is blocked, nothing here affects
// the page.
(() => {
  // Publishable, write-only project key (also visible in the quiz and app).
  const KEY = 'phc_tAtNVRbz64T6bRKEZiXb5CePJVsriytEzuJdaSNGCgp3';
  // Only the live page reports, so local copies and previews don't skew the numbers.
  if (location.hostname !== 'burrow.world') return;

  let ph = null;
  const waiting = [];
  const track = (event, props, options) =>
    ph ? ph.capture(event, props, options) : waiting.length < 50 && waiting.push([event, props, options]);

  // PostHog's loader reads its pending init() calls from this stub.
  const stub = (window.posthog = window.posthog || []);
  stub.__SV = 1;
  stub._i = [[KEY, {
    api_host: 'https://us.i.posthog.com',
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
    capture_heatmaps: true,
    disable_session_recording: true,
    disable_surveys: true,
    respect_dnt: true,
    loaded: (client) => {
      ph = client;
      waiting.splice(0).forEach((args) => client.capture(...args));
    },
  }, 'posthog']];
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://us-assets.i.posthog.com/static/array.js';
  document.head.appendChild(s);

  // --- Sign-ups: which of the two forms was sent (no names or emails)
  document.addEventListener('submit', (e) => {
    const box = e.target.closest?.('.signup');
    if (box) track('challenge_form_submitted', { placement: box.closest('.hero') ? 'top' : 'bottom' });
  }, true);

  // --- Time per section: a section counts while it fills half the screen, or
  // while at least half of it is visible, and only while the tab is in front.
  const sections = [
    ['Hero', '.hero'], ['The problem', '.q'], ['Project details', '.pd'],
    ['Burrow', '.bw'], ['Hosts', '.hs'], ['Final sign-up', '.fin'],
  ].map(([name, sel]) => ({ name, el: document.querySelector(sel), ms: 0, since: 0, on: false }))
    .filter((x) => x.el);

  const stop = (x) => { if (x.since) { x.ms += performance.now() - x.since; x.since = 0; } };
  const start = (x) => { if (x.on && !x.since && !document.hidden) x.since = performance.now(); };

  const steps = Array.from({ length: 21 }, (_, i) => i / 20);
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const x = sections.find((v) => v.el === e.target);
    x.on = e.intersectionRatio >= 0.5 || e.intersectionRect.height >= innerHeight / 2;
    if (x.on) start(x); else stop(x);
  }), { threshold: steps });
  sections.forEach((x) => io.observe(x.el));

  const flush = () => sections.forEach((x, i) => {
    stop(x);
    if (x.ms >= 1000) {
      track('challenge_section_time',
        { section: x.name, position: i + 1, seconds: Math.round(x.ms / 100) / 10 },
        { transport: 'sendBeacon' });
      x.ms = 0;
    }
  });
  document.addEventListener('visibilitychange', () =>
    (document.hidden ? flush() : sections.forEach(start)));
  addEventListener('pagehide', flush);
})();
