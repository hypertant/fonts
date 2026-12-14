import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { COMPANY } from "#/lib/config";

const DEFAULT_IMAGE = "/og-image.png";
const IMAGE_WIDTH = "1200";
const IMAGE_HEIGHT = "630";

const KEYWORDS = [
  "myanmar fonts",
  "burmese fonts",
  "myanmar font",
  "burmese font",
  "myanmar unicode fonts",
  "burmese unicode fonts",
  "myanmar unicode font",
  "burmese unicode font",
  "standard myanmar fonts",
  "standard burmese fonts",
  "myanmar font collection",
  "burmese font collection",
  "myanmar fonts collection",
  "burmese fonts collection",
  "myanmar typography",
  "burmese typography",
  "myanmar webfonts",
  "burmese webfonts",
  "myanmar web fonts",
  "burmese web fonts",
  "myanmar font css",
  "burmese font css",
  "myanmar fonts npm",
  "burmese fonts npm",
  "myanmar font npm package",
  "burmese font npm package",
  "myanmar fonts npm packages",
  "burmese fonts npm packages",
  "myanmar font package",
  "burmese font package",
  "standard font collection",
  "hypertant fonts",
  "@hypertant/fonts",
  "aka01",
  "aka01 font",
  "@hypertant/aka01",
  "myanmar3",
  "myanmar3 font",
  "myanmar nlp font",
  "@hypertant/myanmar3",
  "myanmar angoun",
  "myanmar angoun font",
  "@hypertant/myanmarangoun",
  "myanmar chatu",
  "myanmar chatu font",
  "@hypertant/myanmarchatu",
  "myanmar gantgaw",
  "myanmar gantgaw font",
  "@hypertant/myanmargantgaw",
  "padauk",
  "padauk font",
  "sil font",
  "@hypertant/padauk",
  "pyidaungsu",
  "pyidaungsu font",
  "@hypertant/pyidaungsu"
].join(", ");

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
