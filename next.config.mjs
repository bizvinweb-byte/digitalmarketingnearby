/** @type {import('next').NextConfig} */
const legacyCityRedirects = [
  ["noida", "/locations/noida"],
  ["greater-noida", "/locations/greater-noida"],
  ["noida-extension", "/locations/noida-extension"],
  ["delhi-ncr", "/locations/delhi-ncr"],
  ["delhi", "/locations/delhi"],
  ["gurgaon", "/locations/gurgaon"],
  ["gurugram", "/locations/gurgaon"],
  ["ghaziabad", "/locations/ghaziabad"],
  ["indirapuram", "/locations/indirapuram-ghaziabad"],
  ["faridabad", "/locations/faridabad"],
  ["mumbai", "/locations/mumbai"],
  ["bangalore", "/locations/bangalore"],
  ["bengaluru", "/locations/bangalore"],
  ["pune", "/locations/pune"],
  ["hyderabad", "/locations/hyderabad"],
  ["ahmedabad", "/locations/ahmedabad"],
  ["kolkata", "/locations/kolkata"],
  ["chennai", "/locations/chennai"],
  ["lucknow", "/locations/lucknow"],
  ["jaipur", "/locations/jaipur"],
  ["chandigarh", "/locations/chandigarh"],
  ["indore", "/locations/indore"],
  ["surat", "/locations/surat"],
  ["india", "/locations/india"],
];

const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      ...legacyCityRedirects.map(([city, destination]) => ({
        source: "/",
        has: [{ type: "query", key: "city", value: city }],
        destination,
        permanent: true,
      })),
      // Fallback for any old www or index.html requests
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      // Convenience short aliases
      {
        source: "/seo-services",
        destination: "/services/seo-services-noida",
        permanent: true,
      },
      {
        source: "/local-seo",
        destination: "/services/local-seo-gmb-noida",
        permanent: true,
      },
      {
        source: "/google-ads",
        destination: "/services/google-ads-ppc-noida",
        permanent: true,
      },
      {
        source: "/noida",
        destination: "/locations/noida",
        permanent: true,
      },
      {
        source: "/noida-sector-62",
        destination: "/locations/noida-sector-62",
        permanent: true,
      },
      {
        source: "/delhi-ncr",
        destination: "/locations/delhi-ncr",
        permanent: true,
      },
      {
        source: "/pan-india",
        destination: "/locations/india",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
