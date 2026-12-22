// What the demos on the landing page show. Everything here is already public:
// three of Niki's public collections (copied from their public pages in
// December 2026) and the example cards the landing page has always used.

export const ME = "00000000-0000-4000-8000-00000000d0d0";
export const id = (short: string) => `${short.padEnd(8, "0")}-0000-4000-8000-000000000000`;

export type Row = Record<string, any>;
type Card = {
  id: string; body: string; title?: string; src?: [title: string, url?: string]; labels?: string[];
  at: string; x?: number; y?: number; image?: string; notes?: string;
  link?: { title: string; description?: string; site_name?: string; image?: string };
};

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

const CHICAGO: [string, string] = ["Book Use, Book Theory: 1500–1700", "https://storage.lib.uchicago.edu/pres/2011/pres2011-0098.pdf"];
const EXHIBIT: [string, string] = ["Book Use, Book Theory - The University of Chicago Library", "https://www.lib.uchicago.edu/collex/exhibits/book-use-book-theory-1500-1700/"];
const IEP: [string, string] = ["Montaigne, Michel de | Internet Encyclopedia of Philosophy", "https://iep.utm.edu/montaigne/"];
const STORM: [string, string] = ["Working Notes of a Practising Neo-Generalist (#16), by Mark Storm", "https://marksstorm.medium.com/working-notes-of-a-practising-neo-generalist-16-on-montaigne-and-how-to-remember-the-books-ff6d9f88d40b"];
const ESSAY = "the bad memory that created the personal essay";

