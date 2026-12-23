// The loose cards on the landing page itself (falling in the hero, and "What
// lives in a burrow"). They don't need a running app, so cards.mjs draws them
// once with the app's own card components and saves the result as plain HTML.
import ReactDOM from "react-dom/client";
import { MemoryRouter } from "react-router";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import "@app/styles/index.css";
import { ThoughtCard, type Thought } from "@app/app/components/ThoughtCard";
import { CollectionTile } from "@app/app/components/CollectionsPage";
import { TrailTile } from "@app/app/components/TrailTile";
import { BurrowProvider } from "@app/app/components/BurrowStore";
import { AuthProvider } from "@app/app/lib/auth/AuthProvider";

type C = Partial<Thought> & { cover?: string; count?: number; trail?: boolean };

const hero: C[] = [
  { body: "Understanding the early book as a practical tool makes it possible to see its many material forms in terms of the knowledge systems that both shaped and were shaped by them.", source_title: "Book Use, Book Theory", source_url: "#", connections: 3 },
  { body: "Because writing isn’t a vehicle for self-improvement. It’s not a productivity tool or a branding exercise. It is a conversation with the parts of yourself that don’t get airtime.", source_title: "Writing isn’t therapy, by Lois Mac", source_url: "#", connections: 1, labels: ["writing practice"] },
  { body: "https://aeon.co/", link_preview: { url: "https://aeon.co/", site_name: "aeon.co", title: "Why is pop culture obsessed with battles between good and evil?", description: "Pop culture today is obsessed with the battle between good and evil.", image: "img/aeon.webp" }, labels: ["rabbit holes to explore"] },
  { body: "The intellectual work that goes into it shares some properties with writing an essay or a chapter in a book: you have to assemble knowledge and figure out the best way to present it to others.", source_title: "The Architecture Of Ideas", source_url: "#", labels: ["knowledge"] },
  { body: "Notebook curation is a remarkably creative exercise in its own right: building out a comprehensive knowledge base on a specific topic, layering in scholarly papers, key quotes, and supplemental research.", source_title: "The Architecture Of Ideas", source_url: "#", labels: ["commonplace notebooks"] },
  { title: "Commonplace Notetaking", cover: "img/commonplace.webp", count: 17 },
  { title: "Can AI Learn to Have Taste?", cover: "img/taste.webp", count: 27 },
  { body: "Saving is not the same as thinking.", labels: ["collecting vs thinking"] },
  { body: "burrow, verb. To dig past the surface of a thought and stay long enough to see what is underneath.", source_title: "Burrow Dictionary", source_url: "#", labels: ["definitions"] },
  { body: "burrow, noun. The home you return to when you are ready to know what you actually think.", source_title: "Burrow Dictionary", source_url: "#", labels: ["definitions"] },
  { body: "Your folders are full and nothing has happened.", connections: 2, labels: ["field notes"] },
  { body: "Depth is a decision you make twice.", labels: ["the craft"] },
];

const inventory: C[] = [
  { body: "https://www.notboring.co/p/riding-the-leopard", link_preview: { url: "https://www.notboring.co/p/riding-the-leopard", site_name: "Not Boring by Packy McCormick", title: "Riding the Leopard", description: "You are here to experience, or: why differentiation is a moral obligation.", image: "img/leopard.webp" } },
  { title: "Can AI Learn to Have Taste?", body: "", image_path: "img/map-shot.webp" },
  { title: "Traffic Jam of Thoughts", body: "okay so i was thinking about this on my walk — what if the reason we struggle to write is not that we have nothing to say but that we have too much", labels: ["voice to text", "ideas"] },
  { title: "The Dark Surprise", body: "“It is a curious thing, the death of a loved one. We all know that our time in this world is limited, and that eventually all of us will end up underneath some sheet.”", labels: ["clipping", "literature"] },
  { title: "Science Is Just Philosophy That Kept Going", body: "love that “Schrödinger’s Kittens” are now actual real experiments testing the fabric of the universe.", labels: ["science"] },
  { title: "Underdog Permission Slip", body: "wait, here’s the actual tangent — what if the reason everyone loves underdog stories isn’t empathy for the underdog but SECRET permission to be one", labels: ["tangent", "writing"] },
  { title: "How a bad memory became a form", trail: true },
  { title: "Borges Reference", body: "Borges, J.L. “The Garden of Forking Paths” (1941). The central metaphor here — that time is not a line but a labyrinth of possibilities — keeps turning up.", labels: ["footnote", "borges"] },
  { title: "The Case for Slow Reading", body: "We have built an entire culture around consuming content faster. Summaries, audiobooks at 2x, everything trimmed to its takeaway.", labels: ["draft", "essay"] },
  { title: "The Ordinary Becomes Extraordinary", body: "someone filmed a random walk around the Berlin Wall in summer 1989 — just months before it fell. no dramatic context, just a city.", labels: ["history"] },
];

const noop = () => {};
const when = "2026-10-12T12:00:00Z";
function Card({ c, k }: { c: C; k: string }) {
  if (c.trail) return <TrailTile thread={{ id: "7ea10001", title: c.title!, created_at: when, updated_at: when }} onLoad={noop} onRequestDelete={noop} />;
  if (c.cover) return <CollectionTile index={0} onOpen={noop} onEditCoverFor={noop} onDeleteFor={noop}
    collection={{ id: k, name: c.title!, card_count: c.count!, card_ids: [], is_public: true, cover_image_path: c.cover, updated_at: when, created_at: when }} />;
  return <ThoughtCard thought={{ id: k, connections: 0, labels: [], created_at: when, body: "", ...c } as Thought} />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LazyMotion features={domMax}><MotionConfig reducedMotion="always"><AuthProvider><BurrowProvider><MemoryRouter>
    {[["hero", hero, 236], ["inv", inventory, 210]].map(([set, list, width]) => (list as C[]).map((c, i) => (
      <div key={`${set}-${i}`} data-card={`${set}-${i + 1}`} style={{ width: width as number, margin: 12 }}><Card c={c} k={`${set}-${i}`} /></div>
    )))}
  </MemoryRouter></BurrowProvider></AuthProvider></MotionConfig></LazyMotion>,
);
