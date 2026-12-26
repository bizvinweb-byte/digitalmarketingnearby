import { SITE_URL, LOCATION_PAGES, SERVICE_PAGES } from "@/data/seoData";
import { BLOG_POSTS, INDUSTRY_PAGES } from "@/data/seoContent";

export default function sitemap() {
  const currentDate = new Date().toISOString();

  const corePages = [
    {
      url: SITE_URL,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const serviceUrls = SERVICE_PAGES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority:
      service.slug === "seo-services-noida" ||
      service.slug === "local-seo-gmb-noida" ||
      service.slug === "google-ads-ppc-noida"
        ? 0.95
        : 0.9,
  }));

  const locationUrls = LOCATION_PAGES.map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: currentDate,
    changeFrequency:
      loc.slug === "noida" ||
      loc.slug === "noida-sector-62" ||
      loc.slug === "noida-sector-18"
        ? "daily"
        : "weekly",
    priority:
      loc.slug === "noida"
        ? 1.0
        : loc.slug === "noida-sector-62" ||
          loc.slug === "noida-sector-63" ||
          loc.slug === "noida-sector-18" ||
          loc.slug === "noida-extension" ||
          loc.slug === "greater-noida"
        ? 0.95
        : 0.85,
  }));

  const industryUrls = INDUSTRY_PAGES.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const blogUrls = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...corePages,
    ...serviceUrls,
    ...locationUrls,
    ...industryUrls,
    ...blogUrls,
  ];
}
