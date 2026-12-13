import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  MessageCircle,
  Play,
  Quote,
  TrendingUp,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import {
  AnimatedCounter,
  MagneticWrap,
  PageTransition,
  Reveal,
  ServiceIcon,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentMeta({
    title: 'EliphEdge | Digital Solutions, Web Development & Brand Design',
    description:
      'EliphEdge, founded by Adeyinka Elijah, combines website development, graphic design, accounting solutions, and professional training to help businesses grow.',
  });

  // Real client showcase strip using uploaded portfolio clients
  const clientShowcaseStrip = PORTFOLIO_PROJECTS.slice(0, 6);
  // Featured 4 services for staggered 4-card section matching reference
  const featuredServices = SERVICES_DATA.slice(0, 4);
  // Featured real portfolio projects using uploaded artwork
  const featuredPortfolio = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 6);
  // Mosaic images for the bottom indigo bridge section (all real uploaded assets)
  const mosaicAssets = [
    SITE_CONFIG.founderPhoto,
    ...PORTFOLIO_PROJECTS.slice(0, 17).map((p) => p.mainImage),
  ];

  const bridgeStats = SITE_CONFIG.stats.slice(0, 3);

  return (
    <PageTransition>
      {/* 1. WARM IVORY-AMBER HERO SECTION WITH TRANSPARENT CUTOUT PORTRAIT & FLOATING WIDGETS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF9F1] via-[#FFFDF9] to-[#FDEBD3]/70 pt-10 pb-24 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32">
        {/* Soft Sweeping Warm Background Waves on Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 600"
          className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-45"
          preserveAspectRatio="none"
        >
          <path
            d="M420,0 C320,160 540,290 410,450 C340,540 460,600 800,600 L800,0 Z"
            fill="#FDE8C8"
          />
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
            {/* Hero Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#F97316] to-[#F59E0B] px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-white"
              >
                <span>Premium Digital Services</span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display text-[2.35rem] sm:text-[3.1rem] lg:text-[3.45rem] font-extrabold leading-[1.1] tracking-tight text-[#1E2235]"
              >
                Transforming Ideas Into Digital Excellence.
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="text-sm sm:text-base leading-relaxed text-[#5E6577] max-w-lg"
              >
                At EliphEdge, we combine technology, creativity, business intelligence, and
                education to help individuals and businesses build, grow, and achieve more.
              </motion.p>

              {/* CTA Row: Gradient Orange Button + Outlined Play/Action Circle */}
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <MagneticWrap>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#F97316] to-[#F59E0B] px-7 py-3.5 text-xs font-bold tracking-wider uppercase text-white shadow-[0_12px_28px_-8px_rgba(249,115,22,0.5)] transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2235] whitespace-nowrap"
                  >
                    <span>Explore My Work</span>
                  </Link>
                </MagneticWrap>

                <Link
                  to="/get-started"
                  aria-label="Let's work together — start a project inquiry"
                  className="group inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1E2235] hover:text-[#F97316] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#F59E0B]/40 bg-white shadow-sm text-[#F97316] transition-transform group-hover:scale-105">
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Let&apos;s Work Together</span>
                </Link>
              </motion.div>
            </div>

            {/* Hero Right Column: Transparent Cutout of Adeyinka Elijah Over Amber Circle + Floating Cards */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 relative flex justify-center items-end pt-6"
            >
              <div className="relative w-full max-w-[460px] flex justify-center items-end">
                {/* Large Golden-Amber Circle Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] rounded-full bg-gradient-to-tr from-[#F97316] via-[#F59E0B] to-[#FCD34D] shadow-[0_24px_60px_-20px_rgba(245,158,11,0.45)]"
                />

                {/* Official Transparent Cutout Photograph — Elijah Adeyinka */}
                <SafeImage
                  src={SITE_CONFIG.founderPhoto}
                  alt="Adeyinka Elijah — Founder of EliphEdge"
                  loading="eager"
                  className="relative z-10 w-[300px] sm:w-[365px] h-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(30,34,53,0.22)]"
                />

                {/* Floating Micro Card 1 (Mid-Left) */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_16px_38px_-12px_rgba(30,34,53,0.18)] border border-slate-100"
                >
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FFF3E0] text-[#F97316]">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6B7280]">Portfolio Works</p>
                    <p className="font-display text-sm font-bold text-[#1E2235] tabular-nums">
                      27+ Delivered
                    </p>
                  </div>
                </motion.div>

                {/* Floating Micro Card 2 (Top-Right) */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="hidden sm:flex absolute right-2 top-6 z-20 items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-[0_16px_38px_-12px_rgba(30,34,53,0.18)] border border-slate-100"
                >
                  <div className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#E0F2FE] text-[#0284C7]">
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6B7280]">Disciplines</p>
                    <p className="font-display text-xs font-bold text-[#1E2235] tabular-nums">
                      6 Services
                    </p>
                  </div>
                </motion.div>

                {/* Floating Micro Card 3 (Bottom-Right Mini Visual Bar Card) */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="hidden sm:block absolute -right-2 bottom-4 z-20 rounded-xl bg-white p-3.5 shadow-[0_18px_40px_-12px_rgba(30,34,53,0.2)] border border-slate-100 w-36"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-[#1E2235]">Growth Index</span>
                    <BarChart3 className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  </div>
                  <div className="flex items-end gap-1.5 h-10" aria-hidden="true">
                    <span className="w-2.5 h-4 rounded-t bg-slate-200" />
                    <span className="w-2.5 h-6 rounded-t bg-[#FBBF24]" />
                    <span className="w-2.5 h-5 rounded-t bg-slate-200" />
                    <span className="w-2.5 h-8 rounded-t bg-[#F97316]" />
                    <span className="w-2.5 h-7 rounded-t bg-[#6366F1]" />
                    <span className="w-2.5 h-10 rounded-t bg-[#F97316]" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING WHITE CLIENT BRANDS STRIP OVERLAPPING HERO BOTTOM */}
      <section className="relative z-20 -mt-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1060px] rounded-2xl bg-white px-6 py-7 sm:px-10 sm:py-8 shadow-[0_22px_54px_-18px_rgba(30,34,53,0.14)] border border-slate-100 text-center space-y-5">
          <p className="font-display text-sm sm:text-base font-bold text-[#1E2235]">
            Brands &amp; Organizations Featured in Our Portfolio
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
            {clientShowcaseStrip.map((project) => (
              <Link
                key={project.slug}
                to={`/portfolio/${project.slug}`}
                className="text-xs sm:text-sm font-display font-bold tracking-tight text-[#4B5563] hover:text-[#F97316] transition-colors truncate px-2 py-1"
              >
                {project.client}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "WHO WE ARE" SPLIT SECTION — CURVED AMBER CRESCENT IMAGE + CIRCULAR STAT BADGE */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
            {/* Left Visual: Organic Curved Frame with Amber Crescent + Top-Left Circular Stat */}
            <Reveal className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px] py-4 px-2">
                {/* Sweeping Amber-Gold Crescent Behind Image */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-[58%_42%_55%_45%/46%_58%_42%_54%] bg-gradient-to-tr from-[#F97316] via-[#F59E0B] to-[#FDE68A] -rotate-6"
                />

                {/* Organic Rounded Image Container displaying real EliphEdge portfolio showcase */}
                <div className="relative z-10 overflow-hidden rounded-[52%_48%_44%_56%/48%_44%_56%_52%] border-[6px] border-white shadow-[0_24px_56px_-18px_rgba(30,34,53,0.22)] aspect-[4/3.6] bg-[#FAFBFB]">
                  <SafeImage
                    src="/assets/aistudio/Recently_worked_on_a_social_media_design_package__e6555225.jfif"
                    alt="EliphEdge portfolio creative direction showcase"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Top-Left Overlapping Circular Stat Badge */}
                <div className="absolute top-0 left-0 sm:left-2 z-20 w-28 h-28 rounded-full bg-white shadow-[0_18px_40px_-10px_rgba(30,34,53,0.2)] border border-slate-100 flex flex-col items-center justify-center text-center p-2">
                  <span className="font-display text-2xl font-extrabold text-[#F97316] tabular-nums">
                    27+
                  </span>
                  <span className="text-[11px] font-medium text-[#5E6577] leading-tight">
                    Portfolio Works
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right Narrative with Dashed Connector Motif */}
            <Reveal delay={0.08} className="lg:col-span-6 relative space-y-5">
              {/* Subtle Dashed Arrow Motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="hidden lg:block absolute -left-16 top-10 w-14 h-14 text-[#9CA3AF]"
                fill="none"
              >
                <path
                  d="M72 8 C34 10 18 32 10 66"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path d="M5 58 L10 68 L18 61" stroke="currentColor" strokeWidth="1.5" />
              </svg>

              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F97316]">
                Who We Are
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2235] leading-tight">
                Real people delivering real digital excellence.
              </h2>

              <p className="text-sm sm:text-base text-[#5E6577] leading-relaxed">
                Founded by <strong className="font-semibold text-[#1E2235]">{SITE_CONFIG.founderName}</strong>,
                EliphEdge unites software &amp; website development, visual branding, accounting
                solutions, and practical training to equip ambitious individuals and growing
                organizations.
              </p>

              {/* Two Clean Feature Rows (matching reference icon + title + blurb) */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FFF3E0] text-[#F97316] shrink-0">
                    <BarChart3 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1E2235]">
                      Web, Branding &amp; Digital Strategy
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5E6577] leading-relaxed mt-0.5">
                      Cohesive websites, brand campaigns, and social media visuals designed to earn
                      trust and drive measurable client inquiries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FFF3E0] text-[#F97316] shrink-0">
                    <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1E2235]">
                      Accounting Solutions &amp; Education
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5E6577] leading-relaxed mt-0.5">
                      Structured bookkeeping, financial clarity, and hands-on professional training
                      built for sustainable business growth.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F97316] hover:text-[#1E2235] transition-colors"
                >
                  <span>Read Founder Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. "FEATURED SERVICES" — 4 STAGGERED CARDS (CARD 1 AMBER GRADIENT, CARDS 2-4 WHITE) */}
      <section className="py-16 lg:py-24 bg-[#FAFAFC] border-y border-slate-100">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-2.5 mb-14">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F97316]">
              Featured Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2235]">
              You&apos;ve got a vision, we build the digital excellence
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {featuredServices.map((service, idx) => {
              const isHighlighted = idx === 0;
              const staggerClass =
                idx === 1 || idx === 3 ? 'lg:mt-8' : idx === 2 ? 'lg:mt-3' : '';

              return (
                <Reveal key={service.slug} delay={idx * 0.06} className={staggerClass}>
                  <Link
                    to={`/services/${service.slug}`}
                    className={`group flex flex-col justify-between h-full min-h-[270px] rounded-xl p-7 transition-all duration-200 hover:-translate-y-1 ${
                      isHighlighted
                        ? 'bg-gradient-to-br from-[#FBBF24] via-[#F59E0B] to-[#F97316] text-white shadow-[0_20px_42px_-14px_rgba(249,115,22,0.5)]'
                        : 'bg-white text-[#1E2235] border border-slate-100 shadow-[0_14px_34px_-16px_rgba(30,34,53,0.12)] hover:shadow-[0_20px_42px_-16px_rgba(30,34,53,0.18)]'
                    }`}
                  >
                    <div className="space-y-5">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${
                          isHighlighted
                            ? 'bg-white/25 text-white'
                            : 'bg-gradient-to-br from-[#F97316] to-[#F59E0B] text-white'
                        }`}
                      >
                        <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug">
                        {service.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isHighlighted ? 'text-white/90' : 'text-[#5E6577]'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isHighlighted ? 'text-white' : 'text-[#F97316]'
                      }`}
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2235] hover:text-[#F97316] transition-colors"
            >
              <span>View All 6 Services &amp; Delivery Processes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. REAL PORTFOLIO GALLERY USING UPLOADED IMAGES */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="space-y-2 max-w-xl">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F97316]">
                Selected Works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E2235]">
                Featured Portfolio Showcase
              </h2>
              <p className="text-sm sm:text-base text-[#5E6577]">
                Original brand designs, 3D billboard visuals, fintech campaigns, and retail
                promotions from the EliphEdge archive.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-md bg-[#1E2235] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white hover:bg-[#F97316] transition-colors whitespace-nowrap"
              >
                <span>All {PORTFOLIO_PROJECTS.length} Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredPortfolio.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group flex flex-col h-full rounded-xl border border-slate-100 bg-white overflow-hidden shadow-[0_10px_30px_-16px_rgba(30,34,53,0.12)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_42px_-16px_rgba(30,34,53,0.18)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={project.mainImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between p-6 space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#6B7280]">
                        <span className="text-[#F97316] font-semibold">{project.category}</span> ·{' '}
                        {project.client}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#1E2235] group-hover:text-[#F97316] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5E6577] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E2235] group-hover:text-[#F97316]">
                      <span>View Project</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DARK INDIGO-NAVY MOSAIC BRIDGE BANNER WITH 3 AMBER STATS (Exact Match to Reference Bottom) */}
      <section className="relative overflow-hidden bg-[#262749] text-white py-16 sm:py-20 lg:py-24">
        {/* Subtle Tiled Mosaic of Real Portfolio & Founder Images */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-6 sm:grid-cols-9 gap-1 opacity-15 grayscale"
        >
          {mosaicAssets.map((imgSrc, idx) => (
            <div key={`${imgSrc}-${idx}`} className="aspect-square overflow-hidden bg-[#1D1E3B]">
              <img
                src={imgSrc}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Deep Indigo Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#262749]/80"
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center space-y-6">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
              Let us build the bridge between your brand and customers
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-sm sm:text-base text-[#C4C7DB] max-w-2xl mx-auto leading-relaxed">
              Partner with Adeyinka Elijah and EliphEdge for websites, visual branding, accounting
              clarity, and practical training built for lasting impact.
            </p>
          </Reveal>

          {/* 3 Centered Warm Amber Metrics */}
          <Reveal delay={0.12}>
            <div className="pt-4 grid grid-cols-3 gap-6 sm:gap-10 max-w-2xl mx-auto">
              {bridgeStats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <p className="font-display text-2xl sm:text-4xl font-extrabold text-[#F59E0B] tabular-nums">
                    <AnimatedCounter
                      target={stat.value}
                      fallbackText={stat.displayFallback}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-[#D2D5E6]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16} className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#F97316] to-[#F59E0B] px-7 py-3 text-xs font-bold tracking-wider uppercase text-white hover:brightness-105 transition-all"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold tracking-wider uppercase text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F97316]">
              Client Testimonials
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1E2235]">
              What clients say about working with EliphEdge
            </h2>
          </Reveal>

          {SITE_CONFIG.testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SITE_CONFIG.testimonials.map((t, idx) => (
                <Reveal key={t.id} delay={idx * 0.05}>
                  <article className="flex flex-col justify-between h-full rounded-xl border border-slate-100 bg-[#FAFAFC] p-7 space-y-5 transition-all duration-200 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(30,34,53,0.14)]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
                        <span className="text-xs font-semibold text-[#F97316]">
                          {t.serviceUsed}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#4B5563]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-200/70">
                      <p className="font-display text-sm font-bold text-[#1E2235]">
                        {t.clientName}
                      </p>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        {t.role} · {t.organization}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-[#FAFAFC] p-8 flex items-center gap-4">
              <Award className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
              <p className="text-sm text-[#5E6577]">
                Client testimonials can be configured inside{' '}
                <code className="font-mono text-xs">src/data/siteConfig.ts</code>.
              </p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
