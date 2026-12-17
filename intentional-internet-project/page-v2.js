// The Intentional Internet Project landing page.
//
// Kept out of index.html so the site-wide CSP (public/_headers) needs no
// inline-script hashes for it. Three jobs:
//   1. Load Flodesk's own embed for the "Intentional Internet Project opt-in"
//      inline form, twice (hero + final section). That form adds people to the
//      Flodesk segment "Intentional Internet Project".
//   2. Until that form renders (or if an ad blocker stops it), the page's own
//      fallback form posts to /intentional-internet-project/api, an edge
//      function that adds the person to the same Flodesk segment.
//   3. "Join N people already in": the live active-subscriber count of that
//      segment, from the same edge function (cached there for a minute).
(() => {
  const FORM_ID = '6b18341063616a7c234cdd0e';
  const API = '/intentional-internet-project/api';

  // --- 1. Flodesk embed (Flodesk's standard header snippet, then one call per container)
  ((w, d, t, h, s, n) => {
    w.FlodeskObject = n;
    const fn = function () { (w[n].q = w[n].q || []).push(arguments); };
    w[n] = w[n] || fn;
    const f = d.getElementsByTagName(t)[0];
    const v = '?v=' + Math.floor(new Date().getTime() / (120 * 1000)) * 60;
    const sm = d.createElement(t);
    sm.async = true; sm.type = 'module'; sm.src = h + s + '.mjs' + v;
    f.parentNode.insertBefore(sm, f);
    const sn = d.createElement(t);
    sn.async = true; sn.noModule = true; sn.src = h + s + '.js' + v;
    f.parentNode.insertBefore(sn, f);
  })(window, document, 'script', 'https://assets.flodesk.com', '/universal', 'fd');

  document.querySelectorAll('.fd-wrap').forEach((el) => {
    window.fd('form', { formId: FORM_ID, containerEl: '#' + el.id });
    // Swap the fallback out only once Flodesk has put a real form in.
    const ready = () => {
      // Flodesk renders its email field as type="text", so look for its submit button.
      if (el.querySelector('form button[type="submit"]')) {
        el.closest('.signup').classList.add('fd-ready');
        return true;
      }
      return false;
    };
    if (!ready()) {
      const mo = new MutationObserver(() => ready() && mo.disconnect());
      mo.observe(el, { childList: true, subtree: true });
    }
  });

  // --- 2. Fallback form -> edge function -> Flodesk segment
  document.querySelectorAll('[data-fb]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      form.querySelector('.err')?.remove();
      btn.disabled = true;
      try {
        const res = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            first_name: form.elements.first.value.trim(),
            email: form.elements.email.value.trim(),
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.style.display = 'none';
        form.parentNode.querySelector('[data-ok]').style.display = 'block';
        loadCount();
      } catch {
        btn.disabled = false;
        const p = document.createElement('p');
        p.className = 'err';
        p.setAttribute('role', 'alert');
        p.textContent = "That didn't go through. Please try again in a moment.";
        form.appendChild(p);
      }
    });
  });

  // --- 3. Live count
  const pill = document.querySelector('[data-count]');
  async function loadCount() {
    if (!pill) return;
    try {
      const res = await fetch(API, { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      const { count } = await res.json();
      // Stay hidden rather than show a number that undersells the project.
      if (typeof count !== 'number' || count < 10) return;
      pill.querySelector('[data-count-n]').textContent =
        count.toLocaleString('en-US') + ' people';
      pill.hidden = false;
    } catch { /* leave the pill hidden */ }
  }
  loadCount();

  // --- Page chrome from the design: "Read more" on hosts, sticky mobile CTA
  document.querySelectorAll('.more-btn').forEach((x) =>
    x.addEventListener('click', () => x.closest('.host').classList.add('open')));
  const stick = document.getElementById('stick');
  const seen = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    stick.classList.toggle('on', seen.size === 0);
  }, { threshold: 0 });
  document.querySelectorAll('.signup,.hero').forEach((el) => io.observe(el));
})();
