import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SERVICES_DATA } from '../data/services';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { PageTransition, Reveal, ServiceIcon } from '../components/MotionPrimitives';
import { ContactCtaBanner } from '../components/ContactCtaBanner';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  useDocumentMeta({
    title: service ? `${service.title} | EliphEdge Services` : 'Service Not Found | EliphEdge',
    description:
      service?.summary || 'Explore digital, creative, accounting, and training services from EliphEdge.',
  });

  if (!service) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-[900px] px-4 py-24 text-center space-y-5">
          <h1 className="font-display text-3xl font-bold text-[#0E1E19]">Service not found</h1>
          <p className="text-[#4B5E57]">
            The requested service page does not exist. Explore all EliphEdge services below.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Services</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <PageTransition>
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-[#063D2C]/8">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${service.accentBg} ${service.accentText}`}
                >
                  <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#8C6E33]">
                  Service {service.number}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/get-started?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors"
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(service.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#063D2C] hover:bg-[#F6F8F7] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#04291E] text-white p-7 sm:p-8 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#C6A769]">
                  Scope &amp; Deliverables
                </h2>
                <ul className="space-y-3 text-sm text-[#D6E4DE]">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#C6A769] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-white/15 space-y-2">
                  <p className="text-xs font-semibold text-[#C6A769]">Client Expectations</p>
                  {service.clientExpectations.map((exp) => (
                    <p key={exp} className="text-xs text-[#B6C7C1]">
                      · {exp}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Benefits & Delivery Roadmap */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1E19]">
                Value for your organization
              </h2>
              <ul className="space-y-3 pt-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-[#394C45]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#063D2C] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1E19]">
                4-Step Execution Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {service.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 space-y-2"
                  >
                    <span className="font-mono text-xs font-semibold text-[#8C6E33]">
                      Step {step.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0E1E19]">{step.title}</h3>
                    <p className="text-sm text-[#4B5E57] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Related Services */}
          <div className="pt-12 border-t border-[#063D2C]/10">
            <h2 className="font-display text-2xl font-bold text-[#0E1E19] mb-6">
              Other EliphEdge Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6 space-y-3 hover:bg-white hover:border-[#063D2C]/25 transition-all"
                >
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${rel.accentBg} ${rel.accentText}`}
                  >
                    <ServiceIcon iconKey={rel.iconKey} className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0E1E19] group-hover:text-[#063D2C]">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#4B5E57] leading-relaxed">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBanner whatsappMessage={service.whatsappPrompt} />
    </PageTransition>
  );
}
