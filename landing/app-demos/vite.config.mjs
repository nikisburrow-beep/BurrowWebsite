// Builds the landing page's demos from the Burrow app's source.
// Run through build.mjs, which sets BURROW_APP.
import fs from "node:fs";
import path from "node:path";
const app = path.resolve(process.env.BURROW_APP);
const here = import.meta.dirname;
// Packages come from the app's own install, through a link git ignores.
fs.rmSync(path.join(here, "node_modules"), { force: true });
fs.symlinkSync(path.join(app, "node_modules"), path.join(here, "node_modules"));
const plugin = async (file) => (await import(path.join(app, "node_modules", file))).default;
const react = await plugin("@vitejs/plugin-react/dist/index.js");
const tailwind = await plugin("@tailwindcss/vite/dist/index.mjs");

const ours = {
  name: "burrow-demo",
  enforce: "pre",
  resolveId(source) {
    // The one swap: the app's database client becomes in-memory demo data.
    if (/(^|\/)supabaseClient$/.test(source)) return path.join(here, "fakeSupabase.ts");
  },
  transform(code, file) {
    // The Collections page keeps its tile to itself; cards.tsx draws it too.
    if (file.endsWith("components/CollectionsPage.tsx")) return code + "\nexport { CollectionTile };";
    // Marks the buttons that only open another page, for the main page demo.
    const mark = (pairs) => pairs.reduce((s, [button, how]) => {
      if (!s.includes(button)) throw new Error(`${path.basename(file)} no longer has: ${button}`);
      return s.replace(button, `data-away="${how}" ${button}`);
    }, code);
    if (file.endsWith("components/HomePage.tsx")) return mark([['onClick={() => navigate("/collections")}', "hide"], ['onClick={() => navigate("/thinking")}', "hide"]]);
    if (file.endsWith("components/CardDetailSheet.tsx")) return mark([
      ["onClick={() => {\n                                if (conn.collectionId)", "still"],
      ["onClick={() => { onClose(); navigate(`/collections/${col.id}`); }}", "still"],
      ["onClick={async () => {\n                              const { data } = await supabase", "still"],
    ]);
    // On phones the menu opens Writings by address; here that is the other demo.
    if (file.endsWith("components/MobileMoreSheet.tsx")) return code.replace("window.location.assign(item.to)", 'window.location.assign("writings/index.html")');
  },
};

export default {
  root: here,
  base: "./",
  envDir: here,
  publicDir: "public",
  plugins: [ours, react(), tailwind()],
  resolve: { alias: { "@app": path.join(app, "src") } },
  server: { fs: { strict: false } },
  build: {
    outDir: path.resolve(here, "../demo"), emptyOutDir: true, modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true, entryFileNames: "demo.js", assetFileNames: "demo[extname]" } },
  },
};
