import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { MapPin, ArrowRight, ChevronRight } from "lucide-react";
import { LOCATION_PAGES, SITE_URL, SERVICE_PAGES } from "@/data/seoData";

export const metadata = {
  title: "Digital Marketing Agency Locations in Noida | Area-Wise SEO & Services",
  description:
    "Find Brandmingo digital marketing services near you across Noida Sector 62, 63, 18, 15, 16, 50, 75, 78, 104, 125, 128, 132, 137, 142, Noida Extension, Greater Noida & Indirapuram.",
  alternates: {
    canonical: `${SITE_URL}/locations`,
  },
  openGraph: {
    title: "Digital Marketing Locations in Noida & NCR | Brandmingo",
    description:
      "Explore area-wise digital marketing, SEO, Google Ads & web development services across every major Noida sector.",
    url: `${SITE_URL}/locations`,
    type: "website",
  },
};

export default function LocationsHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE_URL}/locations`,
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
              <span className="font-semibold text-slate-800">
                Noida Service Areas
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <MapPin className="size-3.5" />
                <span>AREA-WISE NOIDA COVERAGE</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Digital Marketing Agency Across{" "}
                <span className="text-[#fc7511]">Every Noida Sector</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Looking for a digital marketing agency near you in Noida? Choose
                your sector below to see how Brandmingo (ITHUM Tower, Sector 62)
                helps local businesses rank #1 on Google and generate daily
                qualified leads.
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-14">
          <Container>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {LOCATION_PAGES.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group p-6 rounded-3xl bg-white border border-slate-100 hover:border-[#fc7511]/40 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(252,117,17,0.12)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fff4eb] text-[#fc7511] text-[10.5px] font-bold">
                        <MapPin className="size-3" />
                        {loc.pincode}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-1">
                      Digital Marketing in {loc.name}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      {loc.zone}
                    </p>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                      {loc.heroDesc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#fc7511]">
                    <span>View {loc.name} SEO Services</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#fffaf5] border border-orange-100">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Core Services Available in All Noida Sectors
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_PAGES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-orange-200 text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#fc7511] hover:border-[#fc7511] transition-colors"
                  >
                    {srv.shortTitle} in Noida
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
