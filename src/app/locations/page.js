import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { MapPin, ArrowRight, ChevronRight, Building2, Globe2, Map } from "lucide-react";
import {
  getLocationsByRegion,
  SITE_URL,
  SERVICE_PAGES,
  OG_IMAGE_URL,
} from "@/data/seoData";

export const metadata = {
  title: "Digital Marketing Locations | Noida Sectors, Delhi NCR & Pan-India Cities",
  description:
    "Explore Brandmingo digital marketing services near you across Noida Sector 62, 63, 18, 15, 50, 75, 104, 125–142, Noida Extension, Greater Noida, Delhi NCR, Gurgaon, Ghaziabad, Faridabad, Mumbai, Bangalore, Pune, Hyderabad, Ahmedabad, Kolkata, Chennai, Lucknow & Jaipur.",
  alternates: {
    canonical: `${SITE_URL}/locations`,
  },
  openGraph: {
    title: "Noida, Delhi NCR & Pan-India Digital Marketing Locations | Brandmingo",
    description:
      "Area-wise SEO, Local SEO, Google Ads & web development services across Noida sectors, Delhi NCR & major Indian metros.",
    url: `${SITE_URL}/locations`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Brandmingo Digital Marketing Locations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Locations | Noida, NCR & Pan-India",
    description:
      "Explore city-wise SEO, Google Ads & lead-generation pages by Brandmingo Media Pvt. Ltd.",
    images: [OG_IMAGE_URL],
  },
};

function LocationGrid({ locations }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {locations.map((loc) => (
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
              {loc.state && (
                <span className="text-[10.5px] font-semibold text-slate-400">
                  {loc.state}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-1">
              Digital Marketing in {loc.name}
            </h3>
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
  );
}

export default function LocationsHubPage() {
  const noidaLocations = getLocationsByRegion("noida");
  const ncrLocations = getLocationsByRegion("ncr");
  const panIndiaLocations = getLocationsByRegion("pan-india");
  const stateLocations = getLocationsByRegion("state");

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

        <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 bg-gradient-to-b from-[#fff6ee] to-white">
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
                Noida, NCR &amp; Pan-India Locations
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <MapPin className="size-3.5" />
                <span>LOCAL &amp; PAN-INDIA COVERAGE</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Digital Marketing Agency in{" "}
                <span className="text-[#fc7511]">Noida, NCR &amp; Pan-India</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Looking for a digital marketing agency near you or scaling across
                major Indian metros? Choose your city or Noida sector below to
                explore tailored SEO, Google Ads, Local Map Pack, and website
                growth strategies from Brandmingo (Sector 62 HQ).
              </p>

              <div className="flex flex-wrap gap-2">
                <a
                  href="#noida-sectors"
                  className="px-4 py-2 rounded-full bg-[#fc7511] text-white text-xs font-bold shadow-xs"
                >
                  Noida Sectors ({noidaLocations.length})
                </a>
                <a
                  href="#delhi-ncr"
                  className="px-4 py-2 rounded-full bg-white border border-orange-200 text-slate-800 hover:border-[#fc7511] text-xs font-bold"
                >
                  Delhi NCR ({ncrLocations.length})
                </a>
                <a
                  href="#pan-india"
                  className="px-4 py-2 rounded-full bg-white border border-orange-200 text-slate-800 hover:border-[#fc7511] text-xs font-bold"
                >
                  Pan-India Cities ({panIndiaLocations.length})
                </a>
                <a
                  href="#indian-states"
                  className="px-4 py-2 rounded-full bg-white border border-orange-200 text-slate-800 hover:border-[#fc7511] text-xs font-bold"
                >
                  All States &amp; UTs ({stateLocations.length})
                </a>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-14 space-y-14">
          <Container>
            {/* 1. Noida */}
            <div id="noida-sectors" className="scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <MapPin className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Noida Sectors, Expressway &amp; Greater Noida
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hyper-local SEO &amp; lead generation from our Sector 62 ITHUM Tower HQ
                  </p>
                </div>
              </div>
              <LocationGrid locations={noidaLocations} />
            </div>

            {/* 2. Delhi NCR */}
            <div id="delhi-ncr" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Building2 className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Delhi NCR Business Hubs
                  </h2>
                  <p className="text-xs text-slate-500">
                    Dedicated growth strategies for Delhi, Gurugram, Ghaziabad &amp; Faridabad
                  </p>
                </div>
              </div>
              <LocationGrid locations={ncrLocations} />
            </div>

            {/* 3. Pan-India */}
            <div id="pan-india" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Globe2 className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Pan-India Major Metros &amp; Growth Cities
                  </h2>
                  <p className="text-xs text-slate-500">
                    Nationwide SEO, Google Ads, D2C &amp; SaaS lead generation across India
                  </p>
                </div>
              </div>
              <LocationGrid locations={panIndiaLocations} />
            </div>

            {/* 4. All Indian States & UTs */}
            <div id="indian-states" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Map className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    All 28 Indian States &amp; UTs
                  </h2>
                  <p className="text-xs text-slate-500">
                    Complete state-wise digital marketing, SEO &amp; lead-generation coverage across India
                  </p>
                </div>
              </div>
              <LocationGrid locations={stateLocations} />
            </div>

            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#fffaf5] border border-orange-100">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Core Services Available Across Every City
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_PAGES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-orange-200 text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#fc7511] hover:border-[#fc7511] transition-colors"
                  >
                    {srv.shortTitle}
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
