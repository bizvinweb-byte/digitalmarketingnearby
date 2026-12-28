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
  Clock,
  MapPin,
} from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/seoContent";
import { LOCATION_PAGES, SERVICE_PAGES, SITE_URL, OG_IMAGE_URL } from "@/data/seoData";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      siteName: "Digital Marketing Nearby",
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        mainEntityOfPage: url,
        author: {
          "@type": "Organization",
          name: "Brandmingo Media Private Limited",
          url: "https://brandmingo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Brandmingo Media Private Limited",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/brandmingologo.png`,
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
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

        <section className="pt-6 pb-12 sm:pt-10 bg-gradient-to-b from-[#fff6ee] to-white">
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
                href="/blog"
                className="hover:text-[#fc7511] transition-colors"
              >
                Blog
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="font-semibold text-slate-800 truncate max-w-xs sm:max-w-md">
                {post.category}
              </span>
            </nav>

            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#fff4eb] border border-[#fc7511]/25 text-[#fc7511] text-[11px] font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="size-3.5" />
                  {post.readTime}
                </span>
                <span className="text-xs text-slate-400">
                  Published: {post.publishedAt}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.18] mb-4">
                {post.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-16">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <article className="lg:col-span-7 space-y-8">
                {post.sections.map((sec, idx) => (
                  <div key={idx}>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs?.map((p, i) => (
                      <p
                        key={i}
                        className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-3"
                      >
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="space-y-2.5 mt-3">
                        {sec.bullets.map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-[#fffaf5] border border-orange-100 text-xs sm:text-sm text-slate-800"
                          >
                            <CheckCircle2 className="size-4 text-[#fc7511] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {/* FAQs */}
                {post.faqs?.length > 0 && (
                  <div className="pt-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                      Frequently Asked Questions
                    </h2>
                    <SeoFaqList faqs={post.faqs} />
                  </div>
                )}

                {/* Internal Links */}
                <div className="p-6 rounded-3xl bg-[#fffaf5] border border-orange-100">
                  <h3 className="text-base font-bold text-slate-900 mb-3">
                    Explore Related Noida Services &amp; Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_PAGES.slice(0, 4).map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-xs font-semibold text-slate-800 hover:text-[#fc7511] hover:border-[#fc7511]"
                      >
                        {s.shortTitle} in Noida
                      </Link>
                    ))}
                    {LOCATION_PAGES.slice(0, 4).map((l) => (
                      <Link
                        key={l.slug}
                        href={`/locations/${l.slug}`}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-[#fc7511] hover:border-[#fc7511]"
                      >
                        <MapPin className="size-3" />
                        {l.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <ConsultationForm
                  source={`Blog: ${post.slug}`}
                  subtitle="Want our Noida SEO experts to audit your website and build a custom growth plan?"
                  buttonText="Get My Free SEO Audit"
                />
                <div className="p-5 rounded-3xl bg-white border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-3">
                    More Guides
                  </h3>
                  <div className="space-y-2.5">
                    {relatedPosts.map((rp) => (
                      <Link
                        key={rp.slug}
                        href={`/blog/${rp.slug}`}
                        className="group flex items-start justify-between gap-2 text-xs font-semibold text-slate-700 hover:text-[#fc7511]"
                      >
                        <span className="leading-snug">{rp.title}</span>
                        <ArrowRight className="size-3.5 shrink-0 mt-0.5 text-[#fc7511]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        <Footer />
        <FloatingContact />
      </main>
    </ModalProvider>
  );
}
