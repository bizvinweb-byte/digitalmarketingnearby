import Link from "next/link";
import Container from "./common/Container";
import { MapPin, ArrowRight } from "lucide-react";
import { LOCATION_PAGES } from "@/data/seoData";

export default function AreasServedSection() {
  return (
    <section
      id="locations"
      className="relative w-full py-10 sm:py-12 lg:py-14 bg-[#fffaf5] border-y border-orange-100/70 scroll-mt-24 overflow-hidden"
    >
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-2.5 shadow-2xs">
            <MapPin className="size-3 text-[#fc7511]" />
            <span>AREAS WE SERVE IN NOIDA</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-[1.2] mb-3">
            Digital Marketing Agency{" "}
            <span className="text-[#fc7511]">Near You in Noida</span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-[14.5px] text-slate-600 leading-relaxed max-w-2xl">
            From our Sector 62 headquarters at ITHUM Tower, we deliver area-wise
            Local SEO, Google Ads, Social Media, and fast SEO-friendly websites
            across every major sector in Noida, Noida Extension &amp; Greater
            Noida.
          </p>
          <div className="w-10 h-1 bg-[#fc7511] rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {LOCATION_PAGES.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group p-3 sm:p-3.5 rounded-2xl bg-white border border-orange-100 hover:border-[#fc7511]/50 hover:shadow-[0_10px_28px_rgba(252,117,17,0.12)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <MapPin className="size-3.5 text-[#fc7511] shrink-0" />
                  <span className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#fc7511] transition-colors leading-snug">
                    {loc.name}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-500 leading-snug line-clamp-1">
                  {loc.zone}
                </p>
              </div>
              <div className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#fc7511]">
                <span>Explore</span>
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 border-[#fc7511] text-[#fc7511] hover:bg-[#fc7511] hover:text-white text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
          >
            <span>View All Noida Service Areas</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
