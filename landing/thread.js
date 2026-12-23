// The thread: one line from under "leads" in the headline, down the margins, into the pink footer.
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
  // The footer rises to meet the thread over the last stretch.
  const pour = document.querySelector('.pour');
  const paint = () => {
    path.style.strokeDashoffset = total - drawn;
    pour.style.scale = `1 ${total ? Math.min(1, Math.max(0, 1 - (total - drawn) / 160)) : 0}`;
  };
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
    const tight = width < 1360; // less room between sections, so smaller loops
    const inset = phone ? 14 : Math.max(18, Math.min(width * 0.026, 44));
    const lead = at(document.querySelector('h1 u'));
    const points = [];
    const curve = (a, b, c, d, n) => Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n;
      const u = 1 - t;
      return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]);
    });
    const add = (list) => points.push(...(points.length ? list.slice(1) : list));

    // Everything the thread should keep clear of: words, buttons and fields. It may tuck
    // a little way behind the cards and the demo, the way a real thread would.
    const SOLID = '.bw, .piece, .reader, .hl-demo, .map, .note, .hole';
    const taken = [];
    const range = document.createRange();
    const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    const take = (r, by) => {
      if (r.width > 2 * by && r.height > 2 * by) {
        taken.push([r.left - box.left + by, r.top - box.top + by, r.right - box.left - by, r.bottom - box.top - by]);
      }
    };
    while (walk.nextNode()) {
      const text = walk.currentNode;
      if (!text.data.trim() || text.parentElement.closest(`${SOLID}, style, script`)) continue;
      range.selectNodeContents(text);
      for (const r of range.getClientRects()) take(r, 0);
    }
    main.querySelectorAll('.btn, .windows img, input, form button').forEach((el) => take(el.getBoundingClientRect(), 0));
    main.querySelectorAll('.bw, .piece, .reader, .hl-demo, .map').forEach((el) => { if (!el.closest('.hole, .drift')) take(el.getBoundingClientRect(), phone ? 10 : 34); });
    const room = phone ? 9 : 20;
    const hits = (list) => {
      const top = Math.min(...list.map((q) => q[1])) - room;
      const low = Math.max(...list.map((q) => q[1])) + room;
      const near = taken.filter((r) => r[3] > top && r[1] < low);
      return list.filter(([x, y]) => near.some((r) => x > r[0] - room && x < r[2] + room && y > r[1] - room && y < r[3] + room)).length;
    };

    // A turn runs from the middle of the page out to a margin, or back. `full` is how far it
    // swells toward a corner: 0.55 is an ellipse, and the least that clears the words is used.
    const turn = (from, slope, to, full) => curve(from, [from[0] + (to[0] - from[0]) * full, from[1] + Math.abs(to[0] - from[0]) * full * slope * Math.sign(to[1] - from[1])],
      [to[0], to[1] - (to[1] - from[1]) * full], to, 40);
    const FULL = [0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.86, 0.92];
    const best = (make) => {
      let pick = null;
      for (const full of FULL) {
        const list = make(full);
        const cost = full + hits(list) * 0.15;
        if (!pick || cost < pick.cost - 1e-6) pick = { list, cost };
      }
      return pick;
    };

    // The thread passes through the gap above each section, turning a loop in every other one.
    const sections = [...main.querySelectorAll('[data-side]')];
    const slope = phone ? 0.2 : 0.12;
    const size = Math.max(26, Math.min(54, width * 0.037));
    const gaps = sections.map((section, i) => {
      const { top } = at(section);
      const above = Math.max(...taken.filter((r) => r[3] < top + 1).map((r) => r[3]), i ? 0 : at(document.querySelector('.hole')).bottom);
      const below = Math.min(...taken.filter((r) => r[1] > top).map((r) => r[1]));
      const loops = i % 2 === 1;
      return { x: width * (loops ? 0.53 : 0.47), y: (above + below) / 2 + (loops ? size * 0.6 : 0), loops };
    });
    // On each side it swings out to the margin, or right off the page and back when the
    // section is too full to round the corners within it.
    const swing = (left, from, to, first) => {
      let pick = null;
      for (const out of [inset, inset * 0.4, -width * 0.05 - 30, -width * 0.12 - 40, -width * 0.24 - 40]) {
        const edge = [left ? out : width - out, (from[1] + to[1]) / 2];
        const one = best((full) => turn(from, first ? 0 : slope, edge, full));
        const two = best((full) => turn(to, slope, edge, full));
        const cost = one.cost + two.cost + (out < 0 ? 0.25 - out / width / 2 : 0);
        if (!pick || cost < pick.cost - 1e-6) pick = { cost, list: [...one.list, ...two.list.reverse().slice(1)] };
      }
      return pick.list;
    };
    const start = [lead.left, lead.bottom + (phone ? 2 : 4)];
    let from = start;
    gaps.forEach(({ x, y, loops }, i) => {
      const left = i > 0 && sections[i - 1].dataset.side === 'l';
      const way = left ? 1 : -1;
      if (loops) {
        // Dip, rise through the crossing, round the loop, and fall away through it again.
        const before = [x - way * size * 1.9, y + size * 0.42];
        const after = [x + way * size * 1.9, y + size * 0.72];
        const [across, up] = [way * size * 0.8, size * 0.56];
        const top = [x, y - size * 1.75];
        add(swing(left, from, before, i === 0));
        add(curve(before, [before[0] + way * size * 0.9, before[1] + slope * size * 0.9], [x - across, y + up], [x, y], 24));
        add(curve([x, y], [x + across * 1.35, y - up * 1.35], [top[0] + across, top[1]], top, 24));
        add(curve(top, [top[0] - across, top[1]], [x - across * 1.35, y - up * 1.35], [x, y], 24));
        add(curve([x, y], [x + across, y + up], [after[0] - way * size * 0.9, after[1] - slope * size * 0.9], after, 24));
        from = after;
      } else {
        add(swing(left, from, [x, y], i === 0));
        from = [x, y];
      }
    });
    // The last stretch swings out once more and drops straight into the footer.
    const end = [width / 2, box.height - 64];
    const left = sections[sections.length - 1].dataset.side === 'l';
    let tail = null;
    for (const out of [inset, inset * 0.4, -width * 0.05 - 30]) {
      for (const at2 of [0.4, 0.5, 0.6]) {
        const edge = [left ? out : width - out, from[1] + (end[1] - from[1]) * at2];
        const one = best((full) => turn(from, slope, edge, full));
        const two = best((full) => curve(edge, [edge[0], edge[1] + (end[1] - edge[1]) * full], [end[0], end[1] - (end[1] - edge[1]) * (1.05 - full)], end, 40));
        const cost = one.cost + two.cost + (out < 0 ? 0.1 : 0);
        if (!tail || cost < tail.cost) tail = { cost, list: [...one.list, ...two.list.slice(1)] };
      }
    }
    add(tail.list);
    add([end, [end[0], box.height - 32], [end[0], box.height]]);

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

    const line = soften(points, tight ? 16 : 28);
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