// The Bad Memory that Created the Personal Essay
const memory: Card[] = ([
  ["a40faea8", -1834, 758, "The meaning: The word essai in French means an \"attempt\" or a \"test/trial\".\nThe goal: Montaigne used the form to \"try out\" or test his thoughts, private doubts, and changing opinions on paper.\nThe style: Instead of writing rigid, formal academic treatises, he wrote open, conversational, and personal prose about his own life and human nature."],
  ["2e78f972", -201, 1281, "The word \"essai\" in French means an \"attempt\" or a \"test/trial\". The goal: Montaigne used the essay format to \"try out\" or test his thoughts, private doubts, and changing opinions on paper."],
  ["f2ac4130", -821, 686, "The literary architecture of the personal essay is a direct reflection of the material constraints of fragmented reading. Because Montaigne engaged with texts in \"detached pieces\" (pieces décousues), his writing adopted a digressive, associative flow that mirrors the structure of the texts he consumed."],
  ["502908e8", 969, 1502, "There is even a chapter on thumbs. Aiming both to address these topics and to make himself known to the reader, Montaigne relates stories from ancient and contemporary sources, recounts his own experiences, interjects quotations from ancient Greek and Roman texts, and offers his own personal judgments. In the text, digressions, inconsistencies, and exaggerations abound; Montaigne himself described it as “a book with a wild and eccentric plan” and “a bundle of so many disparate pieces.” His motto was “What do I know?”", IEP],
  ["34cf428d", 440, 1324, "Over the course of 107 chapters he ranges over a great number of typical philosophical topics such as skepticism, education, virtue, friendship, politics, poetry, and death, as well as many less traditional topics such as drunkenness, horse riding techniques, smells, and his own dietary preferences.", IEP],
  ["4cf64d29", 1232, 477, "Michel de Montaigne, the sixteenth century French essayist, is one of the most renowned literary and philosophical figures of the late Renaissance.", IEP],
  ["591db230", 882, 17, "The truths that he finds may in the coming months or even the coming years be truths no more. He must be forever searching.", STORM],
  ["1042d698", 506, 287, "Montaigne’s greatest pleasure is in the search, not the discovery. He is not one of those philosophers who seek the philosopher’s stone, the convenient formula.", STORM],
  ["8607bfc6", 45, 963, "“Make notes and comments to yourself as you read (called ‘marginalia’). If you see an anecdote or quote you like, transfer it to a commonplace book and use a system to organize and store all of it.”", STORM],
  ["01b7d77c", -395, -233, "Montaigne himself wrote, “Memory is a wonderfully useful tool, and without it judgement does its work with difficulty.” Adding, “it is entirely lacking in me.”", , ["quotes", "relatable"]],
  ["2c9c28ea", 1357, 106, "prefacing his essays with, \"I am myself the matter of this book; you would be unreasonable to suspend your leisure on so frivolous and vain a subject.\"", ["Essays (Montaigne) - Wikipedia", "https://en.wikipedia.org/wiki/Essays_(Montaigne)"], ["quotes"]],
  ["77152333", 145, 274, "The literary architecture of the personal essay is a direct reflection of the material constraints of fragmented reading. Because Montaigne engaged with texts in \"detached pieces\" (pieces décousues), his writing adopted a digressive, associative flow that mirrors the structure of the texts he consumed.", CHICAGO],
  ["8ddd2e8f", -1423, -86, "The modern version of this feels like \"what I read instead of doomscrolling\" and video essays that are just quotes of others' substacks", , , "\"Store-house of Memory\""],
  ["72dd16d5", 528, -289, "In his satire of the \"little men of learning,\" Montaigne utilized the term lettre-ferus (letter-struck) to describe those whom letters have dealt a \"hammer blow.\" These pedants engage with the lettered page only on the surface; when asked what they know, they must point to a book rather than speaking from an internalized center of authority.", CHICAGO, ["quotes"]],
  ["424c7e8f", -1170, 153, "Instead of copying quotes, he only wrote his own thoughts and observations"],
  ["98619c45", -196, 56, "By refusing to treat his mind as a mere vessel for the \"remembrance of books,\" Montaigne ensured that external texts did not interfere with his evolving style.", CHICAGO],
  ["e7f2ea7a", -1052, 443, "Does the origin of what caused our thought matter? What is the hierarchy of source vs original thought", , ["my questions"]],
  ["28668a9d", 217, 2, "This refusal to act as a store-house for the thoughts of others led directly to a sharp critique of the academic establishment, which valued the storage of information over the cultivation of wisdom.", CHICAGO],
  ["4cbd7cb8", -1401, 617, "An essay is a trial for what we want to discuss and write about.", , ["vocab"], "Essai - French for \"trial\" or \"attempt\""],
  ["f927e907", 102, -335, "Montaigne’s anti-pedagogical stance served as a manifesto for intellectual autonomy, positioning strategic forgetfulness as the primary defense against the stagnation of \"bookishness.\" He viewed the scholar who merely \"props himself up with books\" as an intellectual failure.", CHICAGO, ["quotes"]],
  ["6d96e7f1", -1380, 1250, "The Personal Essay should feel like a disjointed attempt to discuss something new, no matter how trivial it is. It should feel like a direct connection to the writer's train of unfiltered thoughts and beliefs."],
  ["ac8fe4c4", 649, -580, "For Montaigne, true learning requires the internalization of knowledge until the source is no longer visible as a tool or instrument.", CHICAGO],
  ["983b1084", 1162, 804, "traditional study demanded a mastery of textual continuity, a burden Montaigne claimed he was \"incapable\" of bearing. He favored \"detached pieces\" from authors like Plutarch and Seneca precisely because they did not demand sustained, linear attention.", CHICAGO],
  ["97bd77a9", -422, 929, "Commonplace notebooks were places to copy down facts and quotes exactly as written. Mountaigne turned into a book of the opposite, only his own thoughts made it to the page"],
  ["a8c29106", 1799, 1082, "Personal Essays should feel overly personal. They should feel raw instead of edited and emotionally driven instead of intellectually"],
  ["c20059ad", 885, 347, "Instead of using fragments as a passive archive to be retrieved, he utilized them as a narrative canvas, writing \"around and against\" these fragments to test his own humors and inclinations.", CHICAGO],
  ["c6053733", -470, 581, "Scholars were trained to extract notable fragments from their reading and order them under specific headings for future retrieval.", CHICAGO],
  ["c8b83ab9", -1537, 309, "Rather than using the book to store other people's words, he began writing around and against those fragments, exploring his own subjectivity and how a reader digests texts", , , "Montaigne's Commonplace Notebook"],
  ["fc328cea", -589, 227, "Montaigne’s self-professed \"bad memory\" stands not as a neurological failure, but as a strategic act of cognitive self-fashioning. By positioning his inability to retain the exact words of others as the foundational architectural pillar of the personal essay, Montaigne shifted the locus of authority from the auctores to the ego, effectively deconstructing the architectural stability of the traditional commonplace book.", CHICAGO],
  ["9e4c648e", -818, -87, "In an era that championed the \"store-house of memory\"—a concept often medicalized in contemporary manuals as a physical space to be organized and filled—Montaigne rejected the passive accumulation of knowledge. He argued that for a text to be genuinely productive, its external origins must dissolve, necessitating a new form of subjectivity.", CHICAGO],
  ["d0fb6a0f", -140, 468, "Rather than an exercise in retrieval, reading became a generative act of self-becoming, where the forgotten origins of a text allow for the emergence of a complex, autonomous self.", CHICAGO],
  ["5732683d", -70, 666, "In the early modern period, \"commonplacing\" was a systematic method of reading where readers extracted, ordered, and recorded phrases or passages in notebooks of their own to help them remember and deploy them later"],
  ["ef41f0c0", 699, 734, "By examining historical texts ranging from medical manuals to religious works, the source highlights a shift from passive reading to active, practical application. The text argues that the physicality of the book influenced the internal cognitive processes of the reader, turning the object into an interactive technology for knowledge.", CHICAGO],
  ["d3845525", 885, 1109, "Authors Bradin Cormack and Carla Mazzio analyze how material elements like page layout, indexes, and diagrams were not merely decorative but essential tools that shaped intellectual and professional practices."],
  ["aedf32ac", 282, 702, "Understanding the early book as a practical tool makes it possible to see its many material forms (e.g., binding, typography, title page, margins, index, illustrations) in terms of the knowledge systems that both shaped and were shaped by them.", EXHIBIT],
  ["166a1def", -650, 1177, "What does it mean to use a book, rather than read it?", EXHIBIT, ["questions"]],
] as [string, number, number, string, [string, string]?, string[]?, string?][]).map(([cid, x, y, body, src, labels, title], i) => ({
  id: cid, x, y, body, src, title, labels: [ESSAY, ...(labels ?? [])], at: new Date(Date.UTC(2026, 7, 17, 3) - i * 180_000).toISOString(),
}));
const memoryLines = "01b7-2866 01b7-9861 01b7-fc32 2c9c-a8c2 2e78-34cf 2e78-4cbd 34cf-5029 424c-8ddd 424c-c8b8 4cbd-6d96 4cbd-a40f 5029-a8c2 5732-97bd 6d96-a40f 6d96-f2ac 72dd-ac8f 72dd-f927 7715-9861 8607-aedf 8607-ef41 8ddd-9e4c 97bd-c605 97bd-c8b8 97bd-f2ac 9861-d0fb 9861-fc32 aedf-d384 aedf-ef41 c605-f2ac c8b8-e7f2 c8b8-fc32";

