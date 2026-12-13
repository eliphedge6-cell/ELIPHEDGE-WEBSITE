import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MessageCircle,
  Quote,
  ShieldCheck,
  Users,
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
import { FounderPortraitCard } from '../components/FounderPortraitCard';
import { SafeImage } from '../components/SafeImage';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentMeta({
    title: 'EliphEdge | Digital Solutions, Web Development & Brand Design',
    description:
      'EliphEdge, founded by Adeyinka Elijah, combines website development, graphic design, accounting solutions, and professional training to help businesses grow.',
  });

  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 6);

  return (
    <PageTransition>
      {/* A. HERO SECTION — Veridian Asymmetric Two-Column Split */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F7FAF8] via-white to-white pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        {/* Subtle Geometric Background Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] -translate-y-1/4 translate-x-1/4 rounded-full bg-[#E8F1EC]/70 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left Column: Headline, Description, CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide text-[#063D2C]"
              >
                <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
                <span>Digital Solutions &amp; Professional Services</span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-[#0E1E19]"
              >
                Transforming Ideas Into{' '}
                <span className="text-[#084C38]">Digital Excellence.</span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="text-base sm:text-lg leading-relaxed text-[#465952] max-w-xl"
              >
                At EliphEdge, we combine technology, creativity, business intelligence, and
                education to help individuals and businesses build, grow, and achieve more.
              </motion.p>

              {/* Two Prominent CTA Buttons + Direct WhatsApp */}
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticWrap>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#063D2C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(6,61,44,0.45)] transition-all duration-200 hover:bg-[#04291E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769] whitespace-nowrap"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </MagneticWrap>

                <Link
                  to="/get-started"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#063D2C] transition-colors hover:border-[#063D2C] hover:bg-[#F6F8F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] whitespace-nowrap"
                >
                  <span>Let&apos;s Work Together</span>
                </Link>
              </motion.div>

              {/* Founder Identity & WhatsApp Quick Strip (clean, unboxed) */}
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="pt-4 border-t border-[#063D2C]/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#4B5E57]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#0E1E19]">{SITE_CONFIG.founderName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Web, Design, Accounting &amp; Education</span>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#063D2C] hover:text-[#8C6E33] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Direct WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Official Founder Photograph (Elijah Adeyinka) */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 16 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[520px]">
                <FounderPortraitCard variant="hero" />
              </div>
            </motion.div>
          </div>

          {/* C. CONFIGURABLE STATISTICS STRIP — Full-width row below Hero */}
          <Reveal delay={0.12} className="mt-12 lg:mt-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 rounded-2xl bg-[#F6F8F7] border border-[#063D2C]/10 p-6 sm:p-8">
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

      {/* D. SERVICES OVERVIEW — Veridian Asymmetric Left Header + Right 2x3 Grid */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro Column */}
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Our Services</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19] leading-tight">
                Strategic solutions for every stage
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#4B5E57]">
                From custom website engineering and brand storytelling to accounting clarity and
                practical training, EliphEdge delivers integrated support built around your goals.
              </p>
              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#04291E] whitespace-nowrap"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Right 6-Service Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES_DATA.map((service, idx) => (
                <Reveal key={service.slug} delay={idx * 0.05}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex flex-col justify-between h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#063D2C]/25 hover:shadow-[0_16px_36px_-18px_rgba(4,41,30,0.2)]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${service.accentBg} ${service.accentText} transition-transform duration-200 group-hover:scale-105`}
                        >
                          <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-[#6B7E77] tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-[#0E1E19] group-hover:text-[#063D2C] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4B5E57]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-end">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#063D2C] group-hover:translate-x-1 transition-transform">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. ABOUT & FOUNDER INTRODUCTION SPLIT — Veridian Pattern */}
      <section className="py-16 lg:py-24 bg-[#F6F8F7] border-y border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Architectural Visual with Floating Metric Card */}
            <Reveal className="lg:col-span-5">
              <FounderPortraitCard
                variant="about"
                badgeNumber="6 Pillars"
                badgeLabel="Integrated web, design, accounting & training solutions"
              />
            </Reveal>

            {/* Right Narrative + 3 Capability Highlights */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>About EliphEdge &amp; Founder</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19] leading-tight">
                More than service providers. Your digital growth partners.
              </h2>

              <p className="text-base leading-relaxed text-[#465952]">
                Founded by <strong className="font-semibold text-[#0E1E19]">{SITE_CONFIG.founderName}</strong>,
                EliphEdge bridges technology, graphic design, accounting solutions, and
                professional education. Instead of fragmented vendors, clients gain one strategic
                partner focused on measurable quality and long-term capability.
              </p>

              {/* 3 Horizontal Highlights matching Veridian Reference */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#063D2C]/10">
                <div className="flex items-start gap-3">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E4EFEA] text-[#063D2C] shrink-0">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0E1E19]">Strategic Clarity</p>
                    <p className="text-xs text-[#5A6D66]">Tech, design &amp; finance aligned</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F3ECDD] text-[#7A5E28] shrink-0">
                    <Users className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0E1E19]">Client-Focused</p>
                    <p className="text-xs text-[#5A6D66]">Your goals lead every build</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E4EFEA] text-[#063D2C] shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0E1E19]">Reliable Craft</p>
                    <p className="text-xs text-[#5A6D66]">Built for lasting impact</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#04291E]"
                >
                  <span>Read Founder Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Adeyinka Elijah, I read about EliphEdge and would like to connect regarding a project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#063D2C] hover:text-[#8C6E33] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. FEATURED PORTFOLIO — Real Selected Works */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Featured Portfolio</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19]">
                Real brands. Real creative craft.
              </h2>
              <p className="text-sm sm:text-base text-[#4B5E57]">
                Selected works from the EliphEdge archive spanning brand campaigns, outdoor 3D
                billboards, fintech direction, and commercial visual identity.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#063D2C] hover:text-[#8C6E33] transition-colors whitespace-nowrap"
              >
                <span>View all {PORTFOLIO_PROJECTS.length} projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group flex flex-col h-full rounded-2xl border border-[#063D2C]/10 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(4,41,30,0.22)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F5F3]">
                    <SafeImage
                      src={project.mainImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between p-6 space-y-4">
                    <div className="space-y-2">
                      {/* Zero-pill clean unboxed metadata */}
                      <div className="flex items-center gap-2 text-xs text-[#5A6D66]">
                        <span className="font-medium text-[#063D2C]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0E1E19] group-hover:text-[#063D2C] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#4B5E57] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#063D2C]">
                      <span>View project</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. WHY CHOOSE ELIPHEDGE */}
      <section className="py-16 lg:py-20 bg-[#F6F8F7] border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-10">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
              <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
              <span>Why Choose EliphEdge</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1E19]">
              Built on expertise, creativity, and accountability.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_DATA.whyChoose.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-white border border-[#063D2C]/10 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#8C6E33] tabular-nums">
                      {item.number}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#063D2C]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0E1E19]">{item.title}</h3>
                  <p className="text-sm text-[#4B5E57] leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS — Authentic & Configurable (No Fabricated Quotes) */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Client Testimonials</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1E19]">
                Verified client perspectives
              </h2>
            </div>
          </Reveal>

          {SITE_CONFIG.testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SITE_CONFIG.testimonials.map((t, idx) => (
                <Reveal key={t.id} delay={idx * 0.05}>
                  <article className="flex flex-col justify-between h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-7 space-y-5 transition-all duration-200 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(4,41,30,0.16)]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="w-5 h-5 text-[#C6A769]" aria-hidden="true" />
                        <span className="text-xs font-medium text-[#063D2C]">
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
            <Reveal>
              <div className="rounded-2xl border border-[#063D2C]/12 bg-[#FAFBFB] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C6E33]">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>Authentic Client Feedback Policy</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0E1E19]">
                    Ready for verified client testimonials
                  </h3>
                  <p className="text-sm text-[#4B5E57] leading-relaxed">
                    EliphEdge never publishes invented quotes. Real client reviews can be added in{' '}
                    <code className="font-mono text-xs bg-[#EEF3F0] px-1.5 py-0.5 rounded text-[#063D2C]">
                      src/data/siteConfig.ts
                    </code>{' '}
                    and will display here automatically. Worked with Adeyinka Elijah recently? Share
                    your review directly.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'Hello EliphEdge, I would like to share a client testimonial for our recent project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-6 py-3 text-sm font-semibold text-[#063D2C] hover:bg-[#EEF3F0] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Client Review</span>
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* I. FINAL CONTACT CTA BANNER */}
      <ContactCtaBanner />
    </PageTransition>
  );
}
