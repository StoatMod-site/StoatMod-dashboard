import type { MetadataRoute } from "next";
import { allContentPages } from "./content";
import { SECTION_LINKS_UPDATED, sectionLinks } from "./content/section-links";
import { CATEGORY_INDEX_MINIMUM, categoryReplacingTag, discoveryCategories, serversInCategory } from "./lib/discovery-catalog";
import { discoveryOgPath, serverOgUrl } from "./lib/discovery-seo";
import { getRequiredPublicDiscovery } from "./lib/public-data.server";
import { discoveryServerSlug, slugify } from "./lib/public-slugs";
import { isPrivatePreview } from "./lib/preview";
import { absoluteUrl } from "./lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPrivatePreview()) return [];
  const core = [
    { path: "/", updated: "2026-12-24" },
    { path: "/features", updated: "2026-10-15" },
    { path: "/guides", updated: "2026-10-15" },
    { path: "/docs", updated: "2026-10-15" },
    { path: "/discovery", updated: "2026-10-21", images: [absoluteUrl(discoveryOgPath("hub"))] },
    { path: "/discovery/advertise", updated: "2026-10-21", images: [absoluteUrl(discoveryOgPath("advertise"))] },
    { path: "/discovery/top", updated: "2026-10-21", images: [absoluteUrl(discoveryOgPath("top"))] },
    { path: "/discovery/new", updated: "2026-10-21", images: [absoluteUrl(discoveryOgPath("new"))] },
    { path: "/discovery/categories", updated: "2026-10-21", images: [absoluteUrl(discoveryOgPath("categories"))] },
    { path: "/discovery/verified", updated: "2026-10-22", images: [absoluteUrl(discoveryOgPath("verified"))] },
    { path: "/privacy", updated: "2026-10-22" },
    { path: "/privacy-changes", updated: "2026-11-19" },
    { path: "/stoat-privacy", updated: "2026-11-19" },
    { path: "/stoat-bots", updated: "2026-12-24" },
    { path: "/compare", updated: "2026-11-19", images: [absoluteUrl("/compare/og-stoat-bots-comparison.png")] },
    { path: "/status", updated: "2026-09-30" },
  ];
  const content = allContentPages().map(({ href, page }) => ({
    path: href,
    updated: sectionLinks[href] && page.updated < SECTION_LINKS_UPDATED ? SECTION_LINKS_UPDATED : page.updated,
  }));
  const dynamic: { path: string; updated?: string; images?: string[] }[] = [];
  const servers = await getRequiredPublicDiscovery();
  for (const server of servers) {
    dynamic.push({
      path: "/discovery/servers/" + discoveryServerSlug(server),
      images: [serverOgUrl(server), server.server_banner_url, server.server_icon_url].filter(Boolean),
      updated: [server.updated_at, server.approved_at].find(
        (value): value is string => typeof value === "string" && Number.isFinite(Date.parse(value)),
      ),
    });
  }
  for (const category of discoveryCategories) {
    if (serversInCategory(servers, category).length >= CATEGORY_INDEX_MINIMUM) dynamic.push({ path: "/discovery/categories/" + category.slug, images: [absoluteUrl(discoveryOgPath("category-" + category.slug))] });
  }
  const tagCounts = new Map<string, number>();
  for (const server of servers) {
    for (const key of new Set(server.tags.map(slugify))) {
      tagCounts.set(key, (tagCounts.get(key) || 0) + 1);
    }
  }
  for (const [key, count] of tagCounts) {
    if (count >= 3 && !categoryReplacingTag(key)) dynamic.push({ path: "/discovery/tags/" + key });
  }
  const unique = new Map([...core, ...content, ...dynamic].map((entry) => [entry.path, entry]));
  return [...unique.values()].map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: entry.updated,
    ...("images" in entry && entry.images ? { images: entry.images } : {}),
  }));
}
