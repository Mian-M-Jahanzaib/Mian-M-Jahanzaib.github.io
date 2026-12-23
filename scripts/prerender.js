// Writes every page in src/routes.js as its own HTML file, plus the sitemap, so
// crawlers that don't run JavaScript can read them. Runs after both Vite builds
// (see the "build" script).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const serverDir = new URL("../dist-ssr/", import.meta.url);

const { render, renderSitemap, routes } = await import(
  new URL("entry-server.js", serverDir)
);
const template = await readFile(new URL("index.html", dist), "utf8");
const manifest = JSON.parse(
  await readFile(new URL(".vite/manifest.json", dist), "utf8"),
);

const fill = (html, pattern, value) => {
  if (!pattern.test(html)) {
    throw new Error(`Pre-render failed: ${pattern} not found in dist/index.html`);
  }
  return html.replace(pattern, () => value);
};

// Every script a page needs, so the browser can fetch them all at once
const chunksFor = (key, files = new Set()) => {
  const chunk = manifest[key];
  if (!files.has(chunk.file)) {
    files.add(chunk.file);
    chunk.imports?.forEach((name) => chunksFor(name, files));
  }
  return files;
};

for (const [path, name] of Object.entries(routes)) {
  const { head, body } = await render(path);
  const preloads = [...chunksFor(`src/pages/${name}.jsx`)]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);

  let html = fill(
    template,
    /<!--page-head-->[\s\S]*<!--\/page-head-->/,
    [head, ...preloads].join("\n    "),
  );
  html = fill(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);

  const folder = new URL(`.${path}`, dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL("index.html", folder), html);
  console.log(`Pre-rendered ${path} (${Math.round(html.length / 1024)} KB)`);
}

await writeFile(new URL("sitemap.xml", dist), renderSitemap());
await rm(new URL(".vite/", dist), { recursive: true, force: true });
await rm(serverDir, { recursive: true, force: true });
