// The hero's cards fall into the hole as you scroll away from it, then come back
// out of a second one further down, which closes behind them. Scrolling back up
// runs it in reverse. The page itself scrolls as normal.
{
  const hole = document.querySelector('.hole');
  const rise = hole.querySelector('.rise');
  const cards = [...rise.querySelectorAll('.bw')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let from, to, drops, waiting = false;

  const measure = () => {
    const bottom = hole.getBoundingClientRect().bottom + scrollY;
    from = innerHeight * 0.06;
    to = Math.max(from + 260, bottom - innerHeight * 0.3);
    const middle = rise.clientWidth / 2;
    drops = cards.map((card) => ({
      card,
      x: (middle - card.offsetLeft - card.offsetWidth / 2) * 0.3,
      y: rise.clientHeight - card.offsetTop + 50,
    }));
    place();
  };
  const place = () => {
    waiting = false;
    const gone = still.matches ? 0 : Math.min(1, Math.max(0, (scrollY - from) / (to - from)));
    drops.forEach(({ card, x, y }, i) => {
      // One after another, each slow to tip and then quick to go.
      const late = (i * 3 % cards.length) / cards.length * 0.3;
      const t = Math.min(1, Math.max(0, (gone - late) / 0.7));
      const fall = t * t * (1.6 - 0.6 * t);
      card.style.setProperty('--x', `${x * fall}px`);
      card.style.setProperty('--y', `${y * fall}px`);
      card.style.setProperty('--turn', `${(i % 2 ? 9 : -9) * fall}deg`);
    });
  };
  addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(place); } }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  still.addEventListener('change', place);
  measure();
}

{
  const out = document.querySelector('.out');
  const row = out.querySelector('.row');
  const title = document.querySelector('#inside h2');
  const mouth = out.querySelector('.mouth');
  const items = [...row.children].map((li) => ({ card: li.querySelector('.bw'), name: li.querySelector(':scope > span'), li }));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const ease = (n) => n * n * (3 - 2 * n);
  let start, end, shape, now, last, moving = false;

  // Where the scroll says we are: 0 as the hole comes into view, 1 with the row landed.
  const goal = () => (still.matches ? 1 : clamp((scrollY - start) / (end - start)));
  const measure = () => {
    // Done while the heading is still on screen, even on a short one.
    const bottom = out.getBoundingClientRect().bottom + scrollY - innerHeight;
    end = Math.min(bottom + innerHeight * 0.3, title.getBoundingClientRect().top + scrollY - 50);
    start = Math.min(bottom - 60, end - 220);
    // Cards below the hole's near edge are out of sight.
    const w = out.clientWidth, rx = mouth.offsetWidth / 2, ry = mouth.offsetHeight / 2, y = out.clientHeight - ry;
    shape = `path("M0 0H${w}V${y}H${w / 2 + rx}A${rx} ${ry} 0 0 1 ${w / 2 - rx} ${y}H0Z")`;
    now ??= goal();
    place();
    follow();
  };
  const place = () => {
    row.style.clipPath = now < 1 ? shape : '';
    mouth.style.scale = `${ease(clamp(now / 0.2)) * ease(clamp((1 - now) / 0.14))}`;
    const middle = row.scrollLeft + row.clientWidth / 2;
    const reach = mouth.offsetWidth / 2 - 130;
    items.forEach(({ card, name, li }, i) => {
      const t = clamp((now - 0.08 - (i * 3 % items.length) / items.length * 0.12) / 0.68);
      if (t === 1) {
        card.style.transform = '';
      } else {
        const home = li.offsetLeft + li.offsetWidth / 2 - middle;
        const from = Math.max(-reach, Math.min(reach, home * 0.4));
        // Clear of the hole's edge before it spreads out sideways.
        const x = (from - home) * (1 - ease(clamp((t - 0.38) / 0.62)));
        // Up out of the hole, a little too high, then down into place.
        const deep = card.offsetHeight + 90;
        const y = t < 0.7 ? deep - (deep + 44) * ease(t / 0.7) : -44 * (1 - ease((t - 0.7) / 0.3));
        card.style.transform = `translate(${x}px, ${y}px) rotate(${(i % 2 ? 8 : -8) * (1 - ease(t))}deg) scale(${0.76 + 0.24 * ease(t)})`;
      }
      name.style.opacity = now < 1 ? 0 : 1;
    });
  };
  // Follow the scroll at an even pace, so a flick of the wheel doesn't fling the cards.
  const step = (time) => {
    const passed = Math.min(50, time - last);
    last = time;
    const gap = goal() - now;
    const most = passed / 1900;
    now = Math.abs(gap) < 0.002 ? goal() : now + Math.max(-most, Math.min(most, gap * (1 - Math.exp(-passed / 220))));
    place();
    moving = now !== goal();
    if (moving) requestAnimationFrame(step);
  };
  const follow = () => {
    if (moving || now === goal()) return;
    moving = true;
    last = performance.now();
    requestAnimationFrame(step);
  };
  addEventListener('scroll', follow, { passive: true });
  row.addEventListener('scroll', place, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  new ResizeObserver(measure).observe(document.body);
  still.addEventListener('change', follow);
  measure();
}

// What comes of returning to a thought: loose labels settle into rows as you
// reach them, the lead-in to the quiz.
{
  const tags = [...document.querySelectorAll('.gather li')];
  const list = document.querySelector('.gather ul');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let waiting = false;
  const place = () => {
    waiting = false;
    const top = list.getBoundingClientRect().top;
    const seen = still.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.98 - top) / (innerHeight * 0.45)));
    const loose = 1 - seen * seen * (3 - 2 * seen);
    const wide = Math.min(list.clientWidth, 1000);
    tags.forEach((tag, i) => {
      const x = Math.sin(i * 12.9 + 1) * wide * 0.16;
      const y = Math.cos(i * 7.3) * 74;
      tag.style.transform = loose ? `translate(${x * loose}px, ${y * loose}px) rotate(${Math.sin(i * 5.1) * 24 * loose}deg)` : '';
    });
    list.classList.toggle('is-set', seen > 0.93);
  };
  addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(place); } }, { passive: true });
  addEventListener('resize', place);
  still.addEventListener('change', place);
  place();

  // Then the highlights wander: one lets go, another lights up.
  let next = 0;
  const wander = () => {
    if (still.matches || document.hidden || !list.classList.contains('is-set')) return;
    const box = list.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const lit = tags.filter((tag) => tag.classList.contains('same')).sort((a, b) => (a.lit || 0) - (b.lit || 0));
    lit[0].classList.remove('same');
    // Steps of 5 through 13 pills, so the next one is never beside the last.
    do next = (next + 5) % tags.length; while (tags[next].classList.contains('same') || tags[next] === lit[0]);
    tags[next].classList.add('same');
    tags[next].lit = performance.now();
  };
  setInterval(wander, 900);
}
