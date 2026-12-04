import { useEffect } from "react";
import { SITE_ORIGIN } from "../config/careerConfig";

export function useDocumentMeta(
  title: string,
  description: string,
  canonicalPath = "/",
  robots = "index, follow"
) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = `${SITE_ORIGIN}${
      canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`
    }`;

    const setMeta = (
      selector: string,
      attrName: "name" | "property",
      attrValue: string,
      content: string
    ) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="robots"]', "name", "robots", robots);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description
    );
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);

    let canonicalEl = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalPath, robots]);
}
