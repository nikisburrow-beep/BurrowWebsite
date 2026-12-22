// The small map: Burrow's map cards and connection lines (MapNode.tsx and
// ConnectionLine.tsx in the app), drawn on the page. A mouse can drag the cards.
document.querySelectorAll('.map').forEach((map) => {
  const nodes = [...map.querySelectorAll('.node')];
  const lines = map.querySelector('.lines');
  const links = map.dataset.links.split(' ').map((pair) => pair.split('-').map(Number));
  const center = (node) => [node.offsetLeft, node.offsetTop];

  const draw = () => {
    lines.innerHTML = links.filter((pair) => pair.every((i) => nodes[i].offsetWidth)).map(([a, b]) => {
      const [x1, y1] = center(nodes[a]);
      const [x2, y2] = center(nodes[b]);
      const [dx, dy] = [x2 - x1, y2 - y1];
      const length = Math.hypot(dx, dy) || 1;
      const bend = Math.min(length * 0.15, 40);
      const cx = (x1 + x2) / 2 - (dy / length) * bend;
      const cy = (y1 + y2) / 2 + (dx / length) * bend;
      return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}"/>`;
    }).join('');
  };
  new ResizeObserver(draw).observe(map);

  nodes.forEach((node) => node.addEventListener('pointerdown', (down) => {
    if (down.pointerType !== 'mouse' || down.button !== 0) return;
    down.preventDefault();
    node.setPointerCapture(down.pointerId);
    nodes.forEach((n) => n.classList.toggle('is-top', n === node));
    const [x, y] = center(node);
    const [halfW, halfH] = [node.offsetWidth / 2, node.offsetHeight / 2];
    const keep = (value, half, size) => Math.min(Math.max(value, half), size - half);
    const move = (event) => {
      node.style.setProperty('--x', `${(keep(x + event.clientX - down.clientX, halfW, map.clientWidth) / map.clientWidth) * 100}%`);
      node.style.setProperty('--y', `${(keep(y + event.clientY - down.clientY, halfH, map.clientHeight) / map.clientHeight) * 100}%`);
      draw();
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('lostpointercapture', () => node.removeEventListener('pointermove', move), { once: true });
  }));
});