const CHEQUE: [string, string] = ["WTF is taste and why is it the new intelligence?", "https://thechequebook.substack.com/p/wtf-is-taste-and-why-is-it-the-new"];
const TYLER: [string, string] = ["Taste is the new intelligence - by stepfanie tyler", "https://www.badgirlmedia.com/p/taste-is-the-new-intelligence"];

// Can AI Learn to Have Taste?
const taste: Card[] = ([
  ["897a3f5d", 1104, 424, "Every platform, every scroll, every second—more inputs, more noise, more things trying to hook your attention. The old metrics of intelligence—who memorized the most, who spoke the loudest, who finished the book first—don’t mean much here.", TYLER, ["internet musings"]],
  ["19631b5a", 703, 312, "Can AI learn to have taste?", , ["taste", "ai", "my own"]],
  ["c5b5fa14", -74, 640, "There’s a growing narrative that taste is the new superpower - the trait that separates originality from trend. But treating taste as a universal edge flattens the complexity of what actually drives success: timing, good products, execution, capital, and momentum.", CHEQUE],
  ["7455974a", 378, 54, "To appreciate, discern, and judge with authority, you need more than surface-level familiarity. Consider fashion, art, literature, or film; the more deeply you understand the complexities, historical contexts, and subtle nuances within these, the better understanding you have.", CHEQUE],
  ["c0b95ed3", 267, 660, "True taste is stubbornly individualistic. It emerges quietly, gradually, often through personal choices that might seem puzzling or eccentric to others but make perfect sense internally.", CHEQUE],
  ["00e527f1", -228, 195, "So, even if your taste is thoughtful, the platform pressures you to flatten it into something digestible - a moodboard, links, a top 10 list. It reduces something inherently nuanced into simplistic aesthetics that anyone can copy or paste.", CHEQUE],
  ["3a17ca0b", 666, 537, "But when everyone starts talking about taste, especially in the same aesthetic tone and on the same platforms, it stops functioning as a mark of discernment and starts reinforcing homogenisation.", CHEQUE],
  ["dd375865", -35, -40, "But the way taste is being packaged - polished and made for virality - feels like it’s diluting the very thing it’s trying to defend. Taste isn’t just a buzzword or a branding tactic. It deserves more complexity than what the current conversation allows.", CHEQUE],
  ["af23ca05", 1139, -251, "By its very nature, AI can’t give you anything truly original. And that’s where it’s always going to fall short.", ["Your AI is showing - by Ellen - The Content Girl", "https://thecontentgirl.substack.com/p/your-ai-is-showing"]],
  ["74c61f55", 219, -433, "When does taste become trend?", , ["ai"]],
  ["0d4ad078", 1397, -67, "The internet has flattened information access so thoroughly that hoarding knowledge is no longer impressive. What matters now is what you do with it.", TYLER],
  ["ea4d1735", 1491, 309, "In an age where AI can generate anything, the question is no longer \"can it be made?\" but \"is it worth making?\" The frontier isn’t volume—it’s discernment. And in that shift, taste has become a survival skill.", TYLER],
  ["e4baebdd", 1123, 67, "Why curation, discernment, and restraint matter more than ever", TYLER, ["taste & curation"], "Taste is the new intelligence"],
  ["290bc7ad", -473, -398, "Algorithms reward what is consumable, aka what is trending. Therefore algorithms are rewarding \"AI Slop\" because they are easy to consume"],
  ["b390dd8d", -98, -424, "AI may not be capable of signaling what is taste and what is trend, but it can learn to follow what the masses are following"],
  ["f16ce2b7", -599, -24, "Taste as an idea is supposed to stand out against the boring trends, but once the tastemakers create a trend does it then become data AI can learn?"],
  ["124f34ab", -601, 422, "Platforms have made it where taste has to be consumable to be seen. Edges have to be smoothed and palatable."],
  ["1b9b75ad", -372, 742, "Taste isn't a trait, it's a skillset.\nIt's a skill that takes time, study, precision, but that's exactly what AI can do"],
  ["5e0209aa", 406, -237, "If AI studies (or is fed) fashion, architecture, design, etc- can it start discerning what is \"tasteful\" or will it only have a \"surface-level familiarity\"?"],
  ["f01947b5", 872, 847, "Maybe it's not taste that's being flattened, but the concept of it. Taste has become it's own problem, it's become a trend to discuss so now \"taste\" isn't unique, its what it hates."],
  ["13d1faa3", 510, 977, "Another way to look at taste is instead of looking at it as a skill or a magic touch, it's a daily occurrence. Its the choices someone makes every day, an ongoing action that \"resets\" everyday and can't be copied immediately"],
  ["54d2cc24", 1160, 666, "When everyone can have an opinion and everyone can share knowledge faster than ever, can everyone have taste if the consume enough content around it?"],
  ["b287954d", 794, -358, "If AI can't create anything original because it is only capable of generating off something else, is that a lack of taste or experience? Do you need experience to have taste?"],
  ["12e8470d", 1459, 578, "Mark Zuckerberg at Prada, million-dollar AI curators, and why the most human quality is suddenly the most valuable one", ["substack.com", "https://substack.com/home/post/p-193551731"], ["ai & creativity"], "Why The AI Giants Are Chasing Taste"],
] as [string, number, number, string, [string, string]?, string[]?, string?][]).map(([cid, x, y, body, src, labels, title], i) => ({
  id: cid, x, y, body, src, title, labels: ["Can AI Learn to Have Taste?", ...(labels ?? [])], at: new Date(Date.UTC(2026, 3, 5, 20) - i * 240_000).toISOString(),
}));

