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
  MapPin,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  PhoneCall,
  Building2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  LOCATION_PAGES,
  SERVICE_PAGES,
  SITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  ADDRESS_FULL,
  getLocationBySlug,
  getWhatsappUrl,
} from "@/data/seoData";

export function generateStaticParams() {
  return LOCATION_PAGES.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  const url = `${SITE_URL}/locations/${loc.slug}`;
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: [
      `digital marketing agency in ${loc.name.toLowerCase()}`,
      `seo company in ${loc.name.toLowerCase()}`,
      `digital marketing near me ${loc.name.toLowerCase()}`,
      `google ads agency ${loc.name.toLowerCase()}`,
      "digital marketing agency in noida",
      "digital marketing agency near me",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url,
      siteName: "Digital Marketing Nearby",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: loc.metaTitle,
      description: loc.metaDescription,
    },
  };
}

export default async function LocationDetailPage({ params }) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const url = `${SITE_URL}/locations/${loc.slug}`;
  const whatsappUrl = getWhatsappUrl(
    `Hi Brandmingo, I am looking for Digital Marketing & SEO services in ${loc.name}. Please share a free strategy.`
  );

  const nearbyLocations = loc.nearbySlugs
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
            name: "Locations",
            item: `${SITE_URL}/locations`,
          },
          { "@type": "ListItem", position: 3, name: loc.name, item: url },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${url}#localbusiness`,
        name: `Brandmingo - Digital Marketing Agency in ${loc.name}`,
        url,
        image: `${SITE_URL}/brandmingologo.png`,
        telephone: PHONE_TEL,
        email: "hello@brandmingo.com",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "8th Floor, ITHUM Tower, B-806, Block A, Industrial Area",
          addressLocality: "Sector 62, Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "201309",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.627981,
          longitude: 77.373406,
        },
        areaServed: {
          "@type": "Place",
          name: `${loc.name}, Noida, Uttar Pradesh`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faqs.map((faq) => ({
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

        {/* Hero + Embedded Lead Form */}
        <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 bg-gradient-to-b from-[#fff6ee] via-[#fffaf5] to-white overflow-hidden">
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
                href="/locations"
                className="hover:text-[#fc7511] transition-colors"
              >
                Locations
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">{loc.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-4">
                  <MapPin className="size-3.5" />
                  <span>
                    {loc.name.toUpperCase()} &bull; {loc.pincode}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.16] mb-4">
                  {loc.h1}{" "}
                  <span className="text-[#fc7511] block mt-1">
                    {loc.h1Highlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                  {loc.heroDesc}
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
                    <span>WhatsApp Strategy</span>
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-2 text-xs sm:text-[13px] text-slate-700">
                  <div className="flex items-start gap-2">
                    <Building2 className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Key Landmarks:</strong>{" "}
                      {loc.landmarks}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Noida HQ:</strong>{" "}
                      {ADDRESS_FULL}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ConsultationForm
                  source={`Location Page: ${loc.name}`}
                  subtitle={`Get a free SEO & lead-generation audit for your business in ${loc.name}.`}
                  buttonText={`Get Free ${loc.name} SEO Audit`}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Local Context + Why Brandmingo */}
        <section className="py-12 sm:py-14">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                  Why Businesses in{" "}
                  <span className="text-[#fc7511]">{loc.name}</span> Choose
                  Brandmingo
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
                  {loc.localIntro}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    `Hyper-local SEO & Google Maps ranking for ${loc.name}`,
                    "High-intent Google Ads & Call-Only lead campaigns",
                    "Fast Next.js & WordPress websites built for Core Web Vitals",
                    "Transparent Google Search Console & lead reporting",
                    "Dedicated Noida team for quick calls & meetings",
                    "Conversion-first WhatsApp & form funnels",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#fffaf5] border border-orange-100 text-xs sm:text-[13px] text-slate-800 font-medium"
                    >
                      <CheckCircle2 className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 rounded-3xl bg-slate-900 text-white">
                  <h3 className="text-lg font-bold mb-3">
                    Industries We Grow in {loc.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {loc.industries.map((ind) => (
                      <span
                        key={ind}
                        className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Whether you want to rank for &ldquo;digital marketing agency
                    near me&rdquo; or generate qualified leads for your specific
                    industry in {loc.name}, our strategies focus on real ROI.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#fc7511] hover:underline"
                  >
                    <span>Discuss your {loc.name} growth plan</span>
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Services Cross-Links */}
        <section className="py-12 bg-[#fffaf5] border-y border-orange-100">
          <Container>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              Digital Marketing Services in{" "}
              <span className="text-[#fc7511]">{loc.name}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_PAGES.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group p-5 rounded-2xl bg-white border border-orange-100 hover:border-[#fc7511]/50 hover:shadow-md transition-all"
                >
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors mb-1.5">
                    {srv.shortTitle} in {loc.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">
                    {srv.heroDesc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#fc7511]">
                    <span>Learn more</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* FAQs */}
        <section className="py-12 sm:py-14">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-6">
                FAQs – Digital Marketing in{" "}
                <span className="text-[#fc7511]">{loc.name}</span>
              </h2>
              <SeoFaqList faqs={loc.faqs} />
            </div>
          </Container>
        </section>

        {/* Nearby Sectors Internal Links */}
        {nearbyLocations.length > 0 && (
          <section className="pb-14">
            <Container>
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                  Nearby Noida Areas We Also Serve
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {nearbyLocations.map((near) => (
                    <Link
                      key={near.slug}
                      href={`/locations/${near.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fffaf5] border border-orange-200 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-[#fc7511] hover:text-white hover:border-[#fc7511] transition-colors"
                    >
                      <MapPin className="size-3.5" />
                      <span>{near.name}</span>
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-[#fc7511] transition-colors"
                  >
                    <span>All Noida Locations</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </Container>
          </section>
        )}

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
