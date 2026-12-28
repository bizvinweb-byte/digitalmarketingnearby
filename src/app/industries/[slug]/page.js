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
import { INDUSTRY_PAGES, getIndustryBySlug } from "@/data/seoContent";
import {
  LOCATION_PAGES,
  SERVICE_PAGES,
  SITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  OG_IMAGE_URL,
  getWhatsappUrl,
} from "@/data/seoData";

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return {};

  const url = `${SITE_URL}/industries/${ind.slug}`;
  return {
    title: ind.metaTitle,
    description: ind.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: ind.metaTitle,
      description: ind.metaDescription,
      url,
      siteName: "Digital Marketing Nearby",
      locale: "en_IN",
      type: "website",
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: ind.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ind.metaTitle,
      description: ind.metaDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const url = `${SITE_URL}/industries/${ind.slug}`;
  const whatsappUrl = getWhatsappUrl(
    `Hi Brandmingo, I need digital marketing & lead generation for my ${ind.name} business in Noida.`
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
            name: "Industries",
            item: `${SITE_URL}/industries`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: ind.name,
            item: url,
          },
        ],
      },
      {
        "@type": "Service",
        name: `${ind.name} Digital Marketing Agency in Noida`,
        description: ind.metaDescription,
        url,
        provider: {
          "@id": `${SITE_URL}/#localbusiness`,
        },
        areaServed: "Noida, Delhi NCR, India",
      },
      {
        "@type": "FAQPage",
        mainEntity: ind.faqs.map((faq) => ({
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
              className="flex items-center gap-1.5 text-xs text-slate-500 mb-6"
            >
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <Link
                href="/industries"
                className="hover:text-[#fc7511] transition-colors"
              >
                Industries
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">{ind.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-4">
                  {ind.badge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.16] mb-4">
                  {ind.h1}{" "}
                  <span className="text-[#fc7511] block mt-1">
                    {ind.h1Highlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                  {ind.heroDesc}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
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
              </div>

              <div className="lg:col-span-5">
                <ConsultationForm
                  source={`Industry Page: ${ind.name}`}
                  subtitle={`Get a custom lead-generation plan for your ${ind.name} business in Noida.`}
                  buttonText={`Get Free ${ind.name} Plan`}
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Common {ind.name} Growth Challenges
                </h2>
                <ul className="space-y-2.5">
                  {ind.challenges.map((c, i) => (
                    <li key={i} className="text-xs sm:text-sm text-slate-700 leading-relaxed flex gap-2">
                      <span className="text-[#fc7511] font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-7 rounded-3xl bg-[#fffaf5] border border-orange-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  How Brandmingo Solves It
                </h2>
                <ul className="space-y-2.5">
                  {ind.solutions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                      <CheckCircle2 className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-10">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 text-center mb-6">
                {ind.name} Marketing FAQs
              </h2>
              <SeoFaqList faqs={ind.faqs} />
            </div>
          </Container>
        </section>

        <section className="pb-14">
          <Container>
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-3">
                  Core Services for {ind.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_PAGES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#fffaf5] border border-orange-200 text-xs font-semibold text-slate-800 hover:bg-[#fc7511] hover:text-white transition-colors"
                    >
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-3">
                  Noida Areas We Serve
                </h2>
                <div className="flex flex-wrap gap-2">
                  {LOCATION_PAGES.slice(0, 10).map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#fc7511] hover:text-[#fc7511]"
                    >
                      <MapPin className="size-3" />
                      {loc.name}
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-[#fc7511]"
                  >
                    <span>All Areas</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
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
