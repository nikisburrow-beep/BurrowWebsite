// Used by every version of the page: the working demos and the Research Club form.

// Demos: load the app when its picture comes near the screen. Wide frames show
// the desktop app scaled to fit; on phones it runs at its real size.
{
  const mount = (box) => {
    const app = document.createElement('iframe');
    app.title = `Demo: ${box.dataset.title}`;
    app.src = box.dataset.demo;
    const fit = () => {
      const width = box.clientWidth;
      if (!width) return;
      const phone = 'phone' in box.dataset || matchMedia('(max-width: 767px)').matches;
      const own = phone ? width : Number(box.dataset.width) || (width < 900 ? 1024 : 1280);
      app.style.width = `${own}px`;
      app.style.height = `${(own * box.clientHeight) / width}px`;
      app.style.transform = `scale(${width / own})`;
    };
    new ResizeObserver(fit).observe(box);
    fit();
    addEventListener('message', (event) => {
      if (event.source === app.contentWindow && event.data === 'demo-ready') box.classList.add('is-ready');
    });
    box.append(app);
  };
  const near = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => { near.unobserve(e.target); mount(e.target); });
  }, { rootMargin: '500px' });
  document.querySelectorAll('.hl-demo').forEach((box) => near.observe(box));
}

// Research Club sign-up, on the pages that have one. Without JavaScript the form posts straight to Kit.
const form = document.querySelector('.hl-rc-form');
if (form) {
  const status = document.createElement('p');
  status.className = 'hl-rc-done';
  status.setAttribute('role', 'status');
  form.append(status);
  const live = /(^|\.)burrow\.world$/.test(location.hostname);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!live) {
      status.textContent = 'This is a preview, so nothing was sent.';
      return;
    }
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = '';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const body = await res.json();
      if (!res.ok || body.status === 'failed') throw new Error('Kit refused the sign-up');
      form.reset();
      status.textContent = 'You’re on the list. We’ll write when the first cohort opens.';
    } catch {
      status.textContent = 'That didn’t go through. Try again, or write to niki@burrow.world.';
    } finally {
      button.disabled = false;
    }
  });
}
