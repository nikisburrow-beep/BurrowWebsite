// Research Club sign-up. Without JavaScript the form posts straight to Kit.
{
  const form = document.getElementById('club-form');
  const status = document.getElementById('club-status');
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
