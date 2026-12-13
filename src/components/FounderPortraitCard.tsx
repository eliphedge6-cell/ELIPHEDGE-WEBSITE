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
      {/* Subtle Animated Decorative Shape Behind Portrait (Veridian inspired) */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -8, 0], rotate: [0, 1.5, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -left-4 w-36 h-36 rounded-full bg-[#DCE9E2] opacity-80 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 6, 0] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-6 -right-3 w-24 h-24 rounded-2xl border border-[#C6A769]/45 pointer-events-none"
      />

      {/* Architectural Portrait Container */}
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-b from-white via-[#FAFBFB] to-[#EFF4F1] border border-[#063D2C]/10 shadow-[0_24px_60px_-24px_rgba(4,41,30,0.18)] ${
          variant === 'hero'
            ? 'rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-[76px] lg:rounded-bl-[96px]'
            : 'rounded-2xl rounded-br-[64px]'
        }`}
      >
        {/* Subtle Editorial Corner Rule */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#063D2C] via-[#0C6B4E] to-[#C6A769]"
        />

        {/* Editorial Top-Right Callout (inspired by Veridian's handwritten note) */}
        {variant === 'hero' && (
          <div className="hidden sm:block absolute top-6 right-6 z-10 text-right pointer-events-none">
            <p className="font-display text-xs font-semibold tracking-wide text-[#063D2C]/80">
              Your Vision,
            </p>
            <p className="font-display text-xs font-medium text-[#8C6E33]">
              Our Precision
            </p>
          </div>
        )}

        {/* Official Founder Photograph — preserved natural features */}
        <div className="relative pt-6 px-4 sm:px-8 flex justify-center items-end">
          <SafeImage
            src={SITE_CONFIG.founderPhoto}
            alt="Adeyinka Elijah — Founder of EliphEdge"
            loading="eager"
            className="w-full max-w-[430px] h-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(4,41,30,0.14)]"
          />
        </div>

        {/* Clean Founder Caption Footer inside Portrait Frame */}
        <div className="border-t border-[#063D2C]/10 bg-white/90 backdrop-blur-sm px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold text-[#063D2C]">
              {SITE_CONFIG.founderName}
            </p>
            <p className="text-xs text-[#4B5E57]">
              Founder &amp; Digital Solutions Lead
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-[#8C6E33] whitespace-nowrap">
            EliphEdge
          </span>
        </div>
      </div>

      {/* Optional Floating Dark Emerald Stat Card (Veridian About Section Pattern) */}
      {badgeNumber && badgeLabel && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="absolute -bottom-5 left-4 sm:left-6 z-20 rounded-2xl bg-[#04291E] text-white px-5 py-4 shadow-[0_18px_38px_-12px_rgba(2,28,20,0.45)] border border-white/10 max-w-[200px]"
        >
          <p className="font-display text-2xl font-bold text-[#C6A769] tabular-nums">
            {badgeNumber}
          </p>
          <p className="mt-1 text-xs leading-snug text-[#D4E2DC]">{badgeLabel}</p>
        </motion.div>
      )}
    </div>
  );
}
