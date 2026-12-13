export type ServiceIconKey =
  | 'code'
  | 'palette'
  | 'calculator'
  | 'graduation'
  | 'cpu'
  | 'lightbulb';

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  fullDescription: string;
  iconKey: ServiceIconKey;
  accentBg: string;
  accentText: string;
  benefits: string[];
  deliverables: string[];
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  clientExpectations: string[];
  whatsappPrompt: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'website-development',
    number: '01',
    title: 'Website Development',
    shortTitle: 'Web Development',
    summary:
      'Responsive, fast, and conversion-focused websites and web applications engineered for modern businesses.',
    fullDescription:
      'We architect and build custom websites, corporate platforms, portfolio experiences, and modern web applications tailored to your business objectives. Every build prioritizes clean code, mobile responsiveness, search engine readiness, and effortless usability.',
    iconKey: 'code',
    accentBg: 'bg-emerald-50',
    accentText: 'text-[#063D2C]',
    benefits: [
      'Custom responsive layouts crafted for desktop, tablet, and mobile devices',
      'Clean semantic structure optimized for search engine visibility and speed',
      'Interactive user journeys designed to convert visitors into inquiries',
      'Maintainable architecture that scales cleanly as your business grows',
    ],
    deliverables: [
      'Corporate & Personal Brand Websites',
      'Product Landing Pages & Lead Funnels',
      'Portfolio & Showcase Platforms',
      'Technical SEO & Performance Setup',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Discovery & Architecture',
        detail: 'Clarify goals, target audience, content structure, and technical scope.',
      },
      {
        step: '02',
        title: 'Interface & Experience Design',
        detail: 'Establish visual hierarchy, page layouts, and responsive interaction patterns.',
      },
      {
        step: '03',
        title: 'Frontend & Full-Stack Build',
        detail: 'Develop modular components, smooth animations, forms, and integrations.',
      },
      {
        step: '04',
        title: 'Testing & Launch Readiness',
        detail: 'Validate cross-device responsiveness, speed, SEO tags, and deployment.',
      },
    ],
    clientExpectations: [
      'Clear milestone updates from concept to deployment',
      'Direct WhatsApp and email communication channels',
      'Documentation for updating content and assets',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I am interested in your Website Development service and would like to discuss my project.',
  },
  {
    slug: 'graphics-design-and-branding',
    number: '02',
    title: 'Graphics Design & Visual Branding',
    shortTitle: 'Graphics & Branding',
    summary:
      'Distinctive brand identities, campaign flyers, social media systems, and outdoor print visuals that command attention.',
    fullDescription:
      'From luxury fashion campaigns and product launches to institutional announcements and 3D outdoor billboard mockups, EliphEdge translates brand positioning into sharp, memorable visual communication across digital and print media.',
    iconKey: 'palette',
    accentBg: 'bg-[#F3ECDD]',
    accentText: 'text-[#7A5E28]',
    benefits: [
      'Cohesive visual storytelling tailored to your audience and market tier',
      'High-impact social media campaigns ready for Instagram, Facebook, and YouTube',
      'Print-ready flyers, road banners, and promotional graphics with clear hierarchy',
      'Consistent brand typography, colour systems, and layout discipline',
    ],
    deliverables: [
      'Social Media Campaign Packages',
      'Brand Identity & Logo Direction',
      'Event, Ministry & Corporate Flyers',
      'Outdoor Billboards & Print Posters',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Creative Brief & Positioning',
        detail: 'Gather brand assets, campaign message, audience tone, and format specs.',
      },
      {
        step: '02',
        title: 'Concept & Visual Direction',
        detail: 'Explore typography, colour balance, subject composition, and focal hierarchy.',
      },
      {
        step: '03',
        title: 'Design Execution & Refinement',
        detail: 'Craft polished multi-format visuals and refine based on structured feedback.',
      },
      {
        step: '04',
        title: 'Final Asset Delivery',
        detail: 'Export crisp web, social, and print-ready files organized for immediate use.',
      },
    ],
    clientExpectations: [
      'Original compositions tailored to your brand personality',
      'Formats sized accurately for social feeds, stories, banners, and print',
      'Fast, dependable turnaround for time-sensitive campaigns',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I would like to discuss Graphics Design & Visual Branding for my brand or campaign.',
  },
  {
    slug: 'accounting-solutions',
    number: '03',
    title: 'Accounting Solutions',
    shortTitle: 'Accounting Solutions',
    summary:
      'Structured bookkeeping, financial clarity, and practical accounting systems that support sound business decisions.',
    fullDescription:
      'Strong creative and digital businesses require dependable financial organization. EliphEdge delivers structured accounting support, bookkeeping workflows, financial record organization, and practical reporting guidance for entrepreneurs and growing enterprises.',
    iconKey: 'calculator',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-900',
    benefits: [
      'Accurate, organized transaction tracking and ledger structure',
      'Clear visibility into cash flow, expenses, and operational performance',
      'Practical spreadsheet and digital accounting workflow setup',
      'Dependable financial documentation ready for strategic review',
    ],
    deliverables: [
      'Bookkeeping & Record Organization',
      'Financial Reporting Templates',
      'Reconciliation & Expense Structuring',
      'Small Business Accounting Setup',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Financial Record Assessment',
        detail: 'Review existing records, transaction volumes, and reporting gaps.',
      },
      {
        step: '02',
        title: 'Chart & Workflow Setup',
        detail: 'Organize income, expense, and asset categories cleanly.',
      },
      {
        step: '03',
        title: 'Structured Execution',
        detail: 'Compile, reconcile, and format records with disciplined precision.',
      },
      {
        step: '04',
        title: 'Summary & Handover',
        detail: 'Present clear financial summaries and sustainable tracking habits.',
      },
    ],
    clientExpectations: [
      'Strict confidentiality and disciplined attention to detail',
      'Plain-language financial clarity without confusing jargon',
      'Organized files built for ongoing business growth',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I would like to inquire about your Accounting Solutions services.',
  },
  {
    slug: 'education-and-professional-training',
    number: '04',
    title: 'Education & Professional Training',
    shortTitle: 'Education & Training',
    summary:
      'Practical instruction, skill-building workshops, and structured mentorship in digital tools, design, and business literacy.',
    fullDescription:
      'Grounded in real-world practice as an educationist and multidisciplinary professional, Adeyinka Elijah designs and delivers structured training sessions that equip learners, teams, and professionals with actionable skills they can apply immediately.',
    iconKey: 'graduation',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-900',
    benefits: [
      'Clear, step-by-step teaching methodology adapted to learner pace',
      'Practical, project-based curricula rooted in real industry workflows',
      'Training tailored for individuals, youth groups, teams, and organizations',
      'Actionable learning resources and guided feedback',
    ],
    deliverables: [
      'One-on-One Mentorship & Coaching',
      'Team Digital Skills Workshops',
      'Curriculum & Training Materials',
      'Design, Web & Productivity Training',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Learning Needs Diagnosis',
        detail: 'Identify current skill level, goals, and practical focus areas.',
      },
      {
        step: '02',
        title: 'Curriculum Structuring',
        detail: 'Map clear modules combining foundational concepts and hands-on drills.',
      },
      {
        step: '03',
        title: 'Interactive Instruction',
        detail: 'Deliver guided sessions with real examples and live practice.',
      },
      {
        step: '04',
        title: 'Review & Applied Projects',
        detail: 'Evaluate progress through practical outputs and clear next steps.',
      },
    ],
    clientExpectations: [
      'Patient, structured, and results-oriented instruction',
      'Real-world exercises instead of purely abstract theory',
      'Flexible online or structured group workshop formats',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I would like to learn more about Education & Professional Training programs.',
  },
  {
    slug: 'digital-solutions-and-consulting',
    number: '05',
    title: 'Digital Solutions & Technology Consulting',
    shortTitle: 'Tech Consulting',
    summary:
      'Strategic technology guidance to streamline operations, modernize workflows, and align digital tools with business goals.',
    fullDescription:
      'Choosing the right tools and digital strategy saves time and capital. We advise startups, organizations, and business owners on web presence, digital workflows, content systems, and technology adoption that produce measurable operational clarity.',
    iconKey: 'cpu',
    accentBg: 'bg-emerald-50',
    accentText: 'text-[#063D2C]',
    benefits: [
      'Objective guidance on selecting tools, platforms, and digital channels',
      'Aligned web, branding, and operational workflows under one strategy',
      'Practical automation and productivity improvements for lean teams',
      'Clear implementation roadmaps with realistic priorities',
    ],
    deliverables: [
      'Digital Presence Audits',
      'Workflow & Tool Recommendations',
      'Technology Implementation Roadmaps',
      'Ongoing Advisory Support',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Systems & Channel Audit',
        detail: 'Evaluate your current website, brand touchpoints, and internal workflows.',
      },
      {
        step: '02',
        title: 'Gap & Opportunity Mapping',
        detail: 'Pinpoint bottlenecks, missed conversion paths, and manual overhead.',
      },
      {
        step: '03',
        title: 'Strategic Action Plan',
        detail: 'Deliver a prioritized blueprint connecting technology to business outcomes.',
      },
      {
        step: '04',
        title: 'Guided Execution',
        detail: 'Support rollout, training, and measurement alongside your team.',
      },
    ],
    clientExpectations: [
      'Practical recommendations suited to your budget and stage',
      'Cross-disciplinary perspective spanning tech, design, and finance',
      'Clear, actionable next steps after every advisory session',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I would like to book a Digital Solutions & Technology Consulting discussion.',
  },
  {
    slug: 'creative-and-business-innovation',
    number: '06',
    title: 'Creative & Business Innovation',
    shortTitle: 'Business Innovation',
    summary:
      'Integrated creative direction and business intelligence to help brands launch initiatives and stand out in competitive markets.',
    fullDescription:
      'When launching a new product, reimagining a customer experience, or scaling an organization, silos slow growth down. EliphEdge brings creative thinking, digital execution, and commercial awareness together to shape cohesive growth initiatives.',
    iconKey: 'lightbulb',
    accentBg: 'bg-[#F3ECDD]',
    accentText: 'text-[#7A5E28]',
    benefits: [
      'Unified brand, campaign, and digital product direction',
      'Fresh creative concepts grounded in real commercial objectives',
      'Coordinated launch assets spanning visual design and web touchpoints',
      'Collaborative strategic partnership from ideation to rollout',
    ],
    deliverables: [
      'Product & Campaign Launch Direction',
      'Integrated Brand Positioning Concepts',
      'Multi-Channel Creative Assets',
      'Growth & Digital Initiative Advisory',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Idea Framing & Market Context',
        detail: 'Define the opportunity, audience value, and differentiators.',
      },
      {
        step: '02',
        title: 'Concept Prototyping',
        detail: 'Shape visual narratives, digital touchpoints, and launch messaging.',
      },
      {
        step: '03',
        title: 'Cross-Channel Production',
        detail: 'Build cohesive web, campaign, and operational assets.',
      },
      {
        step: '04',
        title: 'Launch & Iteration',
        detail: 'Deploy into market and refine based on real audience response.',
      },
    ],
    clientExpectations: [
      'Thoughtful creative direction backed by business logic',
      'Cohesive execution without juggling disconnected vendors',
      'Responsive collaboration throughout launch windows',
    ],
    whatsappPrompt:
      'Hello EliphEdge, I have a new initiative and would love to explore Creative & Business Innovation with you.',
  },
];
