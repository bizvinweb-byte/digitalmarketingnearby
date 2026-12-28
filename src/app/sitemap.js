import { SITE_URL, SERVICE_PAGES } from "@/data/seoData";
import { LOCATIONS } from "@/data/locations";
import { BLOG_POSTS, INDUSTRY_PAGES } from "@/data/seoContent";

export default function sitemap() {
  const lastUpdated = new Date().toISOString().split("T")[0];

  const corePages = [
    {
      url: SITE_URL,
      lastModified: lastUpdated,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/lead-generation`,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/industries`,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const serviceUrls = SERVICE_PAGES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "weekly",
    priority:
      service.slug === "seo-services-noida" ||
      service.slug === "local-seo-gmb-noida" ||
      service.slug === "google-ads-ppc-noida"
        ? 0.95
        : 0.9,
  }));

  const locationUrls = LOCATIONS.map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: lastUpdated,
    changeFrequency:
      loc.slug === "noida" ||
      loc.slug === "noida-sector-62" ||
      loc.slug === "delhi-ncr" ||
      loc.slug === "india"
        ? "daily"
        : "weekly",
    priority:
      loc.slug === "noida" || loc.slug === "india"
        ? 1.0
        : loc.slug === "noida-sector-62" ||
          loc.slug === "noida-sector-63" ||
          loc.slug === "noida-sector-18" ||
          loc.slug === "noida-extension" ||
          loc.slug === "greater-noida" ||
          loc.slug === "delhi-ncr" ||
          loc.slug === "delhi" ||
          loc.slug === "gurgaon" ||
          loc.slug === "mumbai" ||
          loc.slug === "bangalore"
        ? 0.95
        : 0.85,
  }));

  const leadGenUrls = LOCATIONS.map((loc) => ({
    url: `${SITE_URL}/lead-generation/${loc.slug}`,
    lastModified: lastUpdated,
    changeFrequency:
      loc.slug === "noida" ||
      loc.slug === "noida-sector-62" ||
      loc.slug === "delhi-ncr" ||
      loc.slug === "india"
        ? "daily"
        : "weekly",
    priority:
      loc.slug === "noida" ||
      loc.slug === "noida-sector-62" ||
      loc.slug === "india"
        ? 0.95
        : loc.region === "state"
        ? 0.8
        : 0.85,
  }));

  const industryUrls = INDUSTRY_PAGES.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: lastUpdated,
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
    ...leadGenUrls,
    ...industryUrls,
    ...blogUrls,
  ];
}
