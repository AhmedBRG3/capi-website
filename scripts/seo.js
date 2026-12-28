// Runs after "npm run build".
// 1. Fills in the live domain (SITE_URL, e.g. https://capi-global.com).
// 2. Writes build/<page>/index.html for every page in src/content/routes.json, each with its own
//    title, description, canonical and social tags, so Google and link previews see them without JS.
// 3. Writes sitemap.xml and robots.txt.
const fs = require("fs");
const path = require("path");

const routes = require("../src/content/routes.json");
const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
const site = raw && (raw.startsWith("http") ? raw : `https://${raw}`).replace(/\/+$/, "");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let base = fs.readFileSync("build/index.html", "utf8");
if (site) {
  base = base.split("__SITE_URL__").join(site).replace('"name":"CAPI Group",', `"name":"CAPI Group","url":"${site}/","logo":"${site}/logo512.png","image":"${site}/og-image.png",`);
} else {
  // No domain known: drop the tags that need an absolute URL rather than publish wrong ones.
  base = base.replace(/<(link|meta)\b[^>]*__SITE_URL__[^>]*>/g, "");
  console.log("SEO: no SITE_URL set; canonical, social URLs and sitemap skipped.");
}

const setMeta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`);

for (const r of routes) {
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`);
  html = setMeta(html, "name", "description", r.description);
  html = setMeta(html, "property", "og:title", r.title);
  html = setMeta(html, "name", "twitter:title", r.title);
  html = setMeta(html, "property", "og:description", r.description);
  html = setMeta(html, "name", "twitter:description", r.description);
  html = setMeta(html, "property", "og:type", r.type === "article" ? "article" : "website");
  if (site) {
    const url = site + r.path;
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
    html = setMeta(html, "property", "og:url", url);
  }
  const out = path.join("build", r.path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
console.log(`SEO: wrote ${routes.length} pages.`);

if (site) {
  const urls = routes
    .map((r) => `  <url>\n    <loc>${site}${r.path}</loc>\n  </url>`)
    .join("\n");
  fs.writeFileSync(
    "build/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  fs.writeFileSync("build/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  console.log(`SEO: applied ${site}`);
}
