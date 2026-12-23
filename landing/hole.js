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
  let start, end, shape, waiting = false;

  const measure = () => {
    // Done while the heading is still on screen, even on a short one.
    const bottom = out.getBoundingClientRect().bottom + scrollY - innerHeight;
    end = Math.min(bottom + innerHeight * 0.3, title.getBoundingClientRect().top + scrollY - 50);
    start = Math.min(bottom - 50, end - 200);
    // Cards below the hole's near edge are out of sight.
    const w = out.clientWidth, rx = mouth.offsetWidth / 2, ry = mouth.offsetHeight / 2, y = out.clientHeight - ry;
    shape = `path("M0 0H${w}V${y}H${w / 2 + rx}A${rx} ${ry} 0 0 1 ${w / 2 - rx} ${y}H0Z")`;
    place();
  };
  const place = () => {
    waiting = false;
    // 0 as the hole comes into view, 1 with the row landed.
    const seen = still.matches ? 1 : clamp((scrollY - start) / (end - start));
    row.style.clipPath = seen < 1 ? shape : '';
    const open = clamp(seen / 0.16) * clamp((1 - seen) / 0.16);
    mouth.style.scale = `${open * (2 - open)}`;
    const middle = row.scrollLeft + row.clientWidth / 2;
    const reach = mouth.offsetWidth / 2 - 130;
    items.forEach(({ card, name, li }, i) => {
      const t = clamp((seen - 0.08 - (i * 3 % items.length) / items.length * 0.24) / 0.52);
      if (t === 1) {
        card.style.transform = '';
      } else {
        const home = li.offsetLeft + li.offsetWidth / 2 - middle;
        const from = Math.max(-reach, Math.min(reach, home * 0.4));
        // Clear of the hole's edge before it spreads out sideways.
        const side = clamp((t - 0.28) / 0.72);
        const x = (from - home) * (1 - side * side * (3 - 2 * side));
        // Up and over: out of the hole, a little too high, then down into place.
        const up = clamp(t / 0.6), down = clamp((t - 0.6) / 0.4);
        const deep = card.offsetHeight + 90;
        const y = t < 0.6 ? deep - (deep + 70) * (1 - (1 - up) ** 2) : -70 * (1 - down * down);
        card.style.transform = `translate(${x}px, ${y}px) rotate(${(i % 2 ? 10 : -10) * (1 - t)}deg) scale(${0.72 + 0.28 * t})`;
      }
      name.style.opacity = clamp((seen - 0.94) / 0.06);
    });
  };
  addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(place); } }, { passive: true });
  row.addEventListener('scroll', place, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  new ResizeObserver(measure).observe(document.body);
  still.addEventListener('change', place);
  measure();
}
