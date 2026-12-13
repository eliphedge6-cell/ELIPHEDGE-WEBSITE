import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, HeartHandshake, MessageCircle, Target } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { ABOUT_DATA } from '../data/about';
import { FounderPortraitCard } from '../components/FounderPortraitCard';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function AboutPage() {
  useDocumentMeta({
    title: 'About EliphEdge & Adeyinka Elijah | Digital Brand & Consulting',
    description:
      'Meet Adeyinka Elijah, founder of EliphEdge. Learn our story, vision, mission, core values, and multidisciplinary expertise in web, branding, accounting, and training.',
  });

  return (
    <PageTransition>
      {/* Header & Founder Split */}
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
                <span>About EliphEdge</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold leading-[1.12] tracking-tight text-[#0E1E19]">
                Uniting technology, design, finance, and education under one standard.
              </h1>
              <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
                {SITE_CONFIG.founderBioShort}
              </p>

              <div className="pt-2 space-y-2 text-sm text-[#394C45]">
                <p className="font-semibold text-[#0E1E19]">
                  {SITE_CONFIG.founderName} — Founder
                </p>
                <p className="text-sm text-[#5A6D66]">{SITE_CONFIG.founderTitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/get-started"
                  className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors"
                >
                  <span>Work With EliphEdge</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Adeyinka Elijah, I would love to discuss a collaboration with EliphEdge.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-6 py-3 text-sm font-semibold text-[#063D2C] hover:bg-[#F6F8F7] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="max-w-[500px] mx-auto lg:ml-auto">
                <FounderPortraitCard
                  variant="about"
                  badgeNumber="EliphEdge"
                  badgeLabel="Technology · Creativity · Accounting · Education"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brand Story & Philosophy */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Brand Story</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1E19]">
                Why EliphEdge exists
              </h2>
              <p className="text-sm text-[#5A6D66] leading-relaxed">
                Editable brand history and milestones live in{' '}
                <code className="font-mono text-xs bg-[#F6F8F7] px-1.5 py-0.5 rounded">
                  src/data/about.ts
                </code>
                .
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              {ABOUT_DATA.brandStory.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-[#465952]">
                  {paragraph}
                </p>
              ))}
              <div className="rounded-2xl bg-[#F6F8F7] border border-[#063D2C]/10 p-6 space-y-2">
                <p className="text-xs font-semibold tracking-wider text-[#8C6E33]">
                  Professional Philosophy
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#0E1E19] font-medium">
                  {ABOUT_DATA.philosophy}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#F6F8F7] border-y border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <Reveal>
              <div className="h-full rounded-2xl bg-[#04291E] text-white p-8 sm:p-10 space-y-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 text-[#C6A769]">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold">Our Vision</h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#D0DFD9]">
                  {ABOUT_DATA.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl bg-white border border-[#063D2C]/10 p-8 sm:p-10 space-y-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#E4EFEA] text-[#063D2C]">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0E1E19]">Our Mission</h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#465952]">
                  {ABOUT_DATA.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values & Areas of Expertise */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Core Values */}
          <div>
            <Reveal className="max-w-xl space-y-3 mb-10">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Core Values</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1E19]">
                Principles guiding every engagement
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ABOUT_DATA.coreValues.map((value, idx) => (
                <Reveal key={value.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 space-y-3">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E4EFEA] text-[#063D2C]">
                      <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0E1E19]">
                      {value.title}
                    </h3>
                    <p className="text-sm text-[#4B5E57] leading-relaxed">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Areas of Expertise & Milestones */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-[#063D2C]/10">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Areas of Expertise</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1E19]">
                Capabilities across digital, creative &amp; financial systems
              </h2>
              <ul className="space-y-3 pt-2">
                {ABOUT_DATA.expertisePillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3 text-sm text-[#31443D]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#063D2C] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
                <span className="h-[1.5px] w-6 bg-[#C6A769]" aria-hidden="true" />
                <span>Business Milestones</span>
              </div>
              <div className="space-y-4">
                {ABOUT_DATA.milestones.map((m, i) => (
                  <div
                    key={m.phase}
                    className="rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 flex flex-col sm:flex-row sm:items-start gap-4"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#8C6E33] shrink-0 sm:w-36">
                      <Compass className="w-4 h-4 text-[#063D2C]" aria-hidden="true" />
                      <span>
                        0{i + 1} · {m.phase}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold text-[#0E1E19]">{m.title}</h3>
                      <p className="text-sm text-[#4B5E57] leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCtaBanner />
    </PageTransition>
  );
}
