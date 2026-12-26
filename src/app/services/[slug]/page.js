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
  ChevronRight,
  CheckCircle2,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  SERVICE_PAGES,
  LOCATION_PAGES,
  SITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  getServiceBySlug,
  getWhatsappUrl,
} from "@/data/seoData";

export function generateStaticParams() {
  return SERVICE_PAGES.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const srv = getServiceBySlug(slug);
  if (!srv) return {};

  const url = `${SITE_URL}/services/${srv.slug}`;
  return {
    title: srv.metaTitle,
    description: srv.metaDescription,
    keywords: srv.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: srv.metaTitle,
      description: srv.metaDescription,
      url,
      siteName: "Digital Marketing Nearby",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: srv.metaTitle,
      description: srv.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const srv = getServiceBySlug(slug);
  if (!srv) notFound();

  const url = `${SITE_URL}/services/${srv.slug}`;
  const whatsappUrl = getWhatsappUrl(
    `Hi Brandmingo, I am interested in ${srv.shortTitle} in Noida. Please share pricing and a free strategy.`
  );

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
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          { "@type": "ListItem", position: 3, name: srv.shortTitle, item: url },
        ],
      },
      {
        "@type": "Service",
        name: srv.title,
        description: srv.metaDescription,
        url,
        provider: {
          "@type": "LocalBusiness",
          name: "Brandmingo Media Private Limited",
          telephone: PHONE_TEL,
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: "8th Floor, ITHUM Tower, B-806, Block A, Industrial Area",
            addressLocality: "Sector 62, Noida",
            addressRegion: "Uttar Pradesh",
            postalCode: "201309",
            addressCountry: "IN",
          },
        },
        areaServed: [
          { "@type": "City", name: "Noida" },
          { "@type": "City", name: "Greater Noida" },
          { "@type": "City", name: "Noida Extension" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: srv.faqs.map((faq) => ({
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
                href="/services"
                className="hover:text-[#fc7511] transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">
                {srv.shortTitle}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-4">
                  {srv.badge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.16] mb-4">
                  {srv.h1}{" "}
                  <span className="text-[#fc7511] block mt-1">
                    {srv.h1Highlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                  {srv.heroDesc}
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
                    <span>Get Pricing on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ConsultationForm
                  source={`Service Page: ${srv.shortTitle}`}
                  initialService={srv.shortTitle}
                  subtitle={`Tell us about your goals and get a customized ${srv.shortTitle} plan for Noida.`}
                  buttonText={`Get Free ${srv.shortTitle} Consultation`}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Deliverables */}
        <section className="py-12 sm:py-14">
          <Container>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              What&apos;s Included in{" "}
              <span className="text-[#fc7511]">{srv.shortTitle}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {srv.features.map((feat, i) => (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-start gap-2.5 mb-2">
                    <CheckCircle2 className="size-5 text-[#fc7511] shrink-0 mt-0.5" />
                    <h3 className="text-base font-bold text-slate-900">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed pl-7.5">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Process */}
        <section className="py-12 bg-[#fffaf5] border-y border-orange-100">
          <Container>
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Our Proven <span className="text-[#fc7511]">Process</span>
              </h2>
              <ol className="space-y-3">
                {srv.process.map((step, idx) => (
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
          </Container>
        </section>

        {/* FAQs */}
        <section className="py-12 sm:py-14">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-6">
                {srv.shortTitle} FAQs – Noida
              </h2>
              <SeoFaqList faqs={srv.faqs} />
            </div>
          </Container>
        </section>

        {/* Noida Sector Internal Links */}
        <section className="pb-14">
          <Container>
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                {srv.shortTitle} Across Noida Sectors
              </h2>
              <div className="flex flex-wrap gap-2">
                {LOCATION_PAGES.slice(0, 12).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fffaf5] border border-orange-200 text-xs font-semibold text-slate-800 hover:bg-[#fc7511] hover:text-white hover:border-[#fc7511] transition-colors"
                  >
                    <MapPin className="size-3" />
                    <span>{loc.name}</span>
                  </Link>
                ))}
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-[#fc7511] transition-colors"
                >
                  <span>All Locations</span>
                  <ArrowRight className="size-3" />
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