const SMOKING: [string, string] = ["Writing isn't therapy - by Lois Mac", ""];
const VISUAL: [string, string] = ["How to do Creative Visual Research in 2026", "https://artdirection.substack.com/p/fashion-has-forgotten-how-to-research"];
const PERRY: [string, string] = ["How to become dangerously articulate - by Craig Perry", "https://ideas.profoundideas.com/p/how-to-become-dangerously-articulate"];

// Reads from the Internet
const reads: Card[] = ([
  { id: "f6317466", body: "https://www.notboring.co/p/riding-the-leopard", link: { title: "Riding the Leopard", description: "You are here to experience, or: why differentiation is a moral obligation.", site_name: "Not Boring by Packy McCormick", image: "img/leopard.webp" }, labels: ["source"] },
  { id: "53405b47", body: "Because writing isn’t a vehicle for self-improvement. It’s not a productivity tool or a branding exercise or a route to enlightenment. It doesn’t make you clean or deft or morally superior. It is a conversation with the parts of yourself that don’t get airtime.", src: SMOKING, labels: ["writing practice"] },
  { id: "d8c9d03e", body: "In the summer of 1929, Ernest Hemingway sat in a rented room in Paris and rewrote the ending of A Farewell to Arms forty-seven times.\n\nForty-seven drafts until the right one found itself.", src: SMOKING, labels: ["writing practice", "facts"] },
  { id: "aeon0001", body: "https://aeon.co/essays/why-is-pop-culture-obsessed-with-battles-between-good-and-evil", link: { title: "Why is pop culture obsessed with battles between good and evil?", description: "Pop culture today is obsessed with the battle between good and evil. Traditional folktales never were.", site_name: "aeon.co", image: "img/aeon.webp" }, labels: ["rabbit holes to explore"] },
  { id: "6b9ab3b2", body: "Research begins with looking at one thing long enough to understand it, and we have stopped being able to look at one thing at all.", src: VISUAL, labels: ["quotes", "creative research"] },
  { id: "b973d474", body: "You have already seen more images today than someone a century ago saw in a year, and you probably couldn’t describe a single one of them.", src: VISUAL, labels: ["quotes", "creative research"] },
  { id: "9d46beb0", body: "Our interests make us interesting. The things that excite us make us exciting", labels: ["my thoughts"] },
  { id: "288d0908", body: "https://thoughtcouture.substack.com/p/get-a-free-humanities-education-on", link: { title: "Get a free humanities education on YouTube.", description: "A List of 40+ Courses and Resources", site_name: "thoughtcouture.substack.com" }, labels: ["learning resources"] },
  { id: "1f6c8874", body: "Your unique perspective comes how you make connections with what interests you.", src: PERRY, labels: ["quotes", "creative identity"] },
  { id: "8db3af0f", body: "Without ever embracing uncertainty, you will never venture outside the comfort zone of your current identity, and actualize who you are, and who you potentially could (and should) be.", src: PERRY, labels: ["quotes"] },
  { id: "de17844e", body: "https://roswald.substack.com/p/how-to-learn-anything-using-writing-dae", link: { title: "How to learn Anything using Writing", description: "Zettlekasten Method", site_name: "roswald.substack.com" }, labels: ["resources"] },
  { id: "b9f4c4a9", body: "https://www.lesswrong.com/posts/TfKM9PgztxieEcKiv/a-mirror-test-for-llms", link: { title: "A Mirror Test For LLMs — LessWrong", site_name: "lesswrong.com" }, labels: ["resources"] },
] as Omit<Card, "at">[]).map((c, i) => ({ ...c, labels: ["reads from the internet", ...(c.labels ?? [])], at: new Date(Date.UTC(2026, 6, 24, 18) - i * 5_400_000).toISOString() }));

