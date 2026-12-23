// Writes the rendered page into dist/index.html so crawlers that don't run
// JavaScript can read it. Runs after both Vite builds (see "build" script).
import { readFile, rm, writeFile } from "node:fs/promises";

const page = new URL("../dist/index.html", import.meta.url);
const serverDir = new URL("../dist-ssr/", import.meta.url);
const placeholder = '<div id="root"></div>';

const { render } = await import(new URL("entry-server.js", serverDir));
const template = await readFile(page, "utf8");
if (!template.includes(placeholder)) {
  throw new Error(`Pre-render failed: ${placeholder} not found in dist/index.html`);
}

const markup = render();
await writeFile(
  page,
  template.replace(placeholder, () => `<div id="root">${markup}</div>`),
);
await rm(serverDir, { recursive: true, force: true });
console.log(`Pre-rendered dist/index.html (${markup.length} characters of markup)`);
