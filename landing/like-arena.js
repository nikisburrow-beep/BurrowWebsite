// "Burrow is": the plus adds another definition until they run out.
{
  const list = document.getElementById('defs');
  const more = [
    'The home you return to when you’re ready to know what you actually think',
    'A rabbit hole with a floor',
    'Somewhere to put the question you’re still turning over',
    'What happens after you save something',
  ];
  const item = document.createElement('li');
  const plus = document.createElement('button');
  plus.type = 'button';
  plus.textContent = '+';
  plus.setAttribute('aria-label', 'Another definition');
  item.append(plus);
  list.append(item);
  plus.addEventListener('click', () => {
    const next = document.createElement('li');
    next.textContent = more.shift();
    item.before(next);
    if (!more.length) item.remove();
  });
}

// Topics: pick one to see three cards from it.
{
  const topics = [...document.querySelectorAll('.topics button')];
  topics.forEach((topic) => topic.addEventListener('click', () => {
    topics.forEach((t) => {
      t.setAttribute('aria-pressed', t === topic);
      document.getElementById(t.dataset.show).hidden = t !== topic;
    });
  }));
}
