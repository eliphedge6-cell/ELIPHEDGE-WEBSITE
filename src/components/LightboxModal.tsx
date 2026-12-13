import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxImageItem {
  src: string;
  caption: string;
}

interface LightboxModalProps {
  isOpen: boolean;
  images: LightboxImageItem[];
  currentIndex: number;
  title: string;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  isOpen,
  images,
  currentIndex,
  title,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        onNavigate((currentIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  const currentItem = images[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#021C14]/92 backdrop-blur-sm p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex - 1 + images.length) % images.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex + 1) % images.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A769]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[78vh] w-full flex items-center justify-center overflow-hidden rounded-xl bg-black/30">
              <SafeImage
                src={currentItem.src}
                alt={`${title} — ${currentItem.caption}`}
                loading="eager"
                className="max-h-[78vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="text-center text-white space-y-1 max-w-2xl px-2">
              <p className="font-display text-sm sm:text-base font-semibold">{title}</p>
              <p className="text-xs sm:text-sm text-[#C2D3CD]">{currentItem.caption}</p>
              {images.length > 1 && (
                <p className="text-xs font-mono tabular-nums text-[#C6A769]">
                  {currentIndex + 1} / {images.length}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
