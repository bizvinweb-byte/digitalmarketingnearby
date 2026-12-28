export default function manifest() {
  return {
    name: "Digital Marketing Nearby — Brandmingo",
    short_name: "Brandmingo",
    description:
      "Lead generation & SEO services platform by Brandmingo Media Private Limited (Noida Sector 62 HQ). Serving Noida, Delhi NCR & Pan-India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#fc7511",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/brandmingologo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
