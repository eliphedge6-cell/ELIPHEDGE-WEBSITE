import { useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, MessageCircle, Sparkles } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SERVICES_DATA } from '../data/services';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

const BUDGET_RANGES = [
  'Not specified yet / Open to advice',
  'Starter Scope (Quick Turnaround)',
  'Growth Package (Multi-Asset / Website)',
  'Full Brand & Digital Transformation',
];

const COMM_METHODS = ['WhatsApp', 'Phone Call', 'Email'];

export function GetStartedPage() {
  useDocumentMeta({
    title: 'Get Started | Project Inquiry — EliphEdge',
    description:
      'Scope your website development, graphic design, accounting, or training project with EliphEdge and submit a structured inquiry directly via WhatsApp.',
  });

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES_DATA[0].title;
  const initialNote = searchParams.get('note') || '';

  const [selectedServices, setSelectedServices] = useState<string[]>([initialService]);
  const [projectDescription, setProjectDescription] = useState(initialNote);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[0]);
  const [preferredMethod, setPreferredMethod] = useState(COMM_METHODS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const formattedMessage = useMemo(() => {
    return `Hello EliphEdge (${SITE_CONFIG.founderName}),

I would like to initiate a project inquiry:

- Name: ${fullName || '[Your Name]'}
- Organization / Brand: ${organization || 'Individual / Not specified'}
- Email: ${email || '[Your Email]'}
- Phone / WhatsApp: ${phone || '[Your Phone]'}
- Preferred Communication: ${preferredMethod}
- Selected Service(s): ${selectedServices.length ? selectedServices.join(', ') : '[None selected]'}
- Budget Range: ${budgetRange}

Project Overview:
${projectDescription || '[Project details]'}`;
  }, [
    fullName,
    organization,
    email,
    phone,
    preferredMethod,
    selectedServices,
    budgetRange,
    projectDescription,
  ]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (phone.trim().length < 7) next.phone = 'Please enter your phone or WhatsApp number.';
    if (selectedServices.length === 0) {
      next.services = 'Please select at least one service.';
    }
    if (projectDescription.trim().length < 15) {
      next.projectDescription = 'Please share a brief overview (at least 15 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setReady(true);
      window.open(buildWhatsAppUrl(formattedMessage), '_blank', 'noopener,noreferrer');
    } else {
      setReady(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageTransition>
      <section className="bg-gradient-to-b from-[#F7FAF8] to-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-4 mb-12">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#063D2C]">
              <span className="h-[1.5px] w-7 bg-[#C6A769]" aria-hidden="true" />
              <span>Project Inquiry</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0E1E19]">
              Get Started with EliphEdge.
            </h1>
            <p className="text-base sm:text-lg text-[#465952] leading-relaxed">
              Select the services you need, outline your project goals, and generate a structured
              WhatsApp brief sent directly to {SITE_CONFIG.founderName}.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Inquiry Builder Form */}
            <Reveal className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-[#063D2C]/12 bg-white p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(4,41,30,0.12)] space-y-6"
              >
                {/* Service Selection */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold tracking-wider text-[#063D2C]">
                    1. Select Services Required *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES_DATA.map((service) => {
                      const active = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.slug}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-all ${
                            active
                              ? 'border-[#063D2C] bg-[#EEF3F0] text-[#063D2C] font-semibold'
                              : 'border-[#063D2C]/15 bg-white text-[#394C45] hover:bg-[#FAFBFB]'
                          }`}
                        >
                          <span className="truncate">{service.title}</span>
                          {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && <p className="text-xs text-red-700">{errors.services}</p>}
                </div>

                {/* Project Description */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="gs-desc"
                    className="block text-xs font-semibold tracking-wider text-[#063D2C]"
                  >
                    2. Project Description *
                  </label>
                  <textarea
                    id="gs-desc"
                    rows={4}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Tell us what you are building, your goals, target audience, or timeline..."
                    className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-3 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                  />
                  {errors.projectDescription && (
                    <p className="text-xs text-red-700">{errors.projectDescription}</p>
                  )}
                </div>

                {/* Budget & Preferred Communication */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="gs-budget"
                      className="block text-xs font-semibold tracking-wider text-[#063D2C]"
                    >
                      3. Budget Range (Optional)
                    </label>
                    <select
                      id="gs-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full rounded-xl border border-[#063D2C]/15 bg-white px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold tracking-wider text-[#063D2C]">
                      4. Preferred Communication
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {COMM_METHODS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPreferredMethod(method)}
                          className={`rounded-xl border py-2.5 px-2 text-xs font-semibold transition-colors ${
                            preferredMethod === method
                              ? 'border-[#063D2C] bg-[#063D2C] text-white'
                              : 'border-[#063D2C]/15 bg-white text-[#465952] hover:bg-[#F6F8F7]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-4 pt-2 border-t border-[#063D2C]/10">
                  <p className="text-xs font-semibold tracking-wider text-[#063D2C]">
                    5. Your Contact Details
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="gs-name" className="block text-xs font-semibold text-[#0E1E19]">
                        Full Name *
                      </label>
                      <input
                        id="gs-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                      />
                      {errors.fullName && <p className="text-xs text-red-700">{errors.fullName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="gs-org" className="block text-xs font-semibold text-[#0E1E19]">
                        Company / Brand (Optional)
                      </label>
                      <input
                        id="gs-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Business or organization name"
                        className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="gs-email" className="block text-xs font-semibold text-[#0E1E19]">
                        Email Address *
                      </label>
                      <input
                        id="gs-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                      />
                      {errors.email && <p className="text-xs text-red-700">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="gs-phone" className="block text-xs font-semibold text-[#0E1E19]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="gs-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 ..."
                        className="w-full rounded-xl border border-[#063D2C]/15 px-4 py-2.5 text-sm text-[#0E1E19] focus:border-[#063D2C] focus:outline-none focus:ring-2 focus:ring-[#063D2C]/15"
                      />
                      {errors.phone && <p className="text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#063D2C] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#04291E] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A769]" aria-hidden="true" />
                    <span>Submit Project Inquiry via WhatsApp</span>
                  </button>
                </div>

                {ready && (
                  <p role="status" className="text-xs font-medium text-[#063D2C]">
                    WhatsApp opened with your formatted inquiry. If your browser blocked the new
                    tab, use the direct link in the preview panel.
                  </p>
                )}
              </form>
            </Reveal>

            {/* Live Formatted Brief Preview */}
            <Reveal delay={0.08} className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-[#04291E] text-white p-7 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C6A769]">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Live WhatsApp Brief Preview</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C6A769]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#D0DFD9] rounded-2xl bg-black/25 p-5 border border-white/10">
                  {formattedMessage}
                </pre>

                <a
                  href={buildWhatsAppUrl(formattedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#C6A769] px-6 py-3 text-sm font-semibold text-[#04291E] hover:bg-[#D5B97E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open in WhatsApp ({SITE_CONFIG.contact.whatsappInternational})</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
