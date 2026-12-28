import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import ConsultationForm from "@/components/common/ConsultationForm";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  Star,
} from "lucide-react";
import {
  SITE_URL,
  OFFICIAL_WEBSITE_URL,
  BRAND_LEGAL_NAME,
  ADDRESS_FULL,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_COUNT,
  GOOGLE_REVIEWS_URL,
  GOOGLE_MAPS_URL,
  OG_IMAGE_URL,
} from "@/data/seoData";

export const metadata = {
  title: "About Brandmingo Media Pvt. Ltd. | Noida Sector 62 Digital Marketing Agency",
  description:
    "DigitalMarketingNearby.com is the official lead-generation platform of Brandmingo Media Private Limited (brandmingo.com), a 5.0-star Google-rated digital marketing agency at ITHUM Tower, Sector 62, Noida.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Brandmingo Media Pvt. Ltd. | Noida HQ Agency",
    description:
      "Meet the team behind DigitalMarketingNearby.com & Brandmingo.com — delivering SEO, Google Ads, Social Media & fast websites across Noida, Delhi NCR & India.",
    url: `${SITE_URL}/about`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "About Brandmingo Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Brandmingo Media Pvt. Ltd.",
    description:
      "5.0-star Google-rated digital marketing agency headquartered at ITHUM Tower, Sector 62, Noida.",
    images: [OG_IMAGE_URL],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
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
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">About Brandmingo</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-4">
                  <Building2 className="size-3.5" />
                  <span>OFFICIAL LEAD PORTAL OF BRANDMINGO</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                  About <span className="text-[#fc7511]">{BRAND_LEGAL_NAME}</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                  <strong>DigitalMarketingNearby.com</strong> is the dedicated
                  local search and lead-generation website operated by{" "}
                  <a
                    href={OFFICIAL_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#fc7511] font-semibold hover:underline"
                  >
                    Brandmingo.com
                  </a>{" "}
                  (<strong>{BRAND_LEGAL_NAME}</strong>), headquartered at ITHUM
                  Tower in Sector 62, Noida.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  We help startups, local businesses, real estate brands,
                  clinics, institutes, and D2C/SaaS companies across Noida, Delhi
                  NCR, and all major Indian cities rank higher on Google, fix
                  technical SEO bottlenecks, and generate measurable daily
                  leads.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-7">
                  <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs">
                    <div className="flex items-center gap-1 text-[#fc7511] font-extrabold text-xl">
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                      <span>{GOOGLE_RATING}/5</span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                      {GOOGLE_REVIEWS_COUNT} Google Reviews
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs">
                    <div className="text-[#fc7511] font-extrabold text-xl">200+</div>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                      Projects Delivered
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs col-span-2 sm:col-span-1">
                    <div className="text-[#fc7511] font-extrabold text-xl">Pan-India</div>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                      Noida HQ • All Cities
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-7">
                  <a
                    href={OFFICIAL_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-6 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                  >
                    <span>Visit Official Website (Brandmingo.com)</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#fc7511] text-slate-900 hover:bg-[#fff6ee] text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Award className="size-4 text-[#fc7511]" />
                    <span>Read Google Reviews</span>
                  </a>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Noida Headquarters:</strong>{" "}
                      {ADDRESS_FULL}{" "}
                      <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#fc7511] font-semibold hover:underline ml-1"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ConsultationForm
                  source="About Page"
                  subtitle="Connect directly with our Noida Sector 62 team for a free SEO & growth consultation."
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12 bg-[#fffaf5] border-t border-orange-100">
          <Container>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              What Makes Our Approach <span className="text-[#fc7511]">Different</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: "Engineering-Grade SEO",
                  desc: "We don't stop at keywords — we fix Next.js/React indexing, sitemaps, canonicals, structured data, and Core Web Vitals.",
                },
                {
                  title: "Hyper-Local + Pan-India Reach",
                  desc: "Win 'near me' searches in Noida Sector 62, 18 & 63 while scaling unique city pages across Delhi NCR and major Indian metros.",
                },
                {
                  title: "Strictly Lead & ROI Focused",
                  desc: "Every campaign tracks phone calls, WhatsApp chats, and form submissions — never empty vanity impressions.",
                },
              ].map((item) => (
                <div key={item.title} className="p-6 rounded-2xl bg-white border border-orange-100">
                  <CheckCircle2 className="size-5 text-[#fc7511] mb-3" />
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-[#fc7511] transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold hover:border-[#fc7511] hover:text-[#fc7511] transition-colors"
              >
                <span>View All Cities</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Container>
        </section>

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
