// The thread: one line from under "leads" in the headline, down the margins, to "try burrow".
// It draws itself as the reader scrolls and never moves the page.
{
  const main = document.querySelector('main');
  const path = document.querySelector('.thread path');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let marks = [];
  let total = 0;

  const draw = () => {
    if (still.matches) { path.style.strokeDashoffset = 0; return; }
    const seen = innerHeight * 0.72 - main.getBoundingClientRect().top;
    const next = marks.findIndex(([y]) => y > seen);
    let drawn = total;
    if (next === 0) drawn = marks[0][1];
    if (next > 0) {
      const [[y0, l0], [y1, l1]] = [marks[next - 1], marks[next]];
      drawn = l0 + ((seen - y0) / (y1 - y0 || 1)) * (l1 - l0);
    }
    path.style.strokeDashoffset = total - drawn;
  };

  const lay = () => {
    const box = main.getBoundingClientRect();
    const at = (el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top, width: r.width };
    };
    const width = box.width;
    const inset = width < 768 ? 13 : Math.max(18, Math.min(width * 0.038, 62));
    const lead = at(document.querySelector('h1 u'));
    const under = lead.bottom - lead.width * 0.02;
    const goal = at(document.querySelector('.huge'));

    let x = width - inset;
    let y = under + 170;
    const w = lead.width;
    let d = `M ${lead.left} ${under} C ${lead.left + w * 0.3} ${under + w * 0.07} ${lead.left + w * 0.6} ${under - w * 0.04} ${lead.right} ${under}`
      + ` C ${lead.right + (x - lead.right) * 0.6} ${under + w * 0.06} ${x} ${under + 40} ${x} ${y}`;

    // Down a margin, wandering a little so it hangs like yarn.
    const hang = (to) => {
      const steps = Math.max(1, Math.round((to - y) / 560)) * 2;
      const step = (to - y) / steps;
      const sway = width < 768 ? 4 : 12;
      for (let i = 0; i < steps; i += 1) {
        const lean = [1, -1, -1, 1][i % 4] * sway;
        d += ` c 0 ${step * 0.4} ${lean} ${step * 0.6} ${lean} ${step}`;
      }
      y = to;
    };
    // Across to the other margin in the empty space above a section. Every other time it curls.
    const cross = (to, top, bottom, curls) => {
      hang(top);
      const way = Math.sign(to - x);
      const span = Math.abs(to - x);
      const px = (part) => x + way * span * part;
      const mid = (top + bottom) / 2;
      const tall = bottom - top;
      if (curls) {
        const s = Math.min(1, tall / 150) * (width < 768 ? 0.75 : 1.15);
        const cx = px(0.62) - way * 55 * s;
        const cy = mid + 14 * s;
        d += ` C ${x} ${top + tall * 0.75} ${px(0.3)} ${cy - 8 * s} ${cx} ${cy}`
          + ` c ${way * 90 * s} ${8 * s} ${way * 82 * s} ${-66 * s} ${way * 40 * s} ${-60 * s}`
          + ` c ${-way * 40 * s} ${6 * s} ${-way * 18 * s} ${62 * s} ${way * 70 * s} ${56 * s}`
          + ` S ${to} ${bottom - tall * 0.45} ${to} ${bottom}`;
      } else {
        d += ` C ${x} ${top + tall * 0.95} ${px(0.22)} ${mid + tall * 0.1} ${px(0.5)} ${mid} S ${to} ${bottom - tall * 0.95} ${to} ${bottom}`;
      }
      [x, y] = [to, bottom];
    };
    main.querySelectorAll('[data-side]').forEach((section, i) => {
      const { top } = at(section);
      const pad = parseFloat(getComputedStyle(section).paddingTop);
      cross(section.dataset.side === 'l' ? inset : width - inset, top + pad * 0.06, top + pad * 0.94, i % 2 === 0);
    });
    const end = goal.left + goal.width / 2;
    const drop = goal.top - 170;
    hang(drop);
    d += ` C ${x} ${drop + 130} ${end} ${goal.top - 110} ${end} ${goal.top + 20}`;

    path.setAttribute('d', d);
    total = path.getTotalLength();
    path.style.strokeDasharray = total;
    marks = [];
    let low = 0;
    for (let i = 0; i <= 700; i += 1) {
      const length = (total * i) / 700;
      const { y } = path.getPointAtLength(length);
      if (y >= low) { marks.push([y, length]); low = y; }
    }
    draw();
  };

  new ResizeObserver(lay).observe(main);
  document.fonts.ready.then(lay);
  let waiting = false;
  addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; draw(); });
  }, { passive: true });
}

// Pick a window: the panel and every margin note change to that thinker.
{
  const windows = [...document.querySelectorAll('[data-thinker]')];
  const [title, line] = document.querySelectorAll('.you p');
  const show = (picked) => {
    const thinker = JSON.parse(picked.dataset.thinker);
    windows.forEach((w) => w.setAttribute('aria-pressed', w === picked));
    title.querySelector('b').textContent = `The ${thinker.name}`;
    title.querySelector('i').textContent = thinker.tag;
    line.textContent = thinker.line;
    document.querySelectorAll('[data-note]').forEach((note) => {
      note.querySelector('b').textContent = `the ${thinker.name}`;
      note.querySelector('span').textContent = thinker.notes[note.dataset.note];
      note.classList.remove('is-new');
      void note.offsetWidth;
      note.classList.add('is-new');
    });
  };
  windows.forEach((w) => w.addEventListener('click', () => show(w)));
  // On phones the row scrolls sideways, so start it at the thinker already picked.
  const row = document.querySelector('.windows');
  const first = row.querySelector('[aria-pressed=true]');
  row.scrollLeft = first.offsetLeft - row.offsetLeft - (row.clientWidth - first.clientWidth) / 2;
}
