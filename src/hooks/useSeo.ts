import { useEffect } from "react";

const SITE = "https://www.elektro-market.uz";

interface SeoOptions {
  title: string;
  description?: string;
  /** Путь вида "/catalog/instrumenty" — для canonical и og:url */
  path?: string;
  image?: string;
  noindex?: boolean;
}

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Выставляет title, description, canonical, Open Graph и robots для текущей страницы. */
export function useSeo({ title, description, path, image, noindex }: SeoOptions) {
  useEffect(() => {
    document.title = title;
    if (description) {
      setMeta('meta[name="description"]', "name", "description", description);
      setMeta('meta[property="og:description"]', "property", "og:description", description);
    }
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    if (image) setMeta('meta[property="og:image"]', "property", "og:image", image);

    const url = SITE + (path ?? window.location.pathname);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    setMeta('meta[property="og:url"]', "property", "og:url", url);

    setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex, nofollow" : "index, follow");
  }, [title, description, path, image, noindex]);
}
