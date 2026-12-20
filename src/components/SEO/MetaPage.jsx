import { useEffect } from "react";

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  if (!href) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export default function MetaPage({
  title,
  description,
  canonical,
  locale = "en_US",
  lang = "en",
  dir = "ltr",
}) {
  useEffect(() => {
    if (title) document.title = title;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:locale", locale);
    
    (canonical);

  }, [title, description, canonical, locale, lang, dir]);

  return null;
}