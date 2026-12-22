// Nothing here listens to or changes scrolling.

// The five steps: click, tap or use the arrow keys.
{
  const tabs = [...document.querySelectorAll('.hl-how-tabs [role=tab]')];
  const show = (index, focus) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', on);
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tabs[index].focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      show((i + step + tabs.length) % tabs.length, true);
    });
  });
}

// Phones: the trial button shows once the hero's own button is off screen.
{
  const trial = document.querySelector('.hl-trial');
  const own = new Set();
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? own.add(e.target) : own.delete(e.target)));
    trial.hidden = own.size > 0;
  });
  document.querySelectorAll('.hl-hero, .hl-rc, .hl-plans, .hl-close').forEach((el) => watch.observe(el));
}

// Research Club sign-up. Without JavaScript the form posts straight to Kit.
{
  const form = document.querySelector('.hl-rc-form');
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