// The windows light up one after another, and the panel below says who lives there. Hovering a
// window holds it there. Picking one stops the round and hands that thinker the margin notes.
{
  const row = document.querySelector('.windows');
  const windows = [...row.querySelectorAll('[data-thinker]')];
  const thinkers = windows.map((w) => JSON.parse(w.dataset.thinker));
  const panel = document.querySelector('.you');
  const [title, line] = panel.querySelectorAll('p');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let on = windows.findIndex((w) => w.getAttribute('aria-pressed') === 'true');
  let picked = false;
  let held = false;
  let turning = 0;

  const fill = ({ name, tag, line: says }) => {
    title.querySelector('b').textContent = `The ${name}`;
    title.querySelector('i').textContent = tag;
    line.textContent = says;
  };
  // Keep the lit window in sight where the row scrolls sideways, without moving the page.
  const reveal = (behavior) => {
    const w = windows[on];
    row.scrollTo({ left: w.offsetLeft - row.offsetLeft - (row.clientWidth - w.clientWidth) / 2, behavior });
  };
  const show = (i) => {
    if (i === on) return;
    on = i;
    windows.forEach((w, k) => w.classList.toggle('is-on', k === on));
    panel.classList.add('is-turning');
    clearTimeout(turning);
    turning = setTimeout(() => { fill(thinkers[on]); panel.classList.remove('is-turning'); }, 180);
  };
  const pick = (i) => {
    picked = true;
    panel.setAttribute('aria-live', 'polite');
    show(i);
    windows.forEach((w, k) => w.setAttribute('aria-pressed', k === i));
    document.querySelectorAll('[data-note]').forEach((note) => {
      // A note marked `data-other` is a second opinion: always a different thinker from the one picked.
      const writer = thinkers[(i + Number(note.dataset.other || 0)) % thinkers.length];
      note.querySelector('b').textContent = `the ${writer.name}`;
      note.querySelector('span').textContent = writer.notes[note.dataset.note];
      note.classList.remove('is-new');
      void note.offsetWidth;
      note.classList.add('is-new');
    });
  };

  // Make room for the longest thinker, so nothing below shifts as they change.
  let width = 0;
  const fit = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    panel.style.minHeight = title.style.minWidth = '';
    let tall = 0;
    let wide = 0;
    thinkers.forEach((t) => { fill(t); wide = Math.max(wide, title.offsetWidth); });
    if (panel.parentElement.offsetWidth > 1100) title.style.minWidth = `${Math.ceil(wide)}px`;
    thinkers.forEach((t) => { fill(t); tall = Math.max(tall, panel.offsetHeight); });
    panel.style.minHeight = `${tall}px`;
    fill(thinkers[on]);
  };

  windows.forEach((w, i) => {
    w.addEventListener('click', () => pick(i));
    w.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { held = true; show(i); } });
    w.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { held = false; if (picked) show(windows.findIndex((p) => p.getAttribute('aria-pressed') === 'true')); } });
    w.addEventListener('focus', () => { if (w.matches(':focus-visible')) { held = true; show(i); } });
    w.addEventListener('blur', () => { held = false; });
  });
  row.addEventListener('touchstart', () => { held = true; }, { passive: true });
  row.addEventListener('touchend', () => { setTimeout(() => { held = false; }, 2500); }, { passive: true });
  setInterval(() => {
    if (picked || held || still.matches || document.hidden) return;
    const box = row.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    show((on + 1) % windows.length);
    if (row.scrollWidth > row.clientWidth) reveal('smooth');
  }, 1500);

  windows[on].classList.add('is-on');
  document.fonts.ready.then(fit);
  addEventListener('resize', fit);
  reveal('instant');
}
