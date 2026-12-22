// Nothing here listens to or changes scrolling.

// Hero: cards fall, slow down behind the headline, then drop away. Each has its
// own pace, sway and spin. Pointing at one nearly stops it. Same motion as the
// live page. Phones have no cards, and with reduced motion they stay scattered.
{
  const rain = document.querySelector('.bl-rain');
  const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)');
  const between = (a, b) => a + Math.random() * (b - a);
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;
  let height = 0;
  let frame = 0;
  let last = 0;
  let seen = false;

  const cards = [...rain.children].map((slot) => {
    const card = slot.firstElementChild;
    const c = {
      slot, card, spin: Math.max(-40, Math.min(40, slot.dataset.spin * 0.7)), start: between(-12, 12),
      fall: between(9, 15), gather: between(2.5, 4), exit: between(2.6, 3.6),
      restAt: between(0.58, 0.66), creep: between(12, 30), sway: between(-34, 34), swayTime: between(6, 10), speed: 1,
    };
    c.t = Math.random() * (c.fall + c.gather + c.exit);
    c.swayT = Math.random() * c.swayTime;
    card.addEventListener('pointerenter', () => { c.speed = 0.05; });
    card.addEventListener('pointerleave', () => { c.speed = 1; });
    return c;
  });

  const place = (c) => {
    const { start: a, spin: s, fall, gather, exit } = c;
    const t = c.t % (fall + gather + exit);
    const rest = height * c.restAt;
    let y;
    let turn;
    if (t < fall) {
      const p = t / fall;
      y = mix(-c.height - 60, rest, p);
      if (p < 0.36) turn = mix(a, a + s, ease(p / 0.36));
      else if (p < 0.7) turn = mix(a + s, a - s * 0.84, ease((p - 0.36) / 0.34));
      else turn = mix(a - s * 0.84, a + s * 0.52, ease((p - 0.7) / 0.3));
    } else if (t < fall + gather) {
      const p = ease((t - fall) / gather);
      y = rest + c.creep * p;
      turn = mix(a + s * 0.52, a - s * 0.16, p);
    } else {
      const p = (t - fall - gather) / exit;
      y = mix(rest + c.creep, height + c.height + 60, 1 - Math.cos((p * Math.PI) / 2));
      turn = mix(a - s * 0.16, a + s * 0.6, ease(p));
    }
    const swing = c.swayT / c.swayTime;
    const back = Math.floor(swing) % 2;
    const x = c.sway * ease(back ? 1 - (swing % 1) : swing % 1);
    c.slot.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    c.card.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${turn.toFixed(2)}deg)`;
  };

  const tick = (now) => {
    const dt = last ? Math.min(64, now - last) / 1000 : 0.016;
    last = now;
    cards.forEach((c) => {
      c.t += dt * c.speed;
      c.swayT += dt;
      if (c.height) place(c);
    });
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    last = 0;
    rain.classList.toggle('is-live', !still.matches);
    if (still.matches) cards.forEach((c) => { c.slot.style.transform = c.card.style.transform = ''; });
    else if (seen && !document.hidden) frame = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => {
    height = rain.offsetHeight;
    cards.forEach((c) => { c.height = c.card.offsetHeight; });
  }).observe(rain);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); }).observe(rain);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);
}

// Demos: load the app when its picture comes near the screen. Wide frames show
// the desktop app scaled to fit; on phones it runs at its real size.
{
  const mount = (box) => {
    const app = document.createElement('iframe');
    app.title = `Demo: ${box.dataset.title}`;
    app.src = box.dataset.demo;
    const fit = () => {
      const width = box.clientWidth;
      if (!width) return;
      const phone = matchMedia('(max-width: 767px)').matches;
      const own = phone ? width : Number(box.dataset.width) || (width < 900 ? 1024 : 1280);
      app.style.width = `${own}px`;
      app.style.height = `${(own * box.clientHeight) / width}px`;
      app.style.transform = `scale(${width / own})`;
    };
    new ResizeObserver(fit).observe(box);
    fit();
    addEventListener('message', (event) => {
      if (event.source === app.contentWindow && event.data === 'demo-ready') box.classList.add('is-ready');
    });
    box.append(app);
  };
  const near = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => { near.unobserve(e.target); mount(e.target); });
  }, { rootMargin: '500px' });
  document.querySelectorAll('.hl-demo').forEach((box) => near.observe(box));
}

// The five steps: click, tap or use the arrow keys.
{
  const tabs = [...document.querySelectorAll('.hl-how-tabs [role=tab]')];
  const show = (index, focus) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', on);
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tabs[index].focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      show((i + step + tabs.length) % tabs.length, true);
    });
  });
}

// Phones: the trial button shows once the hero's own button is off screen.
{
  const trial = document.querySelector('.hl-trial');
  const own = new Set();
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? own.add(e.target) : own.delete(e.target)));
    trial.hidden = own.size > 0;
  });
  document.querySelectorAll('.hl-hero, .hl-rc, .hl-plans, .hl-close').forEach((el) => watch.observe(el));
}

// Research Club sign-up. Without JavaScript the form posts straight to Kit.
{
  const form = document.querySelector('.hl-rc-form');
  const status = document.createElement('p');
  status.className = 'hl-rc-done';
  status.setAttribute('role', 'status');
  form.append(status);
  const live = /(^|\.)burrow\.world$/.test(location.hostname);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!live) {
      status.textContent = 'This is a preview, so nothing was sent.';
      return;
    }
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = '';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const body = await res.json();
      if (!res.ok || body.status === 'failed') throw new Error('Kit refused the sign-up');
      form.reset();
      status.textContent = 'You’re on the list. We’ll write when the first cohort opens.';
    } catch {
      status.textContent = 'That didn’t go through. Try again, or write to niki@burrow.world.';
    } finally {
      button.disabled = false;
    }
  });
}
