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
