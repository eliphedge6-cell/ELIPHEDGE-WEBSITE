import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EliphEdge on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#063D2C] text-white px-3.5 py-3 sm:px-4 sm:py-3 shadow-[0_10px_28px_-6px_rgba(4,41,30,0.5)] border border-[#C6A769]/40 transition-transform duration-200 hover:scale-105 hover:bg-[#04291E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
    >
      <MessageCircle className="w-5 h-5 text-[#C6A769]" aria-hidden="true" />
      <span className="hidden md:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp EliphEdge
      </span>
    </a>
  );
}
