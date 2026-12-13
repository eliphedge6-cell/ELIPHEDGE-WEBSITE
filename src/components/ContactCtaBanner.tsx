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
    <section className="relative overflow-hidden bg-[#262749] text-white">
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase text-[#FBBF24]">
              <span className="h-[1.5px] w-6 bg-[#FBBF24]" aria-hidden="true" />
              <span>{kicker}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              {headline}
            </h2>
            <p className="text-sm sm:text-base text-[#C4C7DB] leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#F97316] to-[#F59E0B] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