// What Home calls loose thoughts: no label, no collection, no trail yet.
export const loose: Card[] = [
  { id: "10050001", at: hoursAgo(2), title: "Traffic Jam of Thoughts", body: "okay so i was thinking about this on my walk — what if the reason we struggle to write is not that we have nothing to say but that we have too much, all trying to leave at once" },
  { id: "10050002", at: hoursAgo(5), body: "Saving is not the same as thinking." },
  { id: "10050003", at: hoursAgo(20), title: "Underdog Permission Slip", body: "wait, here’s the actual tangent — what if the reason everyone loves underdog stories isn’t empathy for the underdog but SECRET permission to be one" },
  { id: "10050004", at: hoursAgo(28), body: "", title: "Red Riding Hood, on the way in", image: "img/aeon.webp" },
  { id: "10050005", at: hoursAgo(31), title: "Science Is Just Philosophy That Kept Going", body: "love that “Schrödinger’s Kittens” are now actual real experiments testing the fabric of the universe. science is just philosophy that got funding" },
  { id: "10050006", at: hoursAgo(52), body: "Depth is a decision you make twice." },
  { id: "10050007", at: hoursAgo(75), title: "Borges Reference", body: "Borges, J.L. “The Garden of Forking Paths” (1941). The central metaphor here — that time is not a line but a labyrinth of possibilities — keeps turning up in everything I read about the web." },
  { id: "10050008", at: hoursAgo(98), title: "The Case for Slow Reading", body: "We have built an entire culture around consuming content faster. Summaries, audiobooks at 2x, everything trimmed to its takeaway." },
  { id: "10050009", at: hoursAgo(120), title: "The Ordinary Becomes Extraordinary", body: "someone filmed a random walk around the Berlin Wall in summer 1989 — just months before it fell. no dramatic context, just a city going about its day" },
  { id: "10050010", at: hoursAgo(143), body: "Your folders are full and nothing has happened." },
];

