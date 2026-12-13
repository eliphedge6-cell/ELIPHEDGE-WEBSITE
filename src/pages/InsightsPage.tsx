import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  INSIGHT_CATEGORIES,
  INSIGHTS_ARTICLES,
  type InsightCategory,
} from '../data/insights';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function InsightsPage() {
  useDocumentMeta({
    title: 'Insights & Knowledge Hub | EliphEdge',
    description:
      'Articles and practical guides on website development, graphic design, accounting clarity, education, AI, automation, and digital business growth.',
  });

  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredArticle = INSIGHTS_ARTICLES.find((a) => a.featured) || INSIGHTS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-12 lg:pt-16 lg:pb-14 border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
                <span>Insights &amp; Knowledge</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
                Perspectives on Digital Craft, Finance &amp; Growth.
              </h1>
              <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
                Practical essays and field notes covering web development, design systems,
                accounting clarity, education, AI, and business innovation.
              </p>
            </div>

            <div className="w-full lg:w-80 relative">
              <Search
                className="w-4 h-4 text-[#5A6D66] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                aria-label="Search insights articles"
                className="w-full rounded-xl border border-[#063D2C]/15 bg-white pl-10 pr-9 py-2.5 text-sm text-[#0E1E19] placeholder:text-[#7D8F88] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A6D66] hover:text-[#063D2C]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </Reveal>

          {/* Category Filter Tabs */}
          <div
            className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter insights by topic"
          >
            {INSIGHT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] ${
                    active
                      ? 'bg-[#063D2C] text-white'
                      : 'bg-[#F2F5F3] text-[#465952] hover:bg-[#E4EBE7] hover:text-[#063D2C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Article Spotlight */}
      {selectedCategory === 'All' && !searchQuery && featuredArticle && (
        <section className="py-10 bg-white">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <Reveal>
              <Link
                to={`/insights/${featuredArticle.slug}`}
                className="group block rounded-3xl bg-[#04291E] text-white p-8 sm:p-10 lg:p-12 transition-shadow hover:shadow-[0_24px_50px_-20px_rgba(4,41,30,0.45)]"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#C6A769]">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Featured Insight</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug group-hover:text-[#F3ECDD] transition-colors">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#C2D3CD] leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#04291E] group-hover:bg-[#F3ECDD] transition-colors">
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-12 text-center space-y-4">
              <p className="font-display text-lg font-bold text-[#0E1E19]">
                No articles in this filter yet
              </p>
              <p className="text-sm text-[#4B5E57]">
                New articles can be added directly in{' '}
                <code className="font-mono text-xs bg-[#EEF3F0] px-1.5 py-0.5 rounded">
                  src/data/insights.ts
                </code>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.05}>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group flex flex-col justify-between h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(4,41,30,0.2)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#5A6D66]">
                        <span className="font-semibold text-[#063D2C]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0E1E19] group-hover:text-[#063D2C] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#4B5E57] leading-relaxed">{article.excerpt}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#063D2C]/8 flex items-center gap-1.5 text-xs font-semibold text-[#063D2C]">
                      <span>Read full article</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCtaBanner />
    </PageTransition>
  );
}
