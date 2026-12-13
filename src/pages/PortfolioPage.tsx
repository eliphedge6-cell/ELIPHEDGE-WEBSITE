import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize2, Search, X } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function PortfolioPage() {
  useDocumentMeta({
    title: 'Portfolio | EliphEdge — Brand Design, Campaigns & Visual Work',
    description:
      'Browse EliphEdge’s complete portfolio of brand identities, fashion campaigns, 3D billboards, fintech visual systems, and event communications.',
  });

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxProject, setLightboxProject] = useState<PortfolioProject | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const totalAssetsCount = useMemo(
    () => PORTFOLIO_PROJECTS.reduce((acc, p) => acc + p.gallery.length, 0),
    []
  );

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-12 lg:pt-16 lg:pb-14 border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
                <span>Selected Archive</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
                Portfolio &amp; Visual Works
              </h1>
              <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
                Explore {PORTFOLIO_PROJECTS.length} curated projects ({totalAssetsCount} original
                visual deliverables) crafted across fashion retail, fintech, corporate branding,
                outdoor billboards, and ministry campaigns.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80 relative">
              <Search
                className="w-4 h-4 text-[#5A6D66] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or clients..."
                aria-label="Search portfolio projects"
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

          {/* Category Filter Bar (Functional Segmented Buttons) */}
          <div
            className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] ${
                    active
                      ? 'bg-[#063D2C] text-white shadow-sm'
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

      {/* Gallery Grid */}
      <section className="py-12 lg:py-16 bg-white min-h-[420px]">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-12 text-center space-y-4">
              <p className="font-display text-lg font-bold text-[#0E1E19]">
                No matching projects found
              </p>
              <p className="text-sm text-[#4B5E57]">
                Try switching categories or clearing your search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#04291E]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout={!shouldReduceMotion}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.slug}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col h-full rounded-2xl border border-[#063D2C]/10 bg-white overflow-hidden transition-shadow duration-200 hover:shadow-[0_18px_40px_-18px_rgba(4,41,30,0.22)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F5F3]">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="block h-full w-full"
                        aria-label={`View details for ${project.title}`}
                      >
                        <SafeImage
                          src={project.mainImage}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Lightbox Quick Preview Button */}
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxProject(project);
                          setLightboxIndex(0);
                        }}
                        aria-label={`Preview full image for ${project.title}`}
                        className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#04291E]/80 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-[#04291E] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
                      >
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-col flex-1 justify-between p-6 space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#5A6D66]">
                          <span className="font-medium text-[#063D2C]">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.client}</span>
                          {project.gallery.length > 1 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums font-mono">
                                {project.gallery.length} images
                              </span>
                            </>
                          )}
                        </div>

                        <Link to={`/portfolio/${project.slug}`}>
                          <h2 className="font-display text-lg font-bold text-[#0E1E19] group-hover:text-[#063D2C] transition-colors">
                            {project.title}
                          </h2>
                        </Link>
                        <p className="text-sm text-[#4B5E57] leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-[#063D2C]/8">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33]"
                        >
                          <span>Project Case View</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setLightboxProject(project);
                            setLightboxIndex(0);
                          }}
                          className="text-xs font-medium text-[#5A6D66] hover:text-[#063D2C]"
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <LightboxModal
        isOpen={Boolean(lightboxProject)}
        images={lightboxProject?.gallery || []}
        currentIndex={lightboxIndex}
        title={lightboxProject?.title || ''}
        onClose={() => setLightboxProject(null)}
        onNavigate={setLightboxIndex}
      />

      <ContactCtaBanner
        kicker="Commission Similar Work"
        headline="Need cohesive visual branding, campaigns, or a custom website?"
      />
    </PageTransition>
  );
}
