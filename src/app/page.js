import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import IndustriesSection from "@/components/IndustriesSection";
import AreasServedSection from "@/components/AreasServedSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/common/FloatingContact";

export const metadata = {
  title:
    "Digital Marketing Agency in Noida | Top SEO, Google Ads & Web Agency Nearby - Brandmingo",
  description:
    "Looking for a digital marketing agency in Noida or near me? Brandmingo (Sector 62 HQ) delivers SEO, Local SEO, Google Ads, Social Media & fast websites to generate real leads across all Noida sectors.",
  alternates: {
    canonical: "https://digitalmarketingnearby.com",
  },
};

export default function Home() {
  return (
    <ModalProvider>
      <main className="min-h-screen bg-white">
        {/* 1. Global SEO-focused Floating Navbar */}
        <Navbar />

        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Trust & Social Proof Section */}
        <TrustSection />

        {/* 4. Our Digital Marketing Services Section */}
        <ServicesSection />

        {/* 5. Why Choose Brandmingo Section */}
        <WhyChooseUs />

        {/* 6. How We Work / Process Section */}
        <ProcessSection />

        {/* 7. Industries We Serve Section */}
        <IndustriesSection />

        {/* 8. Area-Wise Noida SEO Hub Section (Real Internal Links for Indexing) */}
        <AreasServedSection />

        {/* 9. Client Reviews / Testimonials Section */}
        <ReviewsSection />

        {/* 10. Frequently Asked Questions (FAQ) Section */}
        <FaqSection />

        {/* 11. Lead Generation CTA & Free Consultation Section */}
        <CtaSection />

        {/* 12. High-Converting SEO Footer */}
        <Footer />

        {/* 13. Floating Right-Side Quick Action Contact (Call + WhatsApp) */}
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
