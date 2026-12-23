// One Burrow screen, running the app's own components on demo data. The landing
// page shows this in a frame: index.html#library, #thinking, and so on. How a
// frame shares scrolling with the page around it is in public/still.js.
import ReactDOM from "react-dom/client";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import "@app/styles/index.css";
import "./demo.css";
import { ThemeProvider } from "@app/app/components/ThemeProvider";
import { BurrowProvider, useBurrow } from "@app/app/components/BurrowStore";
import { AuthProvider } from "@app/app/lib/auth/AuthProvider";
import { SubscriptionProvider } from "@app/app/lib/useSubscription";
import { ResurfaceProvider } from "@app/app/lib/useResurface";
import { RootLayout } from "@app/app/components/RootLayout";
import { RitualToast } from "@app/app/components/RitualToast";
import { HomePage } from "@app/app/components/HomePage";
import { LibraryPage } from "@app/app/components/LibraryPage";
import { MapPage } from "@app/app/components/MapPage";
import { ThoughtSpacePage } from "@app/app/components/ThoughtSpacePage";
import { CollectionsPage } from "@app/app/components/CollectionsPage";
import { CollectionDetailPage } from "@app/app/components/CollectionDetailPage";
import { PublicCollectionPage } from "@app/app/components/PublicCollectionPage";
import { SearchHubPage } from "@app/app/components/SearchHubPage";
import { id } from "./seed";

const SCREENS: Record<string, string> = {
  home: "/", library: "/library", map: `/collections/${id("c0110002")}?view=map`, thinking: "/thinking",
  collections: "/collections", collection: "/c/bad-memory",
};
const screen = location.hash.slice(1);

/** Pages the demo leaves out (settings, pricing...) and unknown links. */
const Elsewhere = () => (
  <div className="demo-elsewhere">
    <p>This part isn’t in the demo.</p>
    <a href="https://app.burrow.world" target="_blank" rel="noopener">Open Burrow ↗</a>
  </div>
);

// The public collection page as a visitor sees it, without a member's menus.
document.documentElement.classList.toggle("is-public", screen === "collection");

// Open the map on the whole collection, a step closer so the cards can be read,
// and without the list beside it.
if (screen === "map") {
  const press = (el?: Element | null) => (el as HTMLElement | null)?.click();
  const ready = setInterval(() => {
    const fit = document.querySelector('[title="Fit to view"]');
    if (!fit) return;
    clearInterval(ready);
    setTimeout(() => { press(document.querySelector('[aria-label="Collapse search"]')); setTimeout(() => {
      press(document.querySelector('[title="Fit to view"]'));
      const { innerWidth: x, innerHeight: y } = window;
      const map = document.elementFromPoint(x / 2, y / 2);
      setTimeout(() => map?.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, ctrlKey: true, clientX: x / 2, clientY: y * 0.55, deltaY: x < 768 ? -1100 : -430 })), 60);
    }, 400); }, 300);
  }, 100);
}

// index.html#main is the main page alone: no toolbar, and nothing on it leads to
// another page. Everything the page does by itself still works.
const mainOnly = screen === "main";
document.documentElement.classList.toggle("is-main", mainOnly);
let say: (message: string) => void = () => {};
const MainOnly = () => {
  const { state, showToast } = useBurrow();
  say = showToast;
  return state.hydrated ? <><Outlet /><RitualToast /></> : null;
};

const router = createMemoryRouter([{
  path: "/", Component: mainOnly ? MainOnly : RootLayout,
  children: [
    { index: true, Component: HomePage },
    { path: "library", Component: LibraryPage },
    { path: "map", Component: MapPage },
    { path: "thinking", Component: ThoughtSpacePage },
    { path: "collections", Component: CollectionsPage },
    { path: "collections/:id", Component: CollectionDetailPage },
    { path: "c/:slug", Component: PublicCollectionPage },
    { path: "search", Component: SearchHubPage },
    { path: "*", Component: Elsewhere },
  ],
}], { initialEntries: [SCREENS[screen] ?? "/"] });

if (mainOnly) {
  router.navigate = async (to: unknown) => {
    if (String(to).startsWith("/collections/")) say("Drag a thought onto a collection to add it.");
  };
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LazyMotion features={domMax}>
    <ThemeProvider>
      <AuthProvider><SubscriptionProvider><BurrowProvider><ResurfaceProvider>
        <MotionConfig reducedMotion="user"><RouterProvider router={router} /></MotionConfig>
      </ResurfaceProvider></BurrowProvider></SubscriptionProvider></AuthProvider>
    </ThemeProvider>
  </LazyMotion>,
);
