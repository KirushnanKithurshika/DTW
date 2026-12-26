import { site } from "@/content/site";

/** The path to a page, which Google can show in place of the long address. */
export function breadcrumbs(...steps: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...steps].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, site.url).href,
    })),
  };
}
