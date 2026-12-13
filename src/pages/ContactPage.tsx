import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/services';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact EliphEdge | Adeyinka Elijah — Phone, WhatsApp & Email',
    description:
      'Reach Adeyinka Elijah and EliphEdge via phone (09051675882), WhatsApp (+2349051675882), or email for web development, design, accounting, and training.',
  });

  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    service: SERVICES_DATA[0].title,
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [validatedReady, setValidatedReady] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please describe your inquiry (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setValidatedReady(true);
    } else {
      setValidatedReady(false);
    }
  };

  const composedInquiry = `Hello EliphEdge,

My name is ${values.fullName.trim()}.
Email: ${values.email.trim()}
Phone: ${values.phone.trim()}
Service Required: ${values.service}
Subject: ${values.subject.trim()}

Message:
${values.message.trim()}`;

  const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `[EliphEdge Inquiry] ${values.subject.trim()}`
  )}&body=${encodeURIComponent(composedInquiry)}`;

  return (
    <PageTransition>
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-4 mb-12">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
              <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
              <span>Contact Us</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
              Let&apos;s start a conversation.
            </h1>
            <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
              Reach {SITE_CONFIG.founderName} and the {SITE_CONFIG.brandName} practice directly via
              WhatsApp, phone, email, or the structured inquiry form below.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Direct Contact Cards */}
            <Reveal className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#04291E] text-white p-7 space-y-3">
                <p className="text-xs font-semibold tracking-wider text-[#C6A769]">
                  Primary Instant Channel
                </p>
                <h2 className="font-display text-xl font-bold">WhatsApp Business Line</h2>
                <p className="text-sm text-[#C2D3CD]">
                  Fastest way to discuss website builds, design briefs, accounting setup, or
                  training inquiries.
                </p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {SITE_CONFIG.contact.whatsappInternational}
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C6A769] px-5 py-2.5 text-sm font-semibold text-[#04291E] hover:bg-[#D5B97E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="rounded-2xl border border-[#063D2C]/10 bg-white p-6 flex items-start gap-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#E4EFEA] text-[#063D2C] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[#0E1E19]">Phone Call</h3>
                  <p className="text-sm text-[#4B5E57] tabular-nums">
                    {SITE_CONFIG.contact.phoneDisplay} ({SITE_CONFIG.contact.whatsappInternational})
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33]"
                  >
                    <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#063D2C]/10 bg-white p-6 flex items-start gap-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F3ECDD] text-[#7A5E28] shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-base font-bold text-[#0E1E19]">Email Address</h3>
                  <p className="text-sm text-[#4B5E57] break-all">{SITE_CONFIG.contact.email}</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D2C] hover:text-[#8C6E33]"
                  >
                    <span>Send an Email</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {SITE_CONFIG.contact.locationNote && (
                <div className="rounded-2xl border border-[#063D2C]/10 bg-[#FAFBFB] p-6">
                  <p className="text-xs font-semibold text-[#063D2C]">Location</p>
                  <p className="text-sm text-[#4B5E57] mt-1">
                    {SITE_CONFIG.contact.locationNote}
                  </p>
                </div>
              )}
            </Reveal>

            {/* Validated Contact Form — Honest Backend Disclosure + WhatsApp Dispatch */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-[#063D2C]/12 bg-white p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(4,41,30,0.12)] space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#0E1E19]">
                    Business Inquiry Form
                  </h2>
                  <p className="text-sm text-[#5A6D66]">
                    Complete all fields to validate your inquiry and dispatch via WhatsApp or your
                    email client.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold text-[#0E1E19]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0E1E19]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                    />
                    {errors.email && <p className="text-xs text-red-700">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0E1E19]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="+234 ..."
                      className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                    />
                    {errors.phone && <p className="text-xs text-red-700">{errors.phone}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#0E1E19]"
                    >
                      Service Required *
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => setValues({ ...values, service: e.target.value })}
                      className="w-full rounded-xl border border-[#063D2C]/15 bg-white px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                    >
                      {SERVICES_DATA.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#0E1E19]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => setValues({ ...values, subject: e.target.value })}
                    placeholder="Brief title for your inquiry"
                    className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                  />
                  {errors.subject && <p className="text-xs text-red-700">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0E1E19]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Share your goals, timeline, or questions..."
                    className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                  />
                  {errors.message && <p className="text-xs text-red-700">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#063D2C] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors w-full sm:w-auto"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare Inquiry</span>
                </button>

                {/* Honest Backend Disclosure + Functional WhatsApp Alternative */}
                {validatedReady && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#C6A769]/50 bg-[#FAF7EF] p-5 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-5 h-5 text-[#7A5E28] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 text-sm text-[#3A2E14]">
                        <p className="font-bold">
                          Your inquiry is validated and ready — choose how to send it
                        </p>
                        <p className="text-xs leading-relaxed">
                          Direct automated web-form email delivery requires connecting a backend
                          mail endpoint. Use the instant WhatsApp dispatch button below (pre-filled
                          with your exact details) or open your email app.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppUrl(composedInquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#04291E]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C6A769]" aria-hidden="true" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-[#063D2C]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#063D2C] hover:bg-[#F6F8F7]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
