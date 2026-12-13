import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Maximize2,
  MessageCircle,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useDocumentMeta({
    title: project ? `${project.title} | EliphEdge Portfolio` : 'Project Not Found | EliphEdge',
    description: project?.summary || 'Detailed project showcase from EliphEdge portfolio.',
  });

  if (!project) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-[900px] px-4 py-24 text-center space-y-5">
          <h1 className="font-display text-3xl font-bold text-[#0E1E19]">Project not found</h1>
          <p className="text-[#4B5E57]">
            We could not locate that project entry. Return to the portfolio gallery to explore all
            works.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category === project.category
  ).slice(0, 3);

  const fallbackRelated =
    relatedProjects.length > 0
      ? relatedProjects
      : PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <PageTransition>
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-10 pb-14 lg:pt-14 lg:pb-18 border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Project Meta & Summary */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#5A6D66]">
                <span className="font-semibold text-[#063D2C]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
                <span aria-hidden="true">·</span>
                <span>{project.yearNote}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1E19]">
                {project.title}
              </h1>

              <p className="text-base leading-relaxed text-[#465952]">{project.overview}</p>

              <div className="space-y-2.5 pt-2 border-t border-[#063D2C]/10">
                <p className="text-xs font-semibold tracking-wider text-[#063D2C]">
                  Tools &amp; Disciplines
                </p>
                <p className="text-sm text-[#4B5E57]">
                  {project.toolsAndDisciplines.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello EliphEdge, I viewed "${project.title}" in your portfolio and would like to discuss a similar project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A769]" aria-hidden="true" />
                  <span>Request Similar Project</span>
                </a>
                <Link
                  to="/get-started"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-5 py-3 text-sm font-semibold text-[#063D2C] hover:bg-[#F6F8F7] transition-colors"
                >
                  <span>Start Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Primary Project Image */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="relative group rounded-2xl overflow-hidden border border-[#063D2C]/10 bg-[#F2F5F3] shadow-[0_20px_50px_-20px_rgba(4,41,30,0.2)]">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                  className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C]"
                  aria-label="Open full-size view of project artwork"
                >
                  <SafeImage
                    src={project.mainImage}
                    alt={project.title}
                    loading="eager"
                    className="w-full max-h-[620px] object-contain mx-auto bg-[#F4F6F5]"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#04291E]/85 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Full Size</span>
                  </span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Objectives, Outcomes & Multi-Image Gallery */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-7 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#0E1E19]">
                  Project Objectives
                </h2>
                <ul className="space-y-3">
                  {project.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-[#394C45]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#063D2C] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl bg-[#04291E] text-white p-7 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#C6A769]">
                  Project Outcomes &amp; Delivery
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#D0DFD9]">
                  {project.outcomes}
                </p>
                <div className="pt-3 border-t border-white/15 text-xs text-[#9DB5AD]">
                  Client: {project.client} · Category: {project.category}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Project Gallery (shows all images in series) */}
          {project.gallery.length > 1 && (
            <div className="space-y-6">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-[#0E1E19]">
                  Complete Project Deliverables ({project.gallery.length})
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.gallery.map((item, idx) => (
                  <Reveal key={item.src} delay={idx * 0.05}>
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxIndex(idx);
                        setLightboxOpen(true);
                      }}
                      className="group w-full text-left rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] overflow-hidden hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F5F3]">
                        <SafeImage
                          src={item.src}
                          alt={`${project.title} — ${item.caption}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-[#394C45]">{item.caption}</p>
                        <Maximize2
                          className="w-4 h-4 text-[#063D2C] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* Related Projects */}
          <div className="pt-12 border-t border-[#063D2C]/10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl font-bold text-[#0E1E19]">Related Projects</h2>
              <Link
                to="/portfolio"
                className="text-sm font-semibold text-[#063D2C] hover:text-[#8C6E33]"
              >
                All works →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/portfolio/${rel.slug}`}
                  className="group rounded-2xl border border-[#063D2C]/10 bg-white overflow-hidden hover:shadow-md transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F2F5F3]">
                    <SafeImage
                      src={rel.mainImage}
                      alt={rel.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#5A6D66]">
                      {rel.category} · {rel.client}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0E1E19] group-hover:text-[#063D2C]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        isOpen={lightboxOpen}
        images={project.gallery}
        currentIndex={lightboxIndex}
        title={project.title}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />

      <ContactCtaBanner
        whatsappMessage={`Hello EliphEdge, I viewed "${project.title}" and would like to discuss a project.`}
      />
    </PageTransition>
  );
}
