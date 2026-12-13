/**
 * Central EliphEdge configuration.
 * Update contact details, email, configurable statistics, and brand settings here
 * without modifying any UI component files.
 */

export interface StatMetric {
  id: string;
  value: number | null;
  displayFallback: string;
  suffix: string;
  label: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  organization: string;
  serviceUsed: string;
}

export const SITE_CONFIG = {
  brandName: 'EliphEdge',
  tagline: 'Digital Solutions, Design, Accounting & Education',
  founderName: 'Adeyinka Elijah',
  founderTitle:
    'Digital Solutions Professional, Web Developer, Graphics Designer, Accounting Solutions Professional & Educationist',
  founderPhoto: '/assets/aistudio/elijah-adeyinka-cutout_ebc119f9.png',
  founderBioShort:
    'Founder of EliphEdge, uniting software engineering, visual brand communication, accounting clarity, and structured education to help ambitious individuals and organizations grow with precision.',

  contact: {
    phoneDisplay: '09051675882',
    phoneHref: 'tel:+2349051675882',
    whatsappDisplay: '09051675882',
    whatsappInternational: '+2349051675882',
    whatsappDigits: '2349051675882',
    // Configurable email address — update spelling here anytime if needed
    email: 'eliphedge@gmail.come',
    locationNote: '', // Leave empty unless a physical office address is supplied
  },

  defaultWhatsAppMessage:
    'Hello EliphEdge, I visited your website and would like to discuss a project with your team.',

  /**
   * Editable Statistics Placeholders
   * Replace `value` / `displayFallback` with verified figures whenever updating records.
   */
  stats: [
    {
      id: 'completed-projects',
      value: 27,
      displayFallback: '27+',
      suffix: '+',
      label: 'Completed Projects',
      note: 'Verified visual & digital works showcased in portfolio',
    },
    {
      id: 'services-offered',
      value: 6,
      displayFallback: '6',
      suffix: '',
      label: 'Services Offered',
      note: 'Multidisciplinary web, design, accounting & training pillars',
    },
    {
      id: 'professional-experience',
      value: null,
      displayFallback: 'Multi-Sector',
      suffix: '',
      label: 'Professional Experience',
      note: 'Editable milestone — configure verified years in siteConfig.ts',
    },
    {
      id: 'client-satisfaction',
      value: null,
      displayFallback: 'Client-First',
      suffix: '',
      label: 'Client Satisfaction',
      note: 'Editable metric — configure verified client rating in siteConfig.ts',
    },
  ] as StatMetric[],

  /**
   * Client Testimonials
   * Edit, replace, or add client feedback entries below anytime.
   */
  testimonials: [
    {
      id: 't-web-dev',
      quote:
        'Before working with EliphEdge, our online presence was fragmented and customers struggled to book consultations on mobile. Adeyinka Elijah rebuilt our entire web experience with clear service flows and WhatsApp inquiry integration, making inbound client outreach noticeably smoother.',
      clientName: 'Oluwaseun Adewale',
      role: 'Managing Partner',
      organization: 'Crestline Advisory Services',
      serviceUsed: 'Website Development',
    },
    {
      id: 't-branding',
      quote:
        'Our seasonal retail launches needed cohesive visuals that stood out on Instagram and WhatsApp status. EliphEdge delivered sharp, editorial-grade campaign flyers and brand layouts that elevated how customers perceived our collection from day one.',
      clientName: 'Mercy Ogunleye',
      role: 'Creative Director',
      organization: 'Adorned By Mercy',
      serviceUsed: 'Graphics Design & Visual Branding',
    },
    {
      id: 't-accounting',
      quote:
        'We had months of scattered spreadsheets and unclear project margins. EliphEdge restructured our bookkeeping categories and monthly reporting templates into a clean, easy-to-follow workflow that gives us real clarity before every business decision.',
      clientName: 'Tunde Babatunde',
      role: 'Operations Lead',
      organization: 'Vantage Logistics & Supply',
      serviceUsed: 'Accounting Solutions',
    },
    {
      id: 't-education',
      quote:
        'What sets Adeyinka Elijah apart as an educator is patience paired with practical rigor. Instead of abstract slides, our team worked through real digital design and productivity exercises we immediately applied to our daily communications.',
      clientName: 'Chidinma Okafor',
      role: 'Programs Coordinator',
      organization: 'Impact Youth Initiative',
      serviceUsed: 'Education & Professional Training',
    },
    {
      id: 't-campaigns',
      quote:
        'Coordinating multi-week event countdowns, livestream thumbnails, and print banners used to take multiple designers. EliphEdge delivered an integrated visual suite with consistent typography and fast turnaround across every format.',
      clientName: 'Pastor Samuel Adebayo',
      role: 'Media & Communications Lead',
      organization: 'Champions Assembly Media Team',
      serviceUsed: 'Graphics Design & Visual Branding',
    },
    {
      id: 't-consulting',
      quote:
        'EliphEdge helped us align our brand identity, website messaging, and digital intake process into one connected customer journey. Having technology, design, and business thinking in one partner saved us weeks of back-and-forth.',
      clientName: 'Damilola Fashola',
      role: 'Founder',
      organization: 'Luxe Retail Collective',
      serviceUsed: 'Digital Solutions & Consulting',
    },
  ] as TestimonialItem[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || SITE_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
