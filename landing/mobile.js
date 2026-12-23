// The phone page's own parts: the menu, the swipe row and the trail between cards.
{
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.menu summary')) menu.open = false;
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') menu.open = false; });
}

// Swiping lights up the name of the tile in view; tapping a name slides to it.
{
  const grid = document.querySelector('.grid');
  const picks = [...document.querySelectorAll('.picks button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const go = (i) => grid.scrollTo({ left: i * (grid.children[1].offsetLeft - grid.children[0].offsetLeft), behavior: still.matches ? 'auto' : 'smooth' });
  const now = () => Math.round(grid.scrollLeft / (grid.children[1].offsetLeft - grid.children[0].offsetLeft));
  picks.forEach((pick, i) => pick.addEventListener('click', () => go(i)));
  grid.addEventListener('scroll', () => picks.forEach((pick, i) => pick.setAttribute('aria-pressed', i === now())), { passive: true });
  grid.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || event.target !== grid) return;
    event.preventDefault();
    go(Math.min(picks.length - 1, Math.max(0, now() + step)));
  });
}

// One line through the middle of every card and note, curving from side to side.
{
  const web = document.querySelector('.web');
  const line = web.querySelector('svg');
  const stops = [...web.children].slice(1);
  const draw = () => {
    const points = stops.map((el) => [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2]);
    line.innerHTML = `<path d="M${points[0]}${points.slice(1).map(([x, y], i) => {
      const [px, py] = points[i];
      const half = (y - py) / 2;
      return `C${px} ${py + half} ${x} ${y - half} ${x} ${y}`;
    }).join('')}"/>`;
  };
  new ResizeObserver(draw).observe(web);
}
