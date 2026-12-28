import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Globe2,
  Map,
  MapPin,
  PhoneCall,
  Target,
} from "lucide-react";
import {
  ALL_NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  PAN_INDIA_LOCATIONS,
  STATE_LOCATIONS,
} from "@/data/locations";
import {
  SITE_URL,
  OG_IMAGE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/data/seoData";

export const metadata = {
  title:
    "Lead Generation Services in Noida, Delhi NCR & Pan-India | Brandmingo",
  description:
    "Get daily phone calls, WhatsApp chats & verified B2B/B2C leads across Noida Sector 62, 63, 18, Greater Noida, Delhi NCR, Mumbai, Bangalore, Pune, Hyderabad & Pan-India.",
  alternates: { canonical: `${SITE_URL}/lead-generation` },
  openGraph: {
    title: "Lead Generation Services | Noida, NCR & Pan-India - Brandmingo",
    description:
      "High-intent Google Ads, Meta Lead Forms, Call-Only campaigns & Local SEO lead funnels across 36+ Noida sectors & Indian cities.",
    url: `${SITE_URL}/lead-generation`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Lead Generation Services - Brandmingo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Services in Noida & Pan-India | Brandmingo",
    description:
      "Verified calls, WhatsApp leads & qualified enquiries powered by Brandmingo Media Pvt. Ltd.",
    images: [OG_IMAGE_URL],
  },
};

function LeadCityGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((loc) => (
        <Link
          key={loc.slug}
          href={`/lead-generation/${loc.slug}`}
          className="group p-5 rounded-2xl bg-white border border-slate-100 hover:border-[#fc7511]/45 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(252,117,17,0.12)] transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#fff4eb] text-[#fc7511] text-[10.5px] font-bold">
                <Target className="size-3" />
                {loc.pincode}
              </span>
              <span className="text-[10.5px] font-semibold text-slate-400">
                {loc.state}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-1">
              Lead Generation in {loc.slug === "india" ? "India" : loc.name}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-1">{loc.zone}</p>
          </div>
          <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#fc7511]">
            <span>View Lead Strategy</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function LeadGenerationHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Lead Generation Services",
            item: `${SITE_URL}/lead-generation`,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Lead Generation Services in Noida, Delhi NCR & Pan-India",
        description: metadata.description,
        url: `${SITE_URL}/lead-generation`,
        serviceType: "Lead Generation, Google Ads, Meta Lead Ads & Local SEO",
        provider: { "@id": `${SITE_URL}/#localbusiness` },
        areaServed: { "@type": "Country", name: "India" },
      },
    ],
  };

  return (
    <ModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
              <span className="font-semibold text-slate-800">
                Lead Generation Services
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-3">
                <Target className="size-3.5" />
                <span>PERFORMANCE LEAD GENERATION &bull; PAN-INDIA</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                Lead Generation Services for{" "}
                <span className="text-[#fc7511]">
                  Noida, NCR &amp; Every Major City
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Built strictly for measurable business growth: qualified phone
                calls, WhatsApp chats, and verified form leads powered by
                high-intent Google Ads, Meta Lead Forms, Local SEO, and
                conversion-engineered landing pages.
              </p>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="btn-primary px-6 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                >
                  <PhoneCall className="size-4" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href="#noida-leads"
                  className="px-4 py-2.5 rounded-full bg-white border border-orange-200 text-xs font-bold text-slate-800 hover:border-[#fc7511]"
                >
                  Noida ({ALL_NOIDA_LOCATIONS.length})
                </a>
                <a
                  href="#ncr-leads"
                  className="px-4 py-2.5 rounded-full bg-white border border-orange-200 text-xs font-bold text-slate-800 hover:border-[#fc7511]"
                >
                  Delhi NCR ({NCR_LOCATIONS.length})
                </a>
                <a
                  href="#pan-india-leads"
                  className="px-4 py-2.5 rounded-full bg-white border border-orange-200 text-xs font-bold text-slate-800 hover:border-[#fc7511]"
                >
                  Pan-India ({PAN_INDIA_LOCATIONS.length})
                </a>
                <a
                  href="#state-leads"
                  className="px-4 py-2.5 rounded-full bg-white border border-orange-200 text-xs font-bold text-slate-800 hover:border-[#fc7511]"
                >
                  All States ({STATE_LOCATIONS.length})
                </a>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-16 space-y-14">
          <Container>
            <div id="noida-leads" className="scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <MapPin className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Lead Generation in Noida Sectors &amp; Greater Noida
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hyper-local call &amp; WhatsApp funnels from our Sector 62 ITHUM Tower HQ
                  </p>
                </div>
              </div>
              <LeadCityGrid items={ALL_NOIDA_LOCATIONS} />
            </div>

            <div id="ncr-leads" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Building2 className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Lead Generation Across Delhi NCR
                  </h2>
                  <p className="text-xs text-slate-500">
                    Geo-segmented B2B, clinic, education &amp; real estate leads
                  </p>
                </div>
              </div>
              <LeadCityGrid items={NCR_LOCATIONS} />
            </div>

            <div id="pan-india-leads" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Globe2 className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Pan-India Lead Generation Cities
                  </h2>
                  <p className="text-xs text-slate-500">
                    Scale verified B2B, D2C &amp; local enquiries across India&apos;s top hubs
                  </p>
                </div>
              </div>
              <LeadCityGrid items={PAN_INDIA_LOCATIONS} />
            </div>

            <div id="state-leads" className="pt-12 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center">
                  <Map className="size-4.5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Lead Generation Across All 28 Indian States &amp; UTs
                  </h2>
                  <p className="text-xs text-slate-500">
                    State-wide B2B, D2C &amp; local call/WhatsApp lead funnels across India
                  </p>
                </div>
              </div>
              <LeadCityGrid items={STATE_LOCATIONS} />
            </div>
          </Container>
        </section>

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
