import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { INSIGHTS_ARTICLES } from '../data/insights';
import { SITE_CONFIG } from '../data/siteConfig';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);

  useDocumentMeta({
    title: article ? `${article.title} | EliphEdge Insights` : 'Article Not Found | EliphEdge',
    description: article?.excerpt || 'Read practical digital and business insights from EliphEdge.',
  });

  if (!article) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-[900px] px-4 py-24 text-center space-y-5">
          <h1 className="font-display text-3xl font-bold text-[#0E1E19]">Article not found</h1>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const related = INSIGHTS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <PageTransition>
      <article className="bg-white pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Insights</span>
          </Link>

          <Reveal className="space-y-4 pb-8 border-b border-[#063D2C]/10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6D66]">
              <span className="font-semibold text-[#063D2C]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {SITE_CONFIG.founderName}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1E19] leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#465952] leading-relaxed">{article.excerpt}</p>
          </Reveal>

          <div className="py-10 space-y-8">
            {article.sections.map((section) => (
              <Reveal key={section.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#0E1E19]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-[1.75] text-[#394C45]">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}

            <Reveal className="rounded-2xl bg-[#F6F8F7] border border-[#063D2C]/10 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#063D2C]">Key Takeaways</h2>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#31443D]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#063D2C] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Related Articles */}
          <div className="pt-10 border-t border-[#063D2C]/10 space-y-6">
            <h2 className="font-display text-xl font-bold text-[#0E1E19]">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/insights/${rel.slug}`}
                  className="group rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-5 space-y-2 hover:bg-white hover:border-[#063D2C]/25 transition-all"
                >
                  <p className="text-xs font-semibold text-[#063D2C]">{rel.category}</p>
                  <h3 className="font-display text-sm font-bold text-[#0E1E19] group-hover:text-[#063D2C] leading-snug">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6D66] pt-1">
                    <span>Read</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <ContactCtaBanner />
    </PageTransition>
  );
}
