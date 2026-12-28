import Link from "next/link";
import Container from "./common/Container";
import { MapPin, ArrowRight, Globe2, Building2, Map } from "lucide-react";
import { getLocationsByRegion } from "@/data/seoData";

export default function AreasServedSection() {
  const noidaLocations = getLocationsByRegion("noida");
  const ncrLocations = getLocationsByRegion("ncr");
  const panIndiaLocations = getLocationsByRegion("pan-india");
  const stateLocations = getLocationsByRegion("state");

  return (
    <section
      id="locations"
      className="relative w-full py-10 sm:py-12 lg:py-14 bg-[#fffaf5] border-y border-orange-100/70 scroll-mt-24 overflow-hidden"
    >
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[10.5px] sm:text-xs font-bold tracking-wider uppercase mb-2.5 shadow-2xs">
            <MapPin className="size-3 text-[#fc7511]" />
            <span>NOIDA &bull; DELHI NCR &bull; ALL CITIES &amp; STATES</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-[1.2] mb-3">
            Digital Marketing Agency{" "}
            <span className="text-[#fc7511]">Near Me &amp; Across All of India</span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-[14.5px] text-slate-600 leading-relaxed max-w-2xl">
            From our Sector 62 headquarters at ITHUM Tower, Brandmingo delivers
            area-wise Local SEO, Google Ads, Social Media, and lead-generation
            websites across every Noida sector, Delhi NCR, major Indian metros,
            and all 28 Indian states &amp; UTs.
          </p>
          <div className="w-10 h-1 bg-[#fc7511] rounded-full mt-3" />
        </div>

        {/* 1. Noida Sectors & Borders */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <h3 className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
              <MapPin className="size-4 text-[#fc7511]" />
              <span>Noida Sectors, Expressway &amp; Greater Noida</span>
            </h3>
            <span className="text-[11px] font-semibold text-slate-500 hidden sm:inline">
              {noidaLocations.length} Hyper-Local Pages
            </span>
          </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3">
          {noidaLocations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group p-2.5 sm:p-3.5 rounded-2xl bg-white border border-orange-100 hover:border-[#fc7511]/50 hover:shadow-[0_10px_28px_rgba(252,117,17,0.12)] transition-all duration-200 flex flex-col justify-between"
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
        </div>

        {/* 2. Delhi NCR + Pan-India Metros */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          <div className="lg:col-span-5 p-5 rounded-3xl bg-white border border-orange-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <h3 className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900 mb-3.5">
              <Building2 className="size-4 text-[#fc7511]" />
              <span>Delhi NCR Hubs</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {ncrLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group p-3 rounded-xl bg-[#fffaf5] border border-orange-100 hover:bg-[#fc7511] hover:border-[#fc7511] transition-all flex items-center justify-between gap-2"
                >
                  <span className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-white truncate">
                    {loc.name}
                  </span>
                  <ArrowRight className="size-3.5 text-[#fc7511] group-hover:text-white shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-5 rounded-3xl bg-white border border-orange-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <h3 className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900 mb-3.5">
              <Globe2 className="size-4 text-[#fc7511]" />
              <span>Pan-India Major Cities</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {panIndiaLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fffaf5] border border-orange-200/80 hover:bg-[#fc7511] hover:border-[#fc7511] text-xs font-semibold text-slate-800 hover:text-white transition-all"
                >
                  <span>{loc.name}</span>
                  <ArrowRight className="size-3 text-[#fc7511] group-hover:text-white transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 3. All Indian States & UTs */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-orange-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h3 className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
              <Map className="size-4 text-[#fc7511]" />
              <span>All Indian States &amp; UTs (Pan-India Coverage)</span>
            </h3>
            <span className="text-[11px] font-semibold text-slate-500">
              {stateLocations.length} State Pages
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {stateLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="px-3 py-1.5 rounded-full bg-[#fffaf5] border border-orange-200/70 hover:bg-[#fc7511] hover:border-[#fc7511] text-[11.5px] font-semibold text-slate-800 hover:text-white transition-colors"
              >
                {loc.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 border-[#fc7511] text-[#fc7511] hover:bg-[#fc7511] hover:text-white text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
          >
            <span>Explore All Cities &amp; States</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/lead-generation"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#fc7511] hover:bg-[#e06206] text-white text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
          >
            <span>Lead Generation by City &amp; State</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
