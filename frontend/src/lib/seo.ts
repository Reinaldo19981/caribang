export const SITE_ORIGIN = "https://caribang.com";
export const SITE_NAME = "Caribang";
// Same share image as before, served from the primary domain.
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/social-image.png?v=palm-95f89af`;

export type PageLang = "en" | "nl";

// Dutch-language city pages. Every other page is English.
export const DUTCH_PATHS = ["/amsterdam", "/den-haag", "/rotterdam"] as const;

export function langForPath(pathname: string): PageLang {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return (DUTCH_PATHS as readonly string[]).includes(clean) ? "nl" : "en";
}

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return path === "/"
    ? `${SITE_ORIGIN}/`
    : `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

type SeoOptions = {
  lang?: PageLang;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function pageSeo(
  title: string,
  description: string,
  path: string,
  options: SeoOptions = {},
) {
  const url = absoluteUrl(path);
  const locale = options.lang === "nl" ? "nl_NL" : "en_US";
  const jsonLd = options.jsonLd
    ? Array.isArray(options.jsonLd)
      ? options.jsonLd
      : [options.jsonLd]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: locale },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Caribang" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Caribang" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({
      type: "application/ld+json",
      // Escape "<" so the JSON can never close the script tag early.
      children: JSON.stringify(data).replace(/</g, "\\u003c"),
    })),
  };
}
