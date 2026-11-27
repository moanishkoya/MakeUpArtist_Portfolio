import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/animations';
import { formatCounter } from '../../lib/utils';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { BeforeAfter } from './BeforeAfter';

interface LightboxProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onEnquireLook?: (item: PortfolioItem) => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
  onEnquireLook,
}: LightboxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const currentItem = isOpen ? items[currentIndex] : null;

  const goPrev = () => {
    if (currentIndex === null || items.length === 0) return;
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (currentIndex === null || items.length === 0) return;
    onChangeIndex((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      // Let the Before/After slider handle arrow keys when focused
      const activeRole = (document.activeElement as HTMLElement | null)?.getAttribute('role');
      if (activeRole === 'slider') return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (currentItem?.beforeImage) return;
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (currentItem?.beforeImage || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && currentIndex !== null && (
        <motion.div
          key="portfolio-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${currentItem.title}`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-espresso/95 text-ivory backdrop-blur-md"
        >
          {/* Top navigation bar */}
          <div className="flex items-center justify-between border-b border-hairline-light px-5 py-4 sm:px-10">
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-label">
              <span className="font-medium text-ivory">
                {formatCounter(currentIndex, items.length)}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-ivory/25" />
              <span className="text-rose">{currentItem.category}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory transition-colors hover:border-rose hover:text-rose"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center image / before-after stage */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16"
          >
            {/* Desktop previous button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous look"
                className="hidden md:inline-flex absolute left-6 lg:left-10 z-20 h-12 w-12 items-center justify-center rounded-full border border-hairline-light bg-espresso/60 text-ivory transition-all duration-300 ease-editorial hover:border-rose hover:bg-rose"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="relative flex max-h-[68vh] w-full max-w-4xl items-center justify-center"
              >
                {currentItem.beforeImage ? (
                  <div className="h-[58vh] sm:h-[66vh] w-full max-w-2xl border border-hairline-light">
                    <BeforeAfter
                      beforeSrc={currentItem.beforeImage}
                      afterSrc={currentItem.image}
                      alt={currentItem.title}
                    />
                  </div>
                ) : (
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="max-h-[68vh] max-w-full object-contain border border-hairline-light"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Desktop next button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next look"
                className="hidden md:inline-flex absolute right-6 lg:right-10 z-20 h-12 w-12 items-center justify-center rounded-full border border-hairline-light bg-espresso/60 text-ivory transition-all duration-300 ease-editorial hover:border-rose hover:bg-rose"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom caption & controls */}
          <div className="border-t border-hairline-light px-5 py-5 sm:px-10">
            <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-sm text-ivory/65">{currentItem.caption}</p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                {/* Mobile prev/next arrows */}
                {items.length > 1 && (
                  <div className="flex items-center gap-2 md:hidden">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous look"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next look"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {onEnquireLook && (
                  <button
                    type="button"
                    onClick={() => onEnquireLook(currentItem)}
                    className="inline-flex items-center gap-2 border-b border-rose pb-1 text-[11px] uppercase tracking-label text-ivory transition-colors hover:text-rose"
                  >
                    Book a similar look
                    <ArrowUpRight className="h-3.5 w-3.5 text-rose" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}