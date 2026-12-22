// The thread: one line from under "leads" in the headline, down the margins, to "try burrow".
// It draws itself as the reader scrolls and never moves the page.
{
  const main = document.querySelector('main');
  const path = document.querySelector('.thread path');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const STEP = 10; // pixels of page between two entries in `reach`
  let level = []; // how far along the thread is at each point down the page
  let reach = []; // the same, with the sideways stretches evened out
  let total = 0;
  let drawn = 0;
  let clock = 0;

  const read = (list, at) => {
    const i = Math.max(0, Math.min(list.length - 1, Math.floor(at / STEP)));
    const next = Math.min(list.length - 1, i + 1);
    return list[i] + (list[next] - list[i]) * Math.min(1, Math.max(0, at / STEP - i));
  };
  const goal = () => {
    if (still.matches) return total;
    const above = main.getBoundingClientRect().top;
    // At the top of the page the end of the thread is already below the screen, so it reads
    // as a line leading somewhere. It comes into view once the reader starts to follow it.
    const ahead = 0.36 * Math.max(0, 1 - scrollY / innerHeight) ** 2;
    const offscreen = read(level, innerHeight + 80 - (above + scrollY));
    return Math.max(offscreen, read(reach, innerHeight * (0.74 + ahead) - above));
  };
  const paint = () => { path.style.strokeDashoffset = total - drawn; };
  // Ease toward the goal, so a flick of the wheel becomes a glide.
  const tick = (now) => {
    const gap = goal() - drawn;
    const dt = Math.min(50, now - clock || 16);
    clock = now;
    if (Math.abs(gap) < 0.5 || still.matches) { drawn += gap; clock = 0; paint(); return; }
    drawn += gap * (1 - Math.exp(-dt / 420));
    paint();
    requestAnimationFrame(tick);
  };
  const wake = () => { if (!clock) { clock = performance.now(); requestAnimationFrame(tick); } };

  const lay = () => {
    const box = main.getBoundingClientRect();
    const at = (el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top, width: r.width };
    };
    const width = box.width;
    const phone = width < 768;
    const tight = width < 1360; // less room between sections, so smaller loops and turns
    const inset = phone ? 14 : Math.max(20, Math.min(width * 0.038, 62));
    const lead = at(document.querySelector('h1 u'));
    const under = lead.bottom - lead.width * 0.01;
    const button = at(document.querySelector('.huge'));
    const points = [];
    let x = width - inset;
    let y = 0;

    // Every stretch is laid as points; one smooth curve is run through all of them at the end.
    const bend = (a, b, c, d, n) => {
      for (let i = points.length ? 1 : 0; i <= n; i += 1) {
        const t = i / n;
        const u = 1 - t;
        points.push([0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]));
      }
      [x, y] = d;
    };
    // Straight down a margin.
    const hang = (to) => {
      const long = to - y;
      if (long < 1) return;
      const n = Math.ceil(long / 45);
      for (let i = 1; i <= n; i += 1) points.push([x, y + (long * i) / n]);
      y = to;
    };
    // Across to the other margin above a section. Every other time it turns a loop on the way.
    const cross = (to, top, bottom, loops) => {
      hang(top);
      const n = 120;
      const r = loops ? Math.max(28, Math.min(56, width * 0.038)) : 0;
      const bump = (t) => (t > 0.24 && t < 0.76 ? Math.sin(((t - 0.24) / 0.52) * Math.PI) ** 2 : 0);
      let [go, turn] = [[0], [0]];
      for (let i = 0; i < n; i += 1) {
        const b = bump((i + 0.5) / n);
        go.push(go[i] + 1 - (loops ? 0.97 * b : 0));
        turn.push(turn[i] + b);
      }
      const from = x;
      const start = y;
      for (let i = 1; i <= n; i += 1) {
        const t = go[i] / go[n];
        const angle = (turn[i] / turn[n]) * 2 * Math.PI;
        const over = t * t * (3 - 2 * t);
        const down = 3 * t * (1 - t) ** 2 * 0.86 + 3 * t * t * (1 - t) * 0.14 + t ** 3;
        points.push([
          from + (to - from) * over + Math.sign(to - from) * r * Math.sin(angle),
          start + (bottom - start) * down - r * (1 - Math.cos(angle)),
        ]);
      }
      [x, y] = [to, bottom];
    };
    // Round off every change of direction: even spacing, then a soft average along the line.
    const soften = (list, spread) => {
      const gap = 6;
      const even = [list[0]];
      let carry = 0;
      for (let i = 1; i < list.length; i += 1) {
        const [a, b] = [list[i - 1], list[i]];
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
        let at = gap - carry;
        for (; at <= long; at += gap) even.push([a[0] + ((b[0] - a[0]) * at) / long, a[1] + ((b[1] - a[1]) * at) / long]);
        carry = long - (at - gap);
      }
      even.push(list[list.length - 1]);
      const soft = even.map((_, i) => {
        const reachable = Math.min(Math.ceil((spread * 3) / gap), i, even.length - 1 - i);
        const sum = [0, 0, 0];
        for (let k = -reachable; k <= reachable; k += 1) {
          const weight = Math.exp(-0.5 * ((k * gap) / spread) ** 2);
          sum[0] += even[i + k][0] * weight;
          sum[1] += even[i + k][1] * weight;
          sum[2] += weight;
        }
        return [sum[0] / sum[2], sum[1] / sum[2]];
      });
      return soft.filter((_, i) => i % 3 === 0 || i === soft.length - 1);
    };

    const reachX = width - inset;
    bend([lead.left, under + 4], [lead.right + (reachX - lead.right) * 0.55, under - 6], [reachX, under - 4], [reachX, under + (phone ? 270 : 400)], 40);
    main.querySelectorAll('[data-side]').forEach((section, i) => {
      const { top } = at(section);
      const pad = parseFloat(getComputedStyle(section).paddingTop);
      const spare = tight ? 42 : 80;
      cross(section.dataset.side === 'l' ? inset : width - inset, top - spare, top + pad + (tight ? 40 : 100), i % 2 === 1);
    });
    const end = button.left + button.width / 2;
    const drop = tight ? 215 : 330;
    hang(button.top - drop);
    bend([x, y], [x, y + drop * 0.7], [end, button.top - drop * 0.58], [end, button.top + 20], 26);

    const line = soften(points, tight ? 16 : 30);
    const f = (v) => v.toFixed(1);
    let d = `M ${f(line[0][0])} ${f(line[0][1])}`;
    for (let i = 0; i < line.length - 1; i += 1) {
      const [a, b, c, e] = [line[i - 1] || line[i], line[i], line[i + 1], line[i + 2] || line[i + 1]];
      d += ` C ${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    path.setAttribute('d', d);
    total = path.getTotalLength();
    path.style.strokeDasharray = total;

    // The thread keeps level with the reader. Where it runs sideways that would send it
    // racing across the page, so its pace is evened out over most of a screen of scrolling.
    level = [];
    let low = 0;
    const n = 1600;
    for (let i = 0; i <= n; i += 1) {
      const length = (total * i) / n;
      low = Math.max(low, path.getPointAtLength(length).y);
      while (level.length * STEP <= low) level.push(length);
    }
    const last = Math.ceil(box.height / STEP);
    while (level.length <= last) level.push(total);
    const first = Math.floor(points[0][1] / STEP);
    level.fill(level[first + 1], 0, first + 1);
    const even = (list, spread) => {
      const sum = [0];
      list.forEach((v) => sum.push(sum[sum.length - 1] + v));
      return list.map((_, i) => {
        const span = Math.min(spread, i, list.length - 1 - i);
        return (sum[i + span + 1] - sum[i - span]) / (span * 2 + 1);
      });
    };
    reach = even(even(level, 26), 22);
    if (!drawn || still.matches) { drawn = goal(); paint(); } else { drawn = Math.min(drawn, total); paint(); wake(); }
  };

  new ResizeObserver(lay).observe(main);
  document.fonts.ready.then(lay);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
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