const COLLECTIONS: { id: string; name: string; description?: string; color: string; cover?: string; slug: string; cards: Card[]; mapped?: boolean }[] = [
  { id: "c0110001", name: "The Bad Memory that Created the Personal Essay", color: "#C9A96E", cover: "img/memory.webp", slug: "bad-memory", cards: memory, mapped: true },
  { id: "c0110002", name: "Can AI Learn to Have Taste?", description: "an exploration of how AI has a route to taste when the public argument says otherwise", color: "#4A1525", cover: "img/taste.webp", slug: "taste", cards: taste, mapped: true },
  { id: "c0110003", name: "Reads from the Internet", description: "A collection of what is feeding my feed online.", color: "#D4848B", cover: "img/leopard.webp", slug: "reads", cards: reads },
  { id: "c0110004", name: "Commonplace Notetaking", color: "#8A7668", cover: "img/commonplace.webp", slug: "commonplace", cards: memory.filter((c) => ["5732683d", "c6053733", "8607bfc6", "97bd77a9", "c8b83ab9"].includes(c.id)) },
  { id: "c0110005", name: "Rabbit Holes to Explore", color: "#A67C6D", cover: "img/rabbit.webp", slug: "rabbit-holes", cards: reads.filter((c) => ["aeon0001", "288d0908", "de17844e", "b9f4c4a9"].includes(c.id)) },
  { id: "c0110006", name: "Questions I keep asking", color: "#D4848B", cover: "img/questions.webp", slug: "questions", cards: [...memory, ...taste].filter((c) => c.body.endsWith("?")) },
];

const all = [...loose, ...reads, ...memory, ...taste];

