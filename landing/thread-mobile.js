// The phone page's own parts: the menu, and the line between linked cards.
{
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.menu summary')) menu.open = false;
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') menu.open = false; });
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
