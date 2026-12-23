// Runs first in both demos (Burrow and Writings) and makes them good guests in
// the landing page: nothing they do may move, block or outlive the page.
{
  const root = document.documentElement;
  // `?type=page` sets the app in the landing page's two typefaces.
  if (new URLSearchParams(location.search).get("type") === "page") root.classList.add("page-type");
  const base = new URL(".", document.currentScript.src).href;

  // Storage lives in memory, so every visit starts the same (and in the light
  // theme, like the page), nothing is left in the visitor's browser, and the
  // demos still run where storage is blocked.
  const memory = (seed) => {
    const m = new Map(seed);
    return {
      getItem: (k) => m.get(String(k)) ?? null,
      setItem: (k, v) => { m.set(String(k), String(v)); dispatchEvent(new CustomEvent("demo-store", { detail: [k, v] })); },
      removeItem: (k) => { m.delete(String(k)); },
      clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; },
    };
  };
  Object.defineProperty(window, "localStorage", { value: memory([["burrow-theme", "light"]]) });
  Object.defineProperty(window, "sessionStorage", { value: memory() });

  // The page owns scrolling: a demo scrolls only once someone clicks into it,
  // and lets go when the pointer leaves or it goes off screen. The app's maps
  // zoom on the wheel, so they see the wheel only with Ctrl or Cmd held, which
  // is also what a trackpad pinch sends.
  let touched = false;
  const wake = (e) => { if (!e.isTrusted) return; touched = true; root.classList.add("is-on"); };
  const letGo = () => root.classList.remove("is-on");
  addEventListener("pointerdown", () => { touched = true; }, true);
  addEventListener("click", wake, true);
  addEventListener("keydown", wake, true);
  root.addEventListener("mouseleave", letGo);
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) letGo(); }).observe(root);
  addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true, passive: true });

  // Inside a frame, focusing or revealing something also scrolls the page
  // around it. Focus waits for a first click, and revealing stays inside.
  const focus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (o) { if (touched) focus.call(this, { ...o, preventScroll: true }); };
  Element.prototype.scrollIntoView = function () {
    let box = this.parentElement;
    while (box && !(box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
    if (!box) return;
    const a = this.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) box.scrollBy({ top: a.top - b.top - (b.height - a.height) / 2 });
  };

  // Burrow and Writings link to each other by full address. Here, that means
  // the other demo; anywhere else opens in its own tab.
  addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || a.target === "_blank") return;
    const url = new URL(a.href);
    if (url.origin === location.origin && url.pathname === location.pathname) return;
    e.preventDefault();
    const to = url.pathname.split("/")[1];
    if (to === "writings") location.href = `${base}writings/index.html`;
    else if (["", "library", "thinking", "collections"].includes(to)) location.href = `${base}index.html#${to || "home"}`;
    else open("https://app.burrow.world", "_blank", "noopener");
  });
}

// Tell the page when there is something to see, so it can swap out the picture.
{
  const look = setInterval(() => {
    if ((document.getElementById("root")?.innerText.length ?? 0) < 120) return;
    clearInterval(look);
    setTimeout(() => parent.postMessage("demo-ready", "*"), 500);
  }, 150);
}
