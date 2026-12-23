// writings/index.html#open-0 opens the first sample piece in the editor. The
// samples get new ids on every load, so wait for them to be stored. Then start
// at the title, with the saved thoughts open beside it where there is room.
{
  const n = location.hash.match(/^#open-(\d)$/)?.[1];
  if (n) {
    history.replaceState(null, "", "#/");
    addEventListener("demo-store", function go({ detail: [, value] }) {
      const id = value.startsWith("{") && JSON.parse(value).writings?.[n]?.id;
      if (!id) return;
      removeEventListener("demo-store", go);
      location.hash = `#/w/${id}`;
      const look = setInterval(() => {
        const title = document.querySelector("textarea, h1, [contenteditable]");
        const thoughts = document.querySelector('[aria-label="Open thoughts"]');
        if (!title || !thoughts) return;
        clearInterval(look);
        if (innerWidth >= 1000) thoughts.click();
        setTimeout(() => {
          const box = [document.getElementById("root"), document.scrollingElement].find((e) => e.scrollHeight > e.clientHeight);
          box?.scrollTo(0, box.scrollTop + title.getBoundingClientRect().top - 150);
        }, 500);
      }, 100);
    });
  }
}
