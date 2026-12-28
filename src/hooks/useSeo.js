import { useEffect } from "react";
import routes from "../content/routes.json";

const SITE = "CAPI Group";

const set = (selector, attr, value) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// Sets the page title, description, social tags and canonical for a route in routes.json.
// The same data is written into the built HTML by scripts/seo.js, so crawlers see it without JS.
export default function useSeo(path, fallback) {
  useEffect(() => {
    const route = routes.find((r) => r.path === path);
    const title = route?.title || fallback?.title || SITE;
    const description = route?.description || fallback?.description || routes[0].description;

    document.title = title;
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", title);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[name="twitter:description"]', "content", description);
    set('meta[property="og:type"]', "content", route?.type === "article" ? "article" : "website");
    set('meta[name="robots"]', "content", route ? "index, follow, max-image-preview:large" : "noindex");

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && route) {
      const url = new URL(path, canonical.href).href;
      canonical.href = url;
      set('meta[property="og:url"]', "content", url);
    }
  }, [path, fallback]);
}