export function thoughtRow(c: Card): Row {
  return {
    id: id(c.id), owner_id: ME, title: c.title ?? null, body: c.body,
    source_url: c.src?.[1] || null, source_title: c.src?.[0] ?? null, labels: c.labels ?? [],
    created_at: c.at, updated_at: c.at, is_public: false, visibility: "private", source_card_id: null,
    image_path: c.image ?? null, notes: c.notes ?? null, anonymous: false,
    link_preview: c.link ? { url: c.body, ...c.link } : null, capture_method: "typed",
    mega_map_x: null, mega_map_y: null,
  };
}

const line = (a: string, b: string, i: number): Row => ({
  id: id(`11e${String(i).padStart(5, "0")}`), owner_id: ME, from_thought_id: a, to_thought_id: b, note: null, created_at: "2026-08-20T12:00:00Z",
});
const byPrefix = (p: string) => id(memory.find((c) => c.id.startsWith(p))!.id);
const lines = [
  ...memoryLines.split(" ").map((s) => s.split("-").map(byPrefix)),
  ...["19631b5a-74c61f55", "19631b5a-5e0209aa", "19631b5a-e4baebdd", "e4baebdd-897a3f5d", "e4baebdd-0d4ad078", "0d4ad078-ea4d1735", "b287954d-af23ca05", "b287954d-5e0209aa", "74c61f55-b390dd8d", "b390dd8d-290bc7ad", "f16ce2b7-290bc7ad", "f16ce2b7-124f34ab", "124f34ab-00e527f1", "00e527f1-dd375865", "dd375865-7455974a", "3a17ca0b-19631b5a", "3a17ca0b-f01947b5", "f01947b5-13d1faa3", "c0b95ed3-13d1faa3", "c5b5fa14-c0b95ed3", "1b9b75ad-c5b5fa14", "54d2cc24-3a17ca0b", "12e8470d-ea4d1735", "7455974a-19631b5a",
    "10050002-10050010", "10050001-53405b47", "10050008-6b9ab3b2", "9d46beb0-1f6c8874", "6b9ab3b2-b973d474", "d8c9d03e-53405b47"].map((s) => s.split("-").map(id)),
].map(([a, b], i) => line(a, b, i));

export const slugs = Object.fromEntries(COLLECTIONS.map((c) => [c.slug, id(c.id)]));

export function tables(): Record<string, Row[]> {
  const thoughts = all.map(thoughtRow);
  const collections = COLLECTIONS.map((c, i) => ({
    id: id(c.id), owner_id: ME, name: c.name, description: c.description ?? null, cover_color: c.color,
    cover_image_path: c.cover ?? null, cover_image_public_url: c.cover ?? null, is_public: true, public_slug: c.slug, view_count: 0,
    author_name: "Niki Dunagin", author_handle: "niki",
    updated_at: new Date(Date.UTC(2026, 9, 12) - i * 9 * 86400_000).toISOString(), created_at: "2026-04-05T12:00:00Z",
  }));
  const members = COLLECTIONS.flatMap((c) => c.cards.map((t, i) => ({
    collection_id: id(c.id), thought_id: id(t.id), owner_id: ME, position: i, added_at: t.at,
    map_x: c.mapped ? t.x : null, map_y: c.mapped ? t.y : null,
  })));
  const trail = ["5732683d", "97bd77a9", "c8b83ab9", "fc328cea", "01b7d77c"];
  return {
    thoughts, thoughts_public: thoughts, thoughts_community: [], collections, collections_public: collections,
    collection_thoughts: members, collection_thoughts_public: members, connections: lines, connections_public: lines,
    threads: [{ id: id("7ea10001"), owner_id: ME, title: "How a bad memory became a form", created_at: "2026-08-18T12:00:00Z", updated_at: "2026-10-12T12:00:00Z", cover_image_path: null }],
    thread_thoughts: trail.map((t, i) => ({ thread_id: id("7ea10001"), thought_id: id(t), owner_id: ME, position: i })),
    profiles: [{ id: ME, handle: "niki", display_name: "Niki Dunagin", first_name: "Niki", avatar_url: null, onboarding_completed_at: "2026-04-05T12:00:00Z", resurface_frequency: "daily" }],
    subscriptions: [{ user_id: ME, status: "active", price_id: null, cancel_at_period_end: false, current_period_end: null }],
  };
}
