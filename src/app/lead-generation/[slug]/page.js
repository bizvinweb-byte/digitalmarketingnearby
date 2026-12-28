import Link from "next/link";
import { notFound } from "next/navigation";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import ConsultationForm from "@/components/common/ConsultationForm";
import SeoFaqList from "@/components/seo/SeoFaqList";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  PhoneCall,
  Target,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  LOCATIONS,
  getLeadGenBySlug,
  getLocationBySlug,
} from "@/data/locations";
import {
  SITE_URL,
  OFFICIAL_WEBSITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  OG_IMAGE_URL,
  getWhatsappUrl,
} from "@/data/seoData";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = getLeadGenBySlug(slug);
  if (!data) return {};

  const url = `${SITE_URL}/lead-generation/${data.slug}`;
  const geoRegion = data.geo?.region || "IN-UP";
  const geoLat = data.geo?.lat ?? 28.627981;
  const geoLng = data.geo?.lng ?? 77.373406;

  return {
    title: data.leadMetaTitle,
    description: data.leadMetaDescription,
    keywords: data.leadKeywords,
    alternates: { canonical: url },
    openGraph: {
      title: data.leadMetaTitle,
      description: data.leadMetaDescription,
      url,
      siteName: "Digital Marketing Nearby",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: data.leadH1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.leadMetaTitle,
      description: data.leadMetaDescription,
      images: [OG_IMAGE_URL],
    },
    other: {
      "geo.region": geoRegion,
      "geo.placename": `${data.name}, ${data.state || "India"}`,
      "geo.position": `${geoLat};${geoLng}`,
      ICBM: `${geoLat}, ${geoLng}`,
    },
  };
}

export default async function LeadGenerationCityPage({ params }) {
  const { slug } = await params;
  const data = getLeadGenBySlug(slug);
  if (!data) notFound();

  const areaLabel = data.slug === "india" ? "India" : data.name;
  const url = `${SITE_URL}/lead-generation/${data.slug}`;
  const whatsappUrl = getWhatsappUrl(
    `Hi Brandmingo, I want to generate more qualified leads in ${areaLabel}. Please share a free lead-generation plan.`
  );

  const nearbyLocations = (data.nearbySlugs || [])
    .map((s) => getLocationBySlug(s))
    .filter(Boolean);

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
          { "@type": "ListItem", position: 3, name: areaLabel, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: data.leadH1,
        description: data.leadMetaDescription,
        url,
        serviceType: "Lead Generation Services",
        provider: { "@id": `${SITE_URL}/#localbusiness` },
        areaServed:
          data.slug === "india"
            ? { "@type": "Country", name: "India" }
            : data.region === "state"
            ? { "@type": "AdministrativeArea", name: `${data.name}, India` }
            : {
                "@type": data.region === "noida" ? "Place" : "City",
                name: data.state ? `${data.name}, ${data.state}` : data.name,
              },
      },
      {
        "@type": "FAQPage",
        mainEntity: data.leadFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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

        <section className="pt-6 pb-12 sm:pt-10 sm:pb-16 bg-gradient-to-b from-[#fff6ee] via-[#fffaf5] to-white">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-6"
            >
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <Link
                href="/lead-generation"
                className="hover:text-[#fc7511] transition-colors"
              >
                Lead Generation
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">{areaLabel}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-4">
                  <Target className="size-3.5" />
                  <span>
                    LEAD GENERATION &bull; {areaLabel.toUpperCase()}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.16] mb-4">
                  {data.leadH1}{" "}
                  <span className="text-[#fc7511] block mt-1">
                    {data.leadH1Highlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                  {data.leadHeroDesc}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-7">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#fc7511] hover:bg-[#e06206] text-white text-sm font-bold shadow-[0_6px_20px_rgba(252,117,17,0.3)] transition-all"
                  >
                    <PhoneCall className="size-4" />
                    <span>Call {PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-[#25D366] text-slate-900 hover:bg-emerald-50 text-sm font-bold transition-all"
                  >
                    <FaWhatsapp className="size-4.5 text-[#25D366]" />
                    <span>Get Leads Plan on WhatsApp</span>
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-orange-100 text-xs sm:text-[13px] text-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong className="text-slate-900">Coverage:</strong>{" "}
                    {data.landmarks}
                  </span>
                  <Link
                    href={`/locations/${data.slug}`}
                    className="inline-flex items-center gap-1 text-[#fc7511] font-bold hover:underline shrink-0"
                  >
                    <span>Digital Marketing in {areaLabel}</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ConsultationForm
                  source={`Lead Gen Page: ${areaLabel}`}
                  initialService="Google Ads & PPC Marketing (High ROI)"
                  subtitle={`Tell us your target customers in ${areaLabel} and get a custom CPL & lead-volume roadmap.`}
                  buttonText={`Get Free ${areaLabel} Lead Plan`}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Lead Channels */}
        <section className="py-12 sm:py-14">
          <Container>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              How We Generate Verified Leads in{" "}
              <span className="text-[#fc7511]">{areaLabel}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {data.leadChannels.map((ch, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-start gap-2.5 mb-2">
                    <CheckCircle2 className="size-5 text-[#fc7511] shrink-0 mt-0.5" />
                    <h3 className="text-base font-bold text-slate-900">
                      {ch.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7.5">
                    {ch.desc}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 4-Step Funnel */}
        <section className="py-12 bg-[#fffaf5] border-y border-orange-100">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-5">
                  Our 4-Step Lead Funnel for{" "}
                  <span className="text-[#fc7511]">{areaLabel}</span>
                </h2>
                <ol className="space-y-3">
                  {data.leadSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-orange-100"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#fc7511] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="lg:col-span-5">
                <div className="p-6 rounded-3xl bg-slate-900 text-white">
                  <h3 className="text-lg font-bold mb-3">
                    Top Lead-Gen Industries in {areaLabel}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {data.industries.map((ind) => (
                      <span
                        key={ind}
                        className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Powered by{" "}
                    <a
                      href={OFFICIAL_WEBSITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#fc7511] font-semibold hover:underline inline-flex items-center gap-0.5"
                    >
                      Brandmingo.com
                      <ExternalLink className="size-3" />
                    </a>{" "}
                    — 5.0★ Google rated agency headquartered at ITHUM Tower,
                    Sector 62, Noida.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQs */}
        <section className="py-12 sm:py-14">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-6">
                Lead Generation FAQs –{" "}
                <span className="text-[#fc7511]">{areaLabel}</span>
              </h2>
              <SeoFaqList faqs={data.leadFaqs} />
            </div>
          </Container>
        </section>

        {/* Related Cities */}
        <section className="pb-14">
          <Container>
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                Lead Generation in Nearby Cities &amp; Sectors
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {nearbyLocations.map((near) => (
                  <Link
                    key={near.slug}
                    href={`/lead-generation/${near.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fffaf5] border border-orange-200 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-[#fc7511] hover:text-white hover:border-[#fc7511] transition-colors"
                  >
                    <MapPin className="size-3.5" />
                    <span>{near.name}</span>
                  </Link>
                ))}
                <Link
                  href="/lead-generation"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-[#fc7511] transition-colors"
                >
                  <span>All Lead Gen Cities</span>
                  <ArrowRight className="size-3.5" />
                </Link>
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
