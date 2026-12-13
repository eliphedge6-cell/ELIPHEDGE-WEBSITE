import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { Reveal } from './MotionPrimitives';

interface ContactCtaBannerProps {
  kicker?: string;
  headline?: string;
  description?: string;
  whatsappMessage?: string;
}

export function ContactCtaBanner({
  kicker = "Let's Build Together",
  headline = 'Ready to take your brand and business to the next level?',
  description = 'Share your goals with Adeyinka Elijah and EliphEdge to explore tailored web, visual branding, accounting, or training solutions.',
  whatsappMessage,
}: ContactCtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#04291E] text-white">
      {/* Subtle Architectural Wave Motif */}
      <svg
        className="pointer-events-none absolute right-0 bottom-0 h-full w-1/2 opacity-20"
        viewBox="0 0 600 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 320C220 210 340 240 440 150C510 85 565 45 620 15"
          stroke="#C6A769"
          strokeWidth="1.2"
        />
        <path
          d="M170 320C265 230 375 255 475 170C535 115 580 80 620 55"
          stroke="#4F9A7E"
          strokeWidth="1"
        />
        <path
          d="M230 320C315 250 410 270 505 195C555 150 595 120 620 100"
          stroke="#4F9A7E"
          strokeWidth="0.9"
        />
      </svg>

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#C6A769]">
              <span className="h-[1px] w-6 bg-[#C6A769]" aria-hidden="true" />
              <span>{kicker}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              {headline}
            </h2>
            <p className="text-sm sm:text-base text-[#C2D3CD] leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#04291E] transition-all duration-200 hover:bg-[#F3ECDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769] whitespace-nowrap"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C6A769]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
