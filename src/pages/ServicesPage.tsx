import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SERVICES_DATA } from '../data/services';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { PageTransition, Reveal, ServiceIcon } from '../components/MotionPrimitives';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Services | EliphEdge — Web, Design, Accounting & Training',
    description:
      'Explore EliphEdge services: Website Development, Graphics Design & Visual Branding, Accounting Solutions, Education & Training, and Technology Consulting.',
  });

  return (
    <PageTransition>
      {/* Services Hero */}
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-14 lg:pt-16 lg:pb-18 border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
              <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
              <span>What We Deliver</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
              Comprehensive digital, creative, accounting &amp; training services.
            </h1>
            <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
              Every service pillar is structured to give individuals, startups, and established
              organizations dependable execution and measurable clarity.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {SERVICES_DATA.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#063D2C]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#063D2C] hover:bg-[#EEF3F0] transition-colors whitespace-nowrap"
                >
                  <span className="font-mono text-[#8C6E33]">{s.number}</span>
                  <span>{s.shortTitle}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          {SERVICES_DATA.map((service, index) => (
            <Reveal key={service.slug} delay={0.04}>
              <article
                id={service.slug}
                className="scroll-mt-24 rounded-3xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left: Overview, Benefits & CTAs */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${service.accentBg} ${service.accentText}`}
                      >
                        <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#8C6E33] tabular-nums">
                          Service {service.number}
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1E19]">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#465952] leading-relaxed">
                      {service.fullDescription}
                    </p>

                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold tracking-wider text-[#063D2C]">
                        Key Benefits
                      </h3>
                      <ul className="space-y-2.5">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-sm text-[#31443D]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#063D2C] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors whitespace-nowrap"
                      >
                        <span>View Full Details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(service.whatsappPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-5 py-3 text-sm font-semibold text-[#063D2C] hover:bg-[#EEF3F0] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Inquire via WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Right: Delivery Process & Client Expectations */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="rounded-2xl bg-white border border-[#063D2C]/10 p-6 space-y-4">
                      <h3 className="font-display text-base font-bold text-[#0E1E19]">
                        Service Delivery Process
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.processSteps.map((ps) => (
                          <div key={ps.step} className="space-y-1">
                            <p className="font-mono text-xs font-semibold text-[#8C6E33] tabular-nums">
                              Step {ps.step}
                            </p>
                            <p className="text-sm font-bold text-[#0E1E19]">{ps.title}</p>
                            <p className="text-xs text-[#5A6D66] leading-relaxed">{ps.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white border border-[#063D2C]/10 p-5 space-y-2.5">
                        <h3 className="text-xs font-semibold tracking-wider text-[#063D2C]">
                          Core Deliverables
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#465952]">
                          {service.deliverables.map((d) => (
                            <li key={d}>· {d}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-[#04291E] text-white p-5 space-y-2.5">
                        <h3 className="text-xs font-semibold tracking-wider text-[#C6A769]">
                          What You Can Expect
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#D0DFD9]">
                          {service.clientExpectations.map((exp) => (
                            <li key={exp}>· {exp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {index < SERVICES_DATA.length - 1 && <span className="sr-only">Next service</span>}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCtaBanner />
    </PageTransition>
  );
}
