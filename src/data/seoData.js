export const SITE_URL = "https://digitalmarketingnearby.com";
export const OFFICIAL_WEBSITE_URL = "https://brandmingo.com";
export const BRAND_NAME = "Brandmingo";
export const BRAND_LEGAL_NAME = "Brandmingo Media Private Limited";
export const PHONE_DISPLAY = "+91 99906 13140";
export const PHONE_TEL = "+919990613140";
export const EMAIL = "hello@brandmingo.com";
export const ADDRESS_FULL =
  "8th Floor, ITHUM Tower, B-806, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309";
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEWS_COUNT = "36";
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?kgmid=/g/11st_0w8_j&hl=en-IN&q=Brandmingo+Media+Private+Limited&shem=epsd1,esd2e,ltae,rimspwouoe,sdpie&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=8a7707c496ebce9f&utm_source=epsd1,esd2e,ltae,rimspwouoe,sdpie,sh/x/loc/osrp/m5/1";
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Brandmingo+Media+Private+Limited+ITHUM+Tower+Sector+62+Noida";
export const OG_IMAGE_URL = `${SITE_URL}/opengraph-image`;
export const WHATSAPP_BASE = "https://wa.me/919990613140";

export function getWhatsappUrl(message) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_PAGES = [
  {
    slug: "seo-services-noida",
    shortTitle: "SEO Services",
    title: "SEO Company & Services in Noida | Rank #1 on Google",
    metaTitle: "Best SEO Company in Noida | Result-Driven SEO Services Nearby",
    metaDescription:
      "Looking for the best SEO company in Noida? Brandmingo delivers technical SEO, on-page optimization, local SEO & high-authority link building to rank #1 on Google and drive leads.",
    h1: "Best SEO Company in Noida",
    h1Highlight: "Rank Higher & Get Organic Leads",
    badge: "SEO SERVICES IN NOIDA",
    heroDesc:
      "Dominate Google search results for high-intent keywords in Noida & Delhi NCR. We combine technical SEO, conversion-focused content, and local authority building to bring steady, compounding leads.",
    keywords: [
      "seo company in noida",
      "seo services in noida",
      "best seo agency in noida",
      "seo agency near me",
      "organic seo noida",
    ],
    iconName: "Search",
    features: [
      {
        title: "Technical SEO Audit & Fixes",
        desc: "Crawlability, Core Web Vitals, sitemap, robots.txt, schema markup, and indexing issue resolution.",
      },
      {
        title: "On-Page & Keyword Optimization",
        desc: "Intent-mapped keyword research, title/meta optimization, semantic headings, and internal linking.",
      },
      {
        title: "Local SEO & Map Pack Ranking",
        desc: "Rank in Google's top 3 Local Pack for 'near me' searches across Noida sectors.",
      },
      {
        title: "Authority Link Building",
        desc: "Clean, white-hat backlinks, local citations, and digital PR that build real domain trust.",
      },
      {
        title: "SEO Content Strategy",
        desc: "Service pages, area landing pages, and helpful guides designed to rank and convert.",
      },
      {
        title: "Transparent Monthly Reporting",
        desc: "Track keyword rankings, Search Console clicks, impressions, and real phone/form leads.",
      },
    ],
    process: [
      "Complete website, technical & competitor SEO audit for Noida SERPs.",
      "High-intent keyword mapping (commercial + 'near me' + sector-wise terms).",
      "On-page fixes, schema implementation, and Google Search Console optimization.",
      "Local citations, content expansion, and white-hat authority building.",
      "Monthly conversion tracking and ranking acceleration.",
    ],
    faqs: [
      {
        question: "How much do SEO services cost in Noida?",
        answer:
          "SEO packages in Noida depend on your website size, competition, and target locations. We offer customized monthly plans for startups, local businesses, and enterprises. Request a free audit for an exact quote.",
      },
      {
        question: "How long does it take to rank on Google in Noida?",
        answer:
          "Technical fixes and low-competition local sector keywords can show movement within 4–8 weeks, while competitive terms like 'digital marketing agency in Noida' typically take 3–6 months of consistent execution.",
      },
      {
        question: "Will you optimize my website for Google Search Console indexing?",
        answer:
          "Yes. We fix sitemap errors, duplicate canonicals, crawl errors, and structured data so Google discovers and indexes your important service and location pages cleanly.",
      },
    ],
  },
  {
    slug: "local-seo-gmb-noida",
    shortTitle: "Local SEO & GMB",
    title: "Local SEO & Google Business Profile Services in Noida",
    metaTitle: "Local SEO Agency in Noida | Google Business Profile & 'Near Me' Ranking",
    metaDescription:
      "Rank in Google's Top 3 Map Pack for 'near me' searches in Noida. Brandmingo optimizes Google Business Profile, local citations, reviews, and sector-wise landing pages.",
    h1: "Local SEO Agency in Noida",
    h1Highlight: "Dominate 'Near Me' Searches",
    badge: "LOCAL SEO & GOOGLE MAPS",
    heroDesc:
      "Turn local searches like 'agency near me' and 'best service in Noida' into real phone calls, WhatsApp chats, and store visits with hyper-local SEO and Google Business Profile optimization.",
    keywords: [
      "local seo services noida",
      "google business profile optimization noida",
      "near me seo agency noida",
      "google map ranking noida",
    ],
    iconName: "MapPin",
    features: [
      {
        title: "Google Business Profile Optimization",
        desc: "Categories, services, products, Q&A, geo-tagged photos, posts, and keyword-rich descriptions.",
      },
      {
        title: "Hyper-Local Sector Pages",
        desc: "Dedicated, helpful pages targeting Noida Sector 62, 63, 18, 15, Noida Extension & Greater Noida.",
      },
      {
        title: "NAP Consistency & Citations",
        desc: "Accurate Name, Address & Phone listings across trusted Indian directories and maps.",
      },
      {
        title: "Review Growth Strategy",
        desc: "Ethically grow authentic 5-star Google reviews that boost both rankings and call conversions.",
      },
      {
        title: "LocalBusiness Schema Markup",
        desc: "Rich structured data with geo-coordinates, service areas, hours, and verified contact info.",
      },
      {
        title: "Call & Direction Tracking",
        desc: "Measure calls, website clicks, and direction requests directly from Google Search & Maps.",
      },
    ],
    process: [
      "Audit your Google Business Profile and Noida Map Pack competitors.",
      "Optimize categories, services, visuals, and NAP details across the web.",
      "Build area-wise local landing pages with unique content and LocalBusiness schema.",
      "Set up review generation workflows and weekly GBP updates.",
      "Track phone calls, direction requests, and 'near me' keyword visibility.",
    ],
    faqs: [
      {
        question: "How do I rank for 'near me' searches in Noida?",
        answer:
          "Ranking for 'near me' searches requires a well-optimized Google Business Profile, consistent local citations, real customer reviews, fast mobile UX, and location-specific pages covering Noida sectors.",
      },
      {
        question: "Do you handle Google Maps suspension or verification issues?",
        answer:
          "Yes, we guide businesses through profile verification, category cleanup, and compliance checks to keep your Google Business Profile healthy and visible.",
      },
    ],
  },
  {
    slug: "google-ads-ppc-noida",
    shortTitle: "Google Ads & PPC",
    title: "Google Ads & PPC Agency in Noida | Instant Qualified Leads",
    metaTitle: "Google Ads Agency in Noida | High-ROI PPC Lead Generation Company",
    metaDescription:
      "Need instant leads in Noida? Brandmingo is a top Google Ads & PPC agency in Noida running Search, Display, Call-Only & YouTube campaigns focused on real ROI and lower CPL.",
    h1: "Google Ads & PPC Agency in Noida",
    h1Highlight: "Get Qualified Leads Fast",
    badge: "GOOGLE ADS & PPC",
    heroDesc:
      "Appear at the top of Google Search today while your SEO builds momentum. We manage high-intent PPC campaigns engineered for phone calls, WhatsApp leads, and lower cost-per-lead.",
    keywords: [
      "google ads agency in noida",
      "ppc company in noida",
      "lead generation agency noida",
      "performance marketing agency noida",
    ],
    iconName: "BarChart3",
    features: [
      {
        title: "High-Intent Search Campaigns",
        desc: "Target buyers actively searching for your service in Noida, Greater Noida & Delhi NCR.",
      },
      {
        title: "Negative Keyword Protection",
        desc: "Eliminate wasted ad spend from irrelevant searches and job-seeker queries.",
      },
      {
        title: "High-Converting Landing Pages",
        desc: "Fast, mobile-first landing pages built to turn ad clicks into calls and form submissions.",
      },
      {
        title: "Call-Only & WhatsApp Extensions",
        desc: "Let mobile users in Noida call or message your sales team in one tap.",
      },
      {
        title: "Conversion Tracking Setup",
        desc: "Accurate GA4, Google Tag Manager, and call tracking for full ROI visibility.",
      },
      {
        title: "Weekly Bid & Ad Copy Testing",
        desc: "Continuous optimization to improve Quality Score, CTR, and cost per acquisition.",
      },
    ],
    process: [
      "Understand your target customer, service margins, and Noida geo-radius.",
      "Research high-intent keywords and structure tightly themed ad groups.",
      "Launch Search/Call campaigns with tracking and conversion-focused landing pages.",
      "Refine negative keywords, bids, and ad copy every week to cut CPL.",
    ],
    faqs: [
      {
        question: "How quickly can Google Ads generate leads in Noida?",
        answer:
          "Google Ads can start generating targeted clicks, calls, and form enquiries within 24–48 hours of campaign launch and approval.",
      },
      {
        question: "What minimum ad budget do you recommend?",
        answer:
          "For local Noida campaigns, most businesses start between ₹15,000 and ₹50,000/month in ad spend depending on industry competitiveness.",
      },
    ],
  },
  {
    slug: "social-media-marketing-noida",
    shortTitle: "Social Media Marketing",
    title: "Social Media Marketing Agency in Noida | Meta Ads & Reels",
    metaTitle: "Social Media Marketing Agency in Noida | Instagram, Facebook & LinkedIn",
    metaDescription:
      "Grow your brand and leads with Brandmingo, a leading social media marketing agency in Noida. Strategy, reels, Meta Ads, LinkedIn marketing & content creation.",
    h1: "Social Media Marketing in Noida",
    h1Highlight: "Build Brand & Generate Leads",
    badge: "SOCIAL MEDIA & META ADS",
    heroDesc:
      "Stand out on Instagram, Facebook, and LinkedIn with scroll-stopping creatives, local audience targeting, and performance-driven Meta Lead Ads.",
    keywords: [
      "social media marketing agency in noida",
      "meta ads agency noida",
      "instagram marketing noida",
      "facebook ads company in noida",
    ],
    iconName: "Share2",
    features: [
      {
        title: "Instagram & Facebook Ads",
        desc: "Hyper-targeted lead generation and retargeting ads for Noida & NCR buyers.",
      },
      {
        title: "Content Calendar & Creatives",
        desc: "Branded carousels, reels, static graphics, and copy tailored to your audience.",
      },
      {
        title: "LinkedIn B2B Growth",
        desc: "Ideal for IT, SaaS, corporate, and consulting companies in Noida Sector 62, 63 & 142.",
      },
      {
        title: "Community Management",
        desc: "Consistent posting, DM/comment responsiveness, and reputation management.",
      },
    ],
    process: [
      "Brand voice audit and competitor creative analysis.",
      "Monthly content calendar & high-converting ad creative design.",
      "Targeted Meta/LinkedIn campaigns with WhatsApp & instant lead forms.",
      "Weekly creative testing and lead quality optimization.",
    ],
    faqs: [
      {
        question: "Do you run both organic social media and paid Meta Ads?",
        answer:
          "Yes, we offer both monthly organic management and performance-focused Facebook/Instagram lead generation campaigns.",
      },
    ],
  },
  {
    slug: "website-development-noida",
    shortTitle: "Website Development",
    title: "Website Development Company in Noida | Next.js & WordPress",
    metaTitle: "Website Development Company in Noida | Fast, SEO-Friendly Websites",
    metaDescription:
      "Brandmingo builds fast, mobile-first, SEO-friendly Next.js, React, WordPress & Shopify websites in Noida engineered to rank on Google and convert visitors into leads.",
    h1: "Website Development in Noida",
    h1Highlight: "Fast, SEO-Ready & Built to Convert",
    badge: "WEB DEVELOPMENT",
    heroDesc:
      "Your website is your 24/7 salesperson. We build lightning-fast Next.js, WordPress, and Shopify websites with clean SEO architecture, strong Core Web Vitals, and high-converting lead forms.",
    keywords: [
      "website development company in noida",
      "web design company in noida",
      "next.js development noida",
      "wordpress developer in noida",
    ],
    iconName: "Code2",
    features: [
      {
        title: "Next.js & React Websites",
        desc: "Blazing-fast SSR/SSG websites optimized for Google Core Web Vitals and SEO.",
      },
      {
        title: "WordPress & Business Sites",
        desc: "Easy-to-manage corporate and local service websites built for lead generation.",
      },
      {
        title: "SEO-First Architecture",
        desc: "Semantic HTML, clean URLs, schema markup, XML sitemap, and mobile responsiveness.",
      },
      {
        title: "Conversion-Focused UX",
        desc: "Strategic CTAs, WhatsApp integration, fast forms, and trust-building layouts.",
      },
    ],
    process: [
      "Discovery, sitemap planning, and conversion wireframe.",
      "UI/UX design tailored to your brand identity and Noida audience.",
      "Clean, responsive development with speed & technical SEO built in.",
      "Testing, Search Console setup, analytics, and launch support.",
    ],
    faqs: [
      {
        question: "Are the websites you build SEO-friendly from day one?",
        answer:
          "Yes. Every website we deliver includes clean semantic markup, meta tags, XML sitemap, mobile optimization, schema data, and Core Web Vitals optimization.",
      },
    ],
  },
  {
    slug: "ecommerce-marketing-noida",
    shortTitle: "Ecommerce Management",
    title: "Ecommerce Management & Marketing Agency in Noida",
    metaTitle: "Ecommerce Marketing & Shopify Management Agency in Noida",
    metaDescription:
      "Scale your D2C or marketplace store with Brandmingo in Noida. Shopify SEO, Google Shopping Ads, Meta Catalog Ads, Amazon/Flipkart listing optimization & CRO.",
    h1: "Ecommerce Marketing in Noida",
    h1Highlight: "Scale Store Traffic & Sales",
    badge: "ECOMMERCE GROWTH",
    heroDesc:
      "From Shopify store setup and product SEO to Google Shopping Ads and conversion rate optimization, we help Noida & pan-India D2C brands turn browsers into repeat buyers.",
    keywords: [
      "ecommerce marketing agency noida",
      "shopify development noida",
      "amazon account management noida",
    ],
    iconName: "ShoppingBag",
    features: [
      {
        title: "Shopify & WooCommerce SEO",
        desc: "Optimize collection and product pages to capture high-intent buying searches.",
      },
      {
        title: "Google Shopping & PMax Ads",
        desc: "Product feed optimization and ROAS-focused paid shopping campaigns.",
      },
      {
        title: "Marketplace Optimization",
        desc: "Better titles, bullets, A+ visuals, and PPC for Amazon & Flipkart stores.",
      },
      {
        title: "Checkout & CRO Improvements",
        desc: "Reduce cart abandonment with faster pages, trust badges, and cleaner UX.",
      },
    ],
    process: [
      "Store funnel, product feed, and analytics audit.",
      "Fix product SEO, page speed, and checkout friction.",
      "Scale profitable Google Shopping & Meta retargeting campaigns.",
      "Optimize AOV, repeat orders, and net ROAS.",
    ],
    faqs: [
      {
        question: "Can you manage both our Shopify website and paid ads?",
        answer:
          "Yes, we provide end-to-end ecommerce management including store optimization, SEO, Google Shopping Ads, and Meta retargeting.",
      },
    ],
  },
  {
    slug: "ui-ux-graphic-design-noida",
    shortTitle: "UI/UX & Graphic Design",
    title: "UI/UX & Graphic Design Agency in Noida | Brand Creatives",
    metaTitle: "UI/UX & Graphic Design Company in Noida | Ad Creatives & Branding",
    metaDescription:
      "High-converting UI/UX design, UX audits, social media creatives, pitch decks & ad banners by Brandmingo in Noida Sector 62.",
    h1: "UI/UX & Graphic Design in Noida",
    h1Highlight: "Designs That Convert Visitors",
    badge: "DESIGN & CREATIVES",
    heroDesc:
      "Good design builds instant trust and improves ad CTR and conversion rates. Our Noida design team creates clean web interfaces, high-performing ad creatives, and cohesive brand visuals.",
    keywords: [
      "ui ux design company noida",
      "graphic design agency noida",
      "ad creative agency noida",
    ],
    iconName: "PenTool",
    features: [
      {
        title: "Website & App UI/UX",
        desc: "Clean Figma wireframes and modern interfaces built around user journeys.",
      },
      {
        title: "UX Conversion Audits",
        desc: "Identify friction points hurting your lead form submissions and sales.",
      },
      {
        title: "Performance Ad Creatives",
        desc: "Thumb-stopping creatives for Meta Ads, Google Display, and LinkedIn.",
      },
      {
        title: "Brand Identity Assets",
        desc: "Logos, social templates, brochures, and pitch decks for growing brands.",
      },
    ],
    process: [
      "Audit current brand assets, user journeys, and competitor visuals.",
      "Create concepts aligned with your audience and conversion goals.",
      "Iterate quickly with clear feedback and deliver production-ready files.",
    ],
    faqs: [
      {
        question: "Do you offer standalone UX audits for existing websites?",
        answer:
          "Yes, we review your live website or landing pages and provide actionable improvements to lift conversions and mobile usability.",
      },
    ],
  },
];

export {
  LOCATIONS,
  NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  PAN_INDIA_LOCATIONS,
  LOCATION_PAGES,
  getLocationsByRegion,
  getLocationBySlug,
  getLeadGenBySlug,
} from "./locations";

export function getServiceBySlug(slug) {
  return SERVICE_PAGES.find((srv) => srv.slug === slug);
}
