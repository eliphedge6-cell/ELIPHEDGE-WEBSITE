import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface FounderPortraitCardProps {
  variant?: 'hero' | 'about';
  badgeNumber?: string;
  badgeLabel?: string;
}

export function FounderPortraitCard({
  variant = 'hero',
  badgeNumber,
  badgeLabel,
}: FounderPortraitCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full h-full flex items-end justify-center">
      {/* Warm Amber Decorative Accent */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -left-4 w-36 h-36 rounded-full bg-[#FDE8C8] opacity-85 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-6 -right-3 w-24 h-24 rounded-2xl border border-[#F59E0B]/45 pointer-events-none"
      />

      {/* Architectural Portrait Container */}
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-b from-[#FFF9F2] via-white to-[#FDEBD3]/50 border border-slate-200/80 shadow-[0_24px_60px_-24px_rgba(30,34,53,0.18)] ${
          variant === 'hero'
            ? 'rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-[76px]'
            : 'rounded-2xl rounded-br-[64px]'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] via-[#F59E0B] to-[#262749]"
        />

        {/* Official Transparent Cutout Photograph — Adeyinka Elijah */}
        <div className="relative pt-6 px-4 sm:px-8 flex justify-center items-end">
          <div
            aria-hidden="true"
            className="absolute bottom-0 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#F97316]/85 via-[#F59E0B]/85 to-[#FCD34D]/85"
          />
          <SafeImage
            src={SITE_CONFIG.founderPhoto}
            alt="Adeyinka Elijah — Founder of EliphEdge"
            loading="eager"
            className="relative z-10 w-full max-w-[380px] h-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(30,34,53,0.18)]"
          />
        </div>

        <div className="relative z-10 border-t border-slate-200/80 bg-white/95 backdrop-blur-sm px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold text-[#1E2235]">
              {SITE_CONFIG.founderName}
            </p>
            <p className="text-xs text-[#5E6577]">
              Founder &amp; Digital Solutions Lead
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-[#F97316] whitespace-nowrap">
            EliphEdge
          </span>
        </div>
      </div>

      {badgeNumber && badgeLabel && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="absolute -bottom-5 left-4 sm:left-6 z-20 rounded-2xl bg-[#262749] text-white px-5 py-4 shadow-[0_18px_38px_-12px_rgba(30,34,53,0.45)] border border-white/10 max-w-[210px]"
        >
          <p className="font-display text-xl font-bold text-[#FBBF24] tabular-nums">
            {badgeNumber}
          </p>
          <p className="mt-1 text-xs leading-snug text-[#C4C7DB]">{badgeLabel}</p>
        </motion.div>
      )}
    </div>
  );
}
