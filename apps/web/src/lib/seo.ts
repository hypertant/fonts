import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { COMPANY } from "#/lib/config";

const DEFAULT_IMAGE = "/og-image.png";
const IMAGE_WIDTH = "1200";
const IMAGE_HEIGHT = "630";

const KEYWORDS = "Fonts";

interface Props {
  title: string;
  description?: string;
  image?: string;
  keywords?: string;
}

const getSiteOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

const getPageUrl = createIsomorphicFn()
  .server(() => getRequestUrl())
  .client(() => new URL(window.location.href));

function absoluteUrl(path: string) {
  return new URL(path, getSiteOrigin()).toString();
}

function canonicalUrl() {
  const { origin, pathname } = getPageUrl();
  return `${origin}${pathname}`;
}

export function canonicalLink() {
  return { rel: "canonical", href: canonicalUrl() };
}

export function seo({ title, description, keywords, image }: Props) {
  const imageUrl = absoluteUrl(image ?? DEFAULT_IMAGE);
  const url = canonicalUrl();

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords ?? KEYWORDS },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: title },
    { name: "twitter:creator", content: COMPANY.twitter.creator },
    { name: "twitter:site", content: COMPANY.twitter.site },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: COMPANY.name },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: title },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: IMAGE_WIDTH },
    { property: "og:image:height", content: IMAGE_HEIGHT }
  ];
}
