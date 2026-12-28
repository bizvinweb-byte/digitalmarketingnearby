import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";
import { INDUSTRY_PAGES } from "@/data/seoContent";
import { SITE_URL, SERVICE_PAGES, OG_IMAGE_URL } from "@/data/seoData";

export const metadata = {
  title: "Industries We Serve | Real Estate, Healthcare, IT & D2C Marketing",
  description:
    "Industry-specific SEO, Google Ads & lead generation solutions by Brandmingo across Real Estate, Healthcare, Education, IT & SaaS, Ecommerce D2C, Startups & Local Businesses.",
  alternates: { canonical: `${SITE_URL}/industries` },
  openGraph: {
    title: "Industries We Serve | Digital Marketing Nearby - Brandmingo",
    description:
      "Customized digital marketing and lead-generation engines tailored to your industry across Noida, Delhi NCR & Pan-India.",
    url: `${SITE_URL}/industries`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Industries We Serve - Brandmingo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | Brandmingo",
    description:
      "Tailored SEO, Google Ads & web growth strategies for 7 core industries in Noida & India.",
    images: [OG_IMAGE_URL],
  },
};

export default function IndustriesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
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
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">Industries</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <Layers className="size-3.5" />
                <span>INDUSTRY-SPECIFIC GROWTH</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Industries We <span className="text-[#fc7511]">Grow Across India</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every industry has unique buyer behavior, CPC benchmarks, and
                trust signals. Explore how Brandmingo tailors SEO, Google Ads,
                and conversion-focused websites for your sector.
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-16">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {INDUSTRY_PAGES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-100 hover:border-[#fc7511]/40 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(252,117,17,0.12)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#fff4eb] text-[#fc7511] text-[10px] font-bold uppercase tracking-wider mb-3">
                      {ind.badge}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-2">
                      {ind.name} Digital Marketing
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {ind.heroDesc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#fc7511]">
                    <span>View {ind.name} Strategy</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#fffaf5] border border-orange-100">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Core Services Powering Every Industry
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_PAGES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-orange-200 text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#fc7511] hover:border-[#fc7511] transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
