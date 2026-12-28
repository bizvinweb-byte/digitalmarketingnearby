import Link from "next/link";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import Container from "@/components/common/Container";
import { ArrowRight, MapPin, LayoutGrid, BookOpen, Home } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Digital Marketing Nearby - Brandmingo",
  description:
    "The page you were looking for could not be found. Explore Brandmingo digital marketing services, Noida sectors, and Pan-India locations.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const quickLinks = [
    { label: "Homepage", href: "/", icon: Home, desc: "Back to Digital Marketing Nearby" },
    { label: "Our Services", href: "/services", icon: LayoutGrid, desc: "SEO, Google Ads, Social Media & Web" },
    { label: "Noida & India Locations", href: "/locations", icon: MapPin, desc: "Sector 62, Noida, NCR & Pan-India" },
    { label: "SEO Blog & Guides", href: "/blog", icon: BookOpen, desc: "Pricing, Local SEO & Growth Tips" },
  ];

  return (
    <ModalProvider>
      <main className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <section className="flex-1 py-16 sm:py-24 bg-gradient-to-b from-[#fff6ee] via-white to-white">
          <Container>
            <div className="max-w-2xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-xs font-bold tracking-wider uppercase mb-4">
                ERROR 404
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
                Let&apos;s Get You Back on{" "}
                <span className="text-[#fc7511]">Track</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                The page you requested may have moved to a cleaner SEO URL. Use
                the links below to explore our digital marketing services across
                Noida, Delhi NCR, and India.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left mb-8">
                {quickLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#fc7511]/50 hover:shadow-md transition-all flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#fff4eb] text-[#fc7511] flex items-center justify-center shrink-0">
                        <Icon className="size-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#fc7511] flex items-center gap-1">
                          <span>{item.label}</span>
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/"
                className="btn-primary px-7 py-3 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>Return to Homepage</span>
                <ArrowRight className="size-4" />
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
