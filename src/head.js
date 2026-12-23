// Builds each page's <head> tags and the sitemap from meta.js at build time.
import { pageMeta, SITE } from "./meta";

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const meta = (attribute, name, content) =>
  `<meta ${attribute}="${name}" content="${escape(content)}" />`;

export const renderHead = (path) => {
  const { title, description, schema, type, preload } = pageMeta[path];
  const url = SITE + path;
  const data = { "@context": "https://schema.org", "@graph": schema(url) };

  return [
    `<title>${escape(title)}</title>`,
    meta("name", "description", description),
    `<link rel="canonical" href="${url}" />`,
    meta("property", "og:type", type),
    meta("property", "og:site_name", "Mian Muhammad Jahanzaib"),
    meta("property", "og:url", url),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", `${SITE}/og-image.png`),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta(
      "property",
      "og:image:alt",
      "Mian Muhammad Jahanzaib, full-stack web and desktop app developer",
    ),
    meta("name", "twitter:card", "summary_large_image"),
    preload &&
      `<link rel="preload" as="image" href="${preload.href}" imagesrcset="${preload.srcset}" imagesizes="${preload.sizes}" fetchpriority="high" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
};

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(pageMeta)
  .map(
    ([path, { updated }]) =>
      `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${updated}</lastmod>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
