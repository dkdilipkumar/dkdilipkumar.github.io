import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { createServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const escapeXml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const setMeta = (html, attribute, key, content) => {
  const escapedKey = escapeRegExp(key);
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
};

const setCanonical = (html, canonical) => {
  if (!canonical) return html.replace(/\s*<link rel="canonical"[^>]*>/i, "");
  const tag = `<link rel="canonical" href="${escapeHtml(canonical)}" />`;
  return /<link rel="canonical"[^>]*>/i.test(html)
    ? html.replace(/<link rel="canonical"[^>]*>/i, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
};

const getHtmlForRoute = (template, markup, metadata, canonical, noCanonical = false) => {
  let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  html = setMeta(html, "name", "description", metadata.description);
  html = setMeta(html, "property", "og:title", metadata.title);
  html = setMeta(html, "property", "og:description", metadata.description);
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "name", "twitter:card", "summary");
  html = setMeta(html, "name", "twitter:title", metadata.title);
  html = setMeta(html, "name", "twitter:description", metadata.description);
  html = setCanonical(html, noCanonical ? "" : canonical);

  if (!metadata.indexable) {
    html = setMeta(html, "name", "robots", "noindex,follow");
  } else {
    html = html.replace(/\s*<meta\s+name="robots"[^>]*>/i, "");
  }
  return html;
};

try {
  const [{ AppRoutes }, { routeMetadata, getRouteMetadata }, { getAbsoluteUrl }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/content/route-metadata.ts"),
    vite.ssrLoadModule("/src/content/site.config.ts"),
  ]);
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  if (!template.includes('<div id="root"></div>')) {
    throw new Error("The built HTML does not contain the expected application root.");
  }

  const renderPage = async (pathname, outputFile, options = {}) => {
    const app = React.createElement(
      StaticRouter,
      { location: pathname },
      React.createElement(AppRoutes),
    );
    const markup = renderToString(app);
    const metadata = getRouteMetadata(pathname);
    const html = getHtmlForRoute(
      template,
      markup,
      metadata,
      getAbsoluteUrl(pathname),
      options.noCanonical,
    );
    await mkdir(path.dirname(outputFile), { recursive: true });
    await writeFile(outputFile, html, "utf8");
  };

  const renderPaths = [...new Set(routeMetadata.map((route) => route.path))];
  for (const pathname of renderPaths) {
    const relativePath = pathname === "/" ? "index.html" : `${pathname.replace(/^\/+|\/+$/g, "")}/index.html`;
    await renderPage(pathname, path.join(dist, relativePath));
  }

  await renderPage("/__not_found__", path.join(dist, "404.html"), { noCanonical: true });

  const sitemapEntries = routeMetadata
    .filter((route) => route.indexable)
    .map((route) => `  <url><loc>${escapeXml(getAbsoluteUrl(route.path))}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  await writeFile(path.join(dist, "sitemap.xml"), sitemap, "utf8");

  const robotsFile = path.join(dist, "robots.txt");
  let robots = await readFile(robotsFile, "utf8").catch(() => "User-agent: *\nAllow: /\n");
  robots = robots.replace(/^Sitemap:.*\n?/gim, "").trimEnd();
  await writeFile(robotsFile, `${robots}\n\nSitemap: ${getAbsoluteUrl("/sitemap.xml")}\n`, "utf8");

  console.log(`Prerendered ${renderPaths.length} routes and generated sitemap.xml.`);
} finally {
  await vite.close();
}