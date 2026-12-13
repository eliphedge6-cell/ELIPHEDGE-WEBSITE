import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full rounded-t-[24px] sm:rounded-t-[30px] transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#063D2C]/10 shadow-[0_6px_24px_-12px_rgba(4,41,30,0.12)]'
          : 'bg-white border-b border-[#063D2C]/6'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1220px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (Single line, zero subtitle clutter) */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] rounded-lg"
          aria-label="EliphEdge Home"
        >
          <BrandMark className="w-8 h-8" variant="dark" />
          <span className="font-display text-lg font-bold tracking-tight text-[#063D2C]">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C] rounded ${
                  isActive ? 'text-[#063D2C] font-semibold' : 'text-[#4B5E57] hover:text-[#063D2C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#063D2C]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/get-started"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#063D2C] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#04291E] hover:shadow-[0_8px_20px_-6px_rgba(6,61,44,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-lg border border-[#063D2C]/15 text-[#063D2C] hover:bg-[#F6F8F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063D2C]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#063D2C]/10 bg-white"
          >
            <nav className="flex flex-col px-4 py-4 space-y-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF3F0] text-[#063D2C] font-semibold'
                        : 'text-[#31443D] hover:bg-[#F6F8F7]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-[#063D2C]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/get-started"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg bg-[#063D2C] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#04291E]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-[#063D2C]/20 bg-[#F6F8F7] px-4 py-2.5 text-sm font-medium text-[#063D2C] hover:bg-[#EEF3F0]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
