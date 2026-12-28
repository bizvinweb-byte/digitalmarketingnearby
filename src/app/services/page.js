import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { ArrowRight, ChevronRight, LayoutGrid } from "lucide-react";
import { SERVICE_PAGES, LOCATION_PAGES, SITE_URL, OG_IMAGE_URL } from "@/data/seoData";

export const metadata = {
  title: "Digital Marketing Services in Noida & India | SEO, Google Ads & Web Dev",
  description:
    "Explore full-service digital marketing by Brandmingo: SEO, Local SEO & Google Business Profile, Google Ads & PPC, Social Media Marketing, Website Development & Ecommerce across Noida, Delhi NCR & Pan-India.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Digital Marketing Services in Noida & India | Brandmingo",
    description:
      "Result-driven SEO, Local SEO, PPC, Social Media & Web Development services across Noida, Delhi NCR & Pan-India.",
    url: `${SITE_URL}/services`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Brandmingo Digital Marketing Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services | Brandmingo",
    description: "SEO, Google Ads, Local SEO, Social Media & Website Development in Noida & India.",
    images: [OG_IMAGE_URL],
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_URL}/services`,
      },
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

        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 bg-gradient-to-b from-[#fff6ee] to-white">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500 mb-6"
            >
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">Services</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <LayoutGrid className="size-3.5" />
                <span>OUR SERVICES IN NOIDA</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Result-Driven Digital Marketing{" "}
                <span className="text-[#fc7511]">Services in Noida</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every service is built around one goal: more qualified clicks,
                higher Google rankings, and measurable leads for your business.
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-14">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICE_PAGES.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-100 hover:border-[#fc7511]/40 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(252,117,17,0.12)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#fff4eb] text-[#fc7511] text-[10px] font-bold uppercase tracking-wider mb-3">
                      {srv.badge}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-2">
                      {srv.h1}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.heroDesc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#fc7511]">
                    <span>Explore {srv.shortTitle}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#fffaf5] border border-orange-100">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Noida Areas We Serve
              </h2>
              <div className="flex flex-wrap gap-2">
                {LOCATION_PAGES.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-xs font-semibold text-slate-800 hover:text-[#fc7511] hover:border-[#fc7511] transition-colors"
                  >
                    {loc.name}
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
