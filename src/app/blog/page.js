import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { ArrowRight, BookOpen, ChevronRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/seoContent";
import { SITE_URL, OG_IMAGE_URL } from "@/data/seoData";

export const metadata = {
  title: "Digital Marketing Blog | Noida SEO, Google Maps & Pan-India Guides",
  description:
    "Practical SEO, Local SEO, Google Maps, Google Search Console indexing, Google Ads & Pan-India digital marketing guides tailored for Indian businesses.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Digital Marketing Blog & SEO Guides | Brandmingo",
    description:
      "Actionable SEO, Google Ads, Search Console indexing & Local Lead Generation guides for Noida & Pan-India businesses.",
    url: `${SITE_URL}/blog`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Brandmingo SEO Blog & Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Blog & SEO Guides | Brandmingo",
    description:
      "Practical SEO, Google Maps, Google Ads & Pan-India growth guides.",
    images: [OG_IMAGE_URL],
  },
};

export default function BlogHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    ],
  };

  return (
    <ModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="min-h-screen bg-white">
        <Navbar />

        <section className="pt-8 pb-12 sm:pt-12 sm:pb-14 bg-gradient-to-b from-[#fff6ee] to-white">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500 mb-6"
            >
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">Blog</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <BookOpen className="size-3.5" />
                <span>NOIDA SEO &amp; GROWTH GUIDES</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Digital Marketing{" "}
                <span className="text-[#fc7511]">Guides &amp; Insights</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Actionable guides on ranking higher on Google, winning Noida
                &ldquo;near me&rdquo; searches, lowering Google Ads CPL, and
                generating qualified leads.
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-16">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group p-6 rounded-3xl bg-white border border-slate-100 hover:border-[#fc7511]/40 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(252,117,17,0.12)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-[#fff4eb] text-[#fc7511] text-[10.5px] font-bold uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                        <Clock className="size-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors leading-snug mb-2">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#fc7511]">
                    <span>Read Guide</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
