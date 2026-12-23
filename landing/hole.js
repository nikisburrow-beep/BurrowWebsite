// The hero's cards fall back into the hole as you scroll away from it, and climb
// out again when you scroll back. The page itself scrolls as normal.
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
