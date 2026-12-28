import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import ConsultationForm from "@/components/common/ConsultationForm";
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  SITE_URL,
  OFFICIAL_WEBSITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  ADDRESS_FULL,
  GOOGLE_MAPS_URL,
  OG_IMAGE_URL,
  getWhatsappUrl,
} from "@/data/seoData";

export const metadata = {
  title: "Contact Brandmingo | Free Digital Marketing & SEO Consultation in Noida",
  description:
    "Contact Brandmingo Media Pvt. Ltd. at ITHUM Tower, Sector 62, Noida. Call +91 99906 13140, WhatsApp, or book a free SEO, Google Ads & website consultation for Noida or Pan-India.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Brandmingo | Noida Sector 62 HQ",
    description:
      "Call, WhatsApp or visit Brandmingo Media Pvt. Ltd. for a free SEO & lead-generation audit.",
    url: `${SITE_URL}/contact`,
    siteName: "Digital Marketing Nearby",
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Contact Brandmingo Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Brandmingo | Free SEO Audit",
    description:
      "Speak directly with our Noida Sector 62 digital marketing team.",
    images: [OG_IMAGE_URL],
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsappUrl(
    "Hi Brandmingo, I would like to book a free digital marketing & SEO consultation."
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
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

        <section className="pt-8 pb-16 sm:pt-12 bg-gradient-to-b from-[#fff6ee] to-white">
          <Container>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#fc7511] transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800">Contact Us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold tracking-wider uppercase mb-4">
                  GET IN TOUCH
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                  Contact <span className="text-[#fc7511]">Brandmingo</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                  Need more Google rankings, phone calls, or qualified leads in
                  Noida, Delhi NCR, or across India? Reach our Sector 62 team
                  directly.
                </p>

                <div className="space-y-3.5">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#fc7511] transition-colors shadow-2xs"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#fc7511] text-white flex items-center justify-center shrink-0">
                      <PhoneCall className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Call Directly</div>
                      <div className="text-base font-bold text-slate-900">{PHONE_DISPLAY}</div>
                    </div>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#25D366] transition-colors shadow-2xs"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <FaWhatsapp className="size-5.5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">WhatsApp Chat</div>
                      <div className="text-base font-bold text-slate-900">Instant Response on WhatsApp</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#fc7511] transition-colors shadow-2xs"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#fff4eb] text-[#fc7511] flex items-center justify-center shrink-0">
                      <Mail className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Email Us</div>
                      <div className="text-base font-bold text-slate-900">{EMAIL}</div>
                    </div>
                  </a>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                    <div className="flex items-start gap-3">
                      <MapPin className="size-5 text-[#fc7511] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <strong className="text-slate-900 block">Noida Headquarters</strong>
                        {ADDRESS_FULL}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 pl-8">
                      <Clock className="size-4 text-[#fc7511] shrink-0" />
                      <span>Mon – Sat: 09:30 AM – 07:00 PM IST</span>
                    </div>
                    <div className="flex flex-wrap gap-3 pl-8 pt-1">
                      <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#fc7511] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="size-3" />
                      </a>
                      <a
                        href={OFFICIAL_WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#fc7511] hover:underline"
                      >
                        <span>brandmingo.com</span>
                        <ExternalLink className="size-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ConsultationForm
                  source="Contact Page"
                  subtitle="Share your website or business goals — we'll reply with a tailored SEO & lead-generation plan."
                />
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
