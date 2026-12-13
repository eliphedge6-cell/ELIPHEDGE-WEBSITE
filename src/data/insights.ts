export type InsightCategory =
  | 'All'
  | 'Technology'
  | 'Website Development'
  | 'Graphic Design'
  | 'Accounting'
  | 'Business Development'
  | 'Education'
  | 'Artificial Intelligence'
  | 'Automation'
  | 'Digital Innovation';

export interface InsightArticle {
  slug: string;
  title: string;
  category: Exclude<InsightCategory, 'All'>;
  readTime: string;
  publishedDate: string;
  featured: boolean;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Technology',
  'Website Development',
  'Graphic Design',
  'Accounting',
  'Business Development',
  'Education',
  'Artificial Intelligence',
  'Automation',
  'Digital Innovation',
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'why-modern-businesses-need-aligned-web-and-brand-systems',
    title: 'Why Growing Businesses Need Aligned Web Architecture and Visual Branding',
    category: 'Website Development',
    readTime: '5 min read',
    publishedDate: 'Editorial Guide',
    featured: true,
    excerpt:
      'When your website, visual identity, and WhatsApp conversion path speak the same language, prospects build trust before the first conversation.',
    sections: [
      {
        heading: 'Design Beyond Decoration',
        paragraphs: [
          'Too many small and mid-sized businesses treat website development and graphic design as disconnected chores—hiring one vendor for flyers, another for a website, and leaving customers to piece together who the brand really is.',
          'At EliphEdge, we treat visual branding and frontend engineering as one continuous system. Colour discipline, typography hierarchy, and clear value propositions work together to establish authority within the first five seconds of a visit.',
        ],
      },
      {
        heading: 'Engineering Clear Paths to Action',
        paragraphs: [
          'A high-performing site does not force visitors to hunt for how to reach you. Integrating structured inquiry flows alongside direct WhatsApp communication ensures interested clients can take immediate action from mobile or desktop.',
        ],
      },
    ],
    keyTakeaways: [
      'Consistent typography and colour palettes strengthen brand recall across web and social media.',
      'Mobile-first responsiveness is non-negotiable for modern service discovery.',
      'Clear calls-to-action reduce friction between interest and direct client inquiry.',
    ],
  },
  {
    slug: 'visual-hierarchy-principles-for-high-converting-social-campaigns',
    title: 'Visual Hierarchy in Commercial Flyer & Social Campaign Design',
    category: 'Graphic Design',
    readTime: '4 min read',
    publishedDate: 'Editorial Guide',
    featured: false,
    excerpt:
      'How intentional contrast, focal anchors, and clean contact footers transform busy promotional graphics into clear commercial messages.',
    sections: [
      {
        heading: 'One Dominant Focal Point Per Frame',
        paragraphs: [
          'Whether designing for a fashion house, an automotive dealership, or a major community event, clutter is the fastest way to lose viewer attention. Every graphic needs one unmistakable focal subject paired with a concise headline.',
        ],
      },
      {
        heading: 'Legibility at Mobile Feed Scale',
        paragraphs: [
          'Most audiences encounter flyers on a 6-inch smartphone screen before they ever see a printed poster. Structuring contact handles, dates, and calls-to-action in clean high-contrast bars guarantees readability even in fast-scrolling feeds.',
        ],
      },
    ],
    keyTakeaways: [
      'Limit headline ideas to one clear message per creative.',
      'Use colour contrast deliberately to separate subject, headline, and contact bar.',
      'Maintain unified motifs when producing multi-slide brand campaigns.',
    ],
  },
  {
    slug: 'financial-record-clarity-for-creative-and-digital-founders',
    title: 'Financial Record Clarity: Essential Accounting Habits for Creative Founders',
    category: 'Accounting',
    readTime: '5 min read',
    publishedDate: 'Editorial Guide',
    featured: false,
    excerpt:
      'Creative talent wins clients, but disciplined bookkeeping and cash-flow visibility keep businesses resilient and profitable.',
    sections: [
      {
        heading: 'Separating Operations from Personal Cash Flow',
        paragraphs: [
          'One of the earliest bottlenecks for growing entrepreneurs is blending project revenue with personal spending. Establishing clean charts of accounts and dedicated project expense tracking immediately clarifies true margins.',
        ],
      },
      {
        heading: 'Simple Weekly Reconciliation Beats Year-End Panic',
        paragraphs: [
          'Reviewing receivables, project costs, and recurring software subscriptions on a consistent weekly rhythm empowers founders to price services accurately and plan expansion with confidence.',
        ],
      },
    ],
    keyTakeaways: [
      'Separate business and personal accounts from day one.',
      'Track project-by-project costs to understand real profitability.',
      'Keep structured digital records for effortless monthly reviews.',
    ],
  },
  {
    slug: 'practical-ai-and-automation-workflows-for-lean-teams',
    title: 'Practical AI and Workflow Automation for Lean Service Businesses',
    category: 'Artificial Intelligence',
    readTime: '6 min read',
    publishedDate: 'Editorial Guide',
    featured: false,
    excerpt:
      'Adopting AI and automation thoughtfully means eliminating repetitive admin without sacrificing human judgment or client warmth.',
    sections: [
      {
        heading: 'Start Where Friction Is Highest',
        paragraphs: [
          'Effective automation starts by mapping where your team loses hours every week—client intake formatting, document drafting, invoice reminders, or content scheduling—rather than chasing hype.',
        ],
      },
      {
        heading: 'Human Oversight Remains the Competitive Edge',
        paragraphs: [
          'Tools accelerate research, structuring, and formatting, while human expertise safeguards accuracy, brand nuance, and genuine client trust.',
        ],
      },
    ],
    keyTakeaways: [
      'Automate structured intake and scheduling before complex edge cases.',
      'Pair AI-assisted drafting with strict editorial and factual verification.',
      'Measure success in hours saved and faster client response times.',
    ],
  },
  {
    slug: 'structured-digital-education-bridging-theory-and-practice',
    title: 'Bridging Theory and Real-World Practice in Digital Skills Education',
    category: 'Education',
    readTime: '4 min read',
    publishedDate: 'Editorial Guide',
    featured: false,
    excerpt:
      'Why project-based mentorship equips learners faster and more reliably than passive tutorial consumption.',
    sections: [
      {
        heading: 'Learning Through Tangible Deliverables',
        paragraphs: [
          'Watching hours of disconnected videos rarely translates into workplace readiness. Structured training pairs core concepts with real client-style briefs, constructive critique, and repeatable checklists.',
        ],
      },
    ],
    keyTakeaways: [
      'Focus each module on one measurable capability.',
      'Build real portfolio-grade outputs during training.',
      'Combine technical tools with business communication habits.',
    ],
  },
  {
    slug: 'building-resilient-digital-growth-roadmaps-for-startups',
    title: 'Digital Innovation & Business Development: Sequencing Your First 90 Days',
    category: 'Digital Innovation',
    readTime: '5 min read',
    publishedDate: 'Editorial Guide',
    featured: false,
    excerpt:
      'How startups can prioritize brand identity, web presence, financial hygiene, and customer channels in the right order.',
    sections: [
      {
        heading: 'Sequence Over Noise',
        paragraphs: [
          'Early-stage ventures often overspend on disconnected tactics before clarifying their core offer, brand story, and reliable contact loop. Sequencing brand clarity, responsive web architecture, and disciplined accounting creates a foundation built to scale.',
        ],
      },
    ],
    keyTakeaways: [
      'Validate positioning and visual identity before scaling paid promotion.',
      'Ensure every digital channel routes cleanly into a reliable inquiry workflow.',
      'Review operational metrics monthly to refine service offerings.',
    ],
  },
];
