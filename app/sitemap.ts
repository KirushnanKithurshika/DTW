import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { team } from "@/content/team";

/** Add each new page here so search engines can find it. */
const pages = [
  "/",
  "/about",
  "/services",
  ...services.map(({ slug }) => `/services/${slug}`),
  "/case-studies",
  ...caseStudies.map(({ slug }) => `/case-studies/${slug}`),
  ...(team.length ? ["/team"] : []),
  "/careers",
  "/book-a-call",
  "/contact",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: new URL(page, site.url).href }));
}
