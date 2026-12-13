import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MessageCircle,
  Quote,
  Search,
  Sparkles,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { ABOUT_DATA } from '../data/about';
import {
  AnimatedCounter,
  MagneticWrap,
  PageTransition,
  Reveal,
  ServiceIcon,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { BrandMark } from '../components/BrandMark';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'EliphEdge | Digital Solutions, Web Development & Brand Design',
    description:
      'EliphEdge, founded by Adeyinka Elijah, combines website development, graphic design, accounting solutions, and professional training to help businesses grow.',
  });

  // Floating Hero Quick-Finder Bar state
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(SERVICES_DATA[0].slug);
  const [quickQuery, setQuickQuery] = useState('');

  const handleQuickFinderSubmit = (e: FormEvent) => {
    e.preventDefault();
    const serviceObj = SERVICES_DATA.find((s) => s.slug === selectedServiceSlug);
    if (quickQuery.trim()) {
      navigate(
        `/get-started?service=${encodeURIComponent(
          serviceObj?.title || ''
        )}&note=${encodeURIComponent(quickQuery.trim())}`
      );
    } else {
      navigate(`/services/${selectedServiceSlug}`);
    }
  };

  // Portfolio 3-card showcase pagination inside the soft sage section
  const showcaseProjects = useMemo(() => PORTFOLIO_PROJECTS.slice(0, 9), []);
  const pageCount = Math.ceil(showcaseProjects.length / 3);
  const [portfolioPage, setPortfolioPage] = useState(0);
  const visibleProjects = showcaseProjects.slice(portfolioPage * 3, portfolioPage * 3 + 3);

  return (
    <PageTransition>
      {/* 1. ATMOSPHERIC EMERALD HERO BANNER + OVERLAPPING FLOATING SEARCH/ACTION BAR */}
      <section className="relative bg-white pb-12 sm:pb-16">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#04291E] via-[#13452E] to-[#3B6D3D] min-h-[480px] lg:min-h-[540px] flex items-center">
          {/* Warm Sunlit Glow & Botanical Horizon Curves (matching reference atmosphere) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#C6A769]/25 blur-3xl"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 opacity-35"
          >
            <path
              d="M0,256 C240,180 480,290 780,210 C1060,135 1260,185 1440,140 L1440,320 L0,320 Z"
              fill="#021C14"
            />
            <path
              d="M0,285 C320,230 620,300 960,240 C1190,200 1330,225 1440,200 L1440,320 L0,320 Z"
              fill="#04291E"
            />
          </svg>

          {/* Left-to-Right Measured Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#021C14]/88 via-[#04291E]/65 to-[#04291E]/20"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-14 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              {/* Hero Left Copy */}
              <div className="lg:col-span-7 space-y-5 text-white">
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide text-[#E7DFC8]"
                >
                  <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
                  <span>Digital Solutions · Design · Accounting · Education</span>
                </motion.div>

                <motion.h1
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.6rem] font-extrabold leading-[1.08] tracking-tight text-white"
                >
                  Transforming Ideas Into{' '}
                  <span className="text-[#E5C98B]">Digital Excellence.</span>
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="text-base sm:text-lg leading-relaxed text-[#DDE9E3] max-w-xl"
                >
                  At EliphEdge, we combine technology, creativity, business intelligence, and
                  education to help individuals and businesses build, grow, and achieve more.
                </motion.p>

                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
                  className="flex flex-wrap items-center gap-3.5 pt-2"
                >
                  <MagneticWrap>
                    <Link
                      to="/portfolio"
                      className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[#04291E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769] whitespace-nowrap"
                    >
                      <span>Explore My Work</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </MagneticWrap>

                  <Link
                    to="/get-started"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6A769] px-6 py-3 text-sm font-semibold text-[#04291E] transition-colors hover:bg-[#D7BA7F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                  >
                    <span>Let&apos;s Work Together</span>
                  </Link>
                </motion.div>
              </div>

              {/* Hero Right: Official Founder Photograph (Elijah Adeyinka) */}
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <div className="relative w-full max-w-[360px] rounded-3xl bg-white/95 backdrop-blur-md p-2.5 shadow-[0_24px_60px_-14px_rgba(2,28,20,0.65)] border border-white/40">
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-white via-[#FAFBFB] to-[#EDF3EE] pt-4 px-4">
                    <SafeImage
                      src={SITE_CONFIG.founderPhoto}
                      alt="Adeyinka Elijah — Founder of EliphEdge"
                      loading="eager"
                      className="w-full max-h-[330px] object-contain object-bottom mx-auto"
                    />
                  </div>
                  <div className="px-3 pt-3 pb-1.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[#0E1E19]">
                        {SITE_CONFIG.founderName}
                      </p>
                      <p className="text-xs text-[#4B5E57]">Founder · EliphEdge</p>
                    </div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F0] px-3 py-1.5 text-xs font-semibold text-[#063D2C] hover:bg-[#DDE9E2] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* SIGNATURE OVERLAPPING ROUNDED FLOATING QUICK-FINDER BAR */}
        <div className="relative z-20 mx-auto max-w-[940px] px-4 sm:px-6 -mt-10 sm:-mt-11">
          <div className="rounded-2xl sm:rounded-full bg-[#B5CA9E]/75 backdrop-blur-md p-2.5 sm:p-3 shadow-[0_20px_48px_-14px_rgba(4,41,30,0.3)] border border-white/50">
            <form
              onSubmit={handleQuickFinderSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-0 rounded-xl sm:rounded-full bg-white px-4 py-2 sm:py-1.5"
            >
              {/* Segment 1: Service Category */}
              <div className="flex-1 sm:pr-4 sm:border-r sm:border-[#063D2C]/12">
                <label htmlFor="hero-service-select" className="sr-only">
                  Choose a service
                </label>
                <select
                  id="hero-service-select"
                  value={selectedServiceSlug}
                  onChange={(e) => setSelectedServiceSlug(e.target.value)}
                  className="w-full bg-transparent py-2 text-xs sm:text-sm font-medium text-[#0E1E19] focus:outline-none cursor-pointer"
                >
                  {SERVICES_DATA.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Segment 2: Project Goal / Keyword */}
              <div className="flex-[1.2] flex items-center gap-2 sm:px-4">
                <Search className="w-4 h-4 text-[#5A6D66] shrink-0" aria-hidden="true" />
                <label htmlFor="hero-goal-input" className="sr-only">
                  Describe what you want to build
                </label>
                <input
                  id="hero-goal-input"
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Describe your project or goal..."
                  className="w-full bg-transparent py-2 text-xs sm:text-sm text-[#0E1E19] placeholder:text-[#7A8C85] focus:outline-none"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full bg-[#3C6E3D] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#2E5730] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] whitespace-nowrap shrink-0"
              >
                <span>{quickQuery.trim() ? 'Start Inquiry' : 'Explore Service'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. WELCOME / FOUNDER SPLIT SECTION — Framed Photo with Circular Seal Badge */}
      <section className="py-14 lg:py-20 bg-[#FAFBF7]">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Tilted Framed Photo + Top-Left Circular Seal + Bottom-Right Accent */}
            <Reveal className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[390px] pt-6 pl-4 pr-3 pb-4">
                {/* Top-Left Overlapping Circular Seal Badge (matching reference format) */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 z-20 flex flex-col items-center justify-center w-20 h-20 rounded-full bg-[#3C6E3D] text-white border-4 border-white shadow-[0_12px_28px_-8px_rgba(4,41,30,0.45)]"
                >
                  <BrandMark className="w-6 h-6 mb-0.5" variant="light" />
                  <span className="font-display text-[10px] font-bold tracking-wide">
                    EliphEdge
                  </span>
                </div>

                {/* Framed White-Bordered Portrait Card */}
                <div className="relative rounded-2xl bg-white p-3 shadow-[0_22px_50px_-18px_rgba(4,41,30,0.22)] border border-[#063D2C]/10 -rotate-1 hover:rotate-0 transition-transform duration-300">
                  <div className="overflow-hidden rounded-xl bg-gradient-to-b from-[#FAFBFB] to-[#E9F1E4] pt-4 px-4">
                    <SafeImage
                      src={SITE_CONFIG.founderPhoto}
                      alt="Adeyinka Elijah — Founder of EliphEdge"
                      className="w-full max-h-[340px] object-contain object-bottom mx-auto"
                    />
                  </div>
                </div>

                {/* Bottom-Right Overlapping Circular Accent Emblem */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 z-20 flex items-center justify-center w-14 h-14 rounded-full bg-[#C6A769] text-[#04291E] border-4 border-white shadow-md"
                >
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </Reveal>

            {/* Right Column: Narrative & Two Clean Actions */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#3C6E3D]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Welcome to EliphEdge</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19] leading-tight">
                Meet {SITE_CONFIG.founderName} — Your Digital &amp; Business Growth Partner.
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#465952]">
                EliphEdge combines software and website engineering, graphics design and visual
                branding, structured accounting solutions, and practical education into one cohesive
                practice. Whether launching a brand, modernizing digital workflows, or training a
                team, every engagement is built for clarity and lasting quality.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3C6E3D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E5730] whitespace-nowrap"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>About EliphEdge</span>
                </Link>

                <Link
                  to="/services"
                  className="text-sm font-semibold text-[#063D2C] hover:text-[#3C6E3D] transition-colors whitespace-nowrap"
                >
                  Explore All Services →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SOFT SAGE-GREEN 3-CARD PORTFOLIO CAROUSEL SECTION (Matching Reference Bottom Band) */}
      <section className="py-16 lg:py-20 bg-[#E7F0DF] border-y border-[#3C6E3D]/10">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0E1E19]">
              Featured Portfolio Works
            </h2>
            <p className="text-sm sm:text-base text-[#465952]">
              Real brand campaigns, 3D outdoor concepts, and digital design packages crafted for
              clients across industries.
            </p>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={portfolioPage}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl bg-white p-3.5 shadow-[0_12px_30px_-14px_rgba(4,41,30,0.16)] border border-[#3C6E3D]/10 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="space-y-3.5">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2F5F3]"
                    >
                      <SafeImage
                        src={project.mainImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </Link>

                    <div className="px-1.5 space-y-1.5">
                      <p className="text-xs font-medium text-[#3C6E3D]">
                        {project.category} · {project.client}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#0E1E19] line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4B5E57] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 px-1.5 pb-1">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center justify-center w-full rounded-full bg-[#3C6E3D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#2E5730]"
                    >
                      View Project
                    </Link>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Interactive Pagination Dots (matching reference carousel dots) */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Portfolio showcase pages">
              {Array.from({ length: pageCount }).map((_, idx) => {
                const active = portfolioPage === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show portfolio page ${idx + 1}`}
                    onClick={() => setPortfolioPage(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] ${
                      active ? 'w-7 bg-[#3C6E3D]' : 'w-2.5 bg-[#3C6E3D]/30 hover:bg-[#3C6E3D]/55'
                    }`}
                  />
                );
              })}
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D2C] hover:text-[#3C6E3D] transition-colors"
            >
              <span>Browse all {PORTFOLIO_PROJECTS.length} portfolio projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CONFIGURABLE STATISTICS STRIP */}
      <section className="py-12 bg-white border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 rounded-2xl bg-[#F6F8F7] border border-[#063D2C]/10 p-6 sm:p-8">
              {SITE_CONFIG.stats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#063D2C] tabular-nums">
                    <AnimatedCounter
                      target={stat.value}
                      fallbackText={stat.displayFallback}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-sm font-semibold text-[#0E1E19]">{stat.label}</p>
                  <p className="text-xs text-[#5A6D66] leading-snug">{stat.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. CORE SERVICES GRID */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#3C6E3D]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19]">
                Strategic solutions for every stage
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#3C6E3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2E5730] transition-colors whitespace-nowrap"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBF7] p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#3C6E3D]/30 hover:shadow-[0_16px_36px_-18px_rgba(4,41,30,0.2)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${service.accentBg} ${service.accentText}`}
                      >
                        <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#6B7E77] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0E1E19] group-hover:text-[#3C6E3D] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5E57]">{service.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-end text-xs font-semibold text-[#3C6E3D]">
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE ELIPHEDGE */}
      <section className="py-14 lg:py-18 bg-[#FAFBF7] border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-2.5 mb-8">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#3C6E3D]">
              <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
              <span>Why Choose EliphEdge</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1E19]">
              Built on expertise, creativity, and accountability.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_DATA.whyChoose.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.04}>
                <div className="h-full rounded-2xl bg-white border border-[#063D2C]/10 p-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#8C6E33] tabular-nums">
                      {item.number}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#3C6E3D]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0E1E19]">{item.title}</h3>
                  <p className="text-sm text-[#4B5E57] leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal className="space-y-3 max-w-xl mb-10">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#3C6E3D]">
              <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
              <span>Client Testimonials</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1E19]">
              What clients say about working with EliphEdge
            </h2>
          </Reveal>

          {SITE_CONFIG.testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SITE_CONFIG.testimonials.map((t, idx) => (
                <Reveal key={t.id} delay={idx * 0.05}>
                  <article className="flex flex-col justify-between h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBF7] p-7 space-y-5 transition-all duration-200 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(4,41,30,0.16)]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="w-5 h-5 text-[#C6A769]" aria-hidden="true" />
                        <span className="text-xs font-medium text-[#3C6E3D]">
                          {t.serviceUsed}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#2C3E38]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#063D2C]/10">
                      <p className="font-display text-sm font-bold text-[#0E1E19]">
                        {t.clientName}
                      </p>
                      <p className="text-xs text-[#5A6D66] mt-0.5">
                        {t.role} · {t.organization}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#063D2C]/12 bg-[#FAFBF7] p-8 flex items-center gap-4">
              <Award className="w-5 h-5 text-[#8C6E33]" aria-hidden="true" />
              <p className="text-sm text-[#4B5E57]">
                Client testimonials can be configured inside{' '}
                <code className="font-mono text-xs">src/data/siteConfig.ts</code>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 8. FINAL CONTACT CTA BANNER */}
      <ContactCtaBanner />
    </PageTransition>
  );
}
