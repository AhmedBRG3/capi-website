// Runs after "npm run build": fills in the live domain and writes robots.txt and sitemap.xml.
// Set SITE_URL (e.g. https://www.example.com) for a custom domain.
// On Vercel the production domain is picked up automatically.
const fs = require("fs");

const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
const site = raw && (raw.startsWith("http") ? raw : `https://${raw}`).replace(/\/+$/, "");

let html = fs.readFileSync("build/index.html", "utf8");
if (!site) {
  // No domain known: drop the tags that need an absolute URL rather than publish wrong ones.
  html = html.replace(/<(link|meta)\b[^>]*__SITE_URL__[^>]*>/g, "");
  fs.writeFileSync("build/index.html", html);
  console.log("SEO: no SITE_URL set; canonical, social URLs and sitemap skipped.");
  process.exit(0);
}

html = html
  .split("__SITE_URL__").join(site)
  .replace('"name":"CAPI",', `"name":"CAPI","url":"${site}/","logo":"${site}/logo512.png","image":"${site}/og-image.png",`);
fs.writeFileSync("build/index.html", html);

const alternates = [["en", `${site}/`], ["ar", `${site}/?lang=ar`], ["x-default", `${site}/`]]
  .map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`)
  .join("\n");
const urls = [`${site}/`, `${site}/?lang=ar`]
  .map((u) => `  <url>\n    <loc>${u}</loc>\n${alternates}\n  </url>`)
  .join("\n");
fs.writeFileSync(
  "build/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
);
fs.writeFileSync("build/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`SEO: applied ${site}`);
