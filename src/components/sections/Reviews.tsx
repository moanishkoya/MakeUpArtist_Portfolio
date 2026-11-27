import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { ratingSummary, reviewsData } from '../../data/reviews';
import { EDITORIAL_EASE } from '../../lib/animations';
import { formatCounter } from '../../lib/utils';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';

const AUTO_ADVANCE_MS = 6000;

export function Reviews() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const total = reviewsData.length;
  const activeReview = reviewsData[activeIndex];
  const isAutoPlaying = !prefersReducedMotion && !isPaused && !isHovered;

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isAutoPlaying, activeIndex]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) {
      goNext();
    } else if (info.offset.x > 50) {
      goPrev();
    }
  };

  return (
    <section
      id="reviews"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-espresso text-ivory py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: label + verified rating summary */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4 lg:border-r lg:border-hairline-light lg:pr-12">
            <div>
              <SectionLabel label="05 / REVIEWS" dark className="mb-7" />
              <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.04] tracking-tight text-ivory">
                Words from <span className="italic text-rose">brides</span> &amp; families.
              </h2>
            </div>

            <div className="border-t border-hairline-light pt-8">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-6xl font-light tracking-tight text-ivory">
                  {ratingSummary.score}
                </span>
                <div className="flex items-center gap-1 text-rose" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-rose text-rose" />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-xs uppercase tracking-label text-ivory/85">
                {ratingSummary.totalReviews}
              </p>
              <p className="mt-1 text-xs text-ivory/50">{ratingSummary.platformNote}</p>
            </div>
          </div>

          {/* Right column: fixed-height stage so auto-advance never shifts sections below */}
          <div className="flex flex-col justify-between lg:col-span-8 lg:pl-6">
            <div
              aria-live="polite"
              className="relative min-h-[340px] sm:min-h-[330px] lg:min-h-[320px] flex items-center overflow-hidden"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={activeReview.id}
                  custom={direction}
                  drag={prefersReducedMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? 32 : -32 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? -32 : 32 }
                  }
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="w-full cursor-grab active:cursor-grabbing select-none"
                >
                  <div
                    className="mb-6 flex items-center gap-1.5"
                    aria-label={`${activeReview.rating} out of 5 stars`}
                  >
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-rose text-rose" />
                    ))}
                  </div>

                  <p className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-light leading-[1.28] tracking-tight text-ivory">
                    &ldquo;{activeReview.quote}&rdquo;
                  </p>

                  <footer className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <cite className="not-italic text-sm font-medium uppercase tracking-label text-ivory">
                      {activeReview.name}
                    </cite>
                    <span aria-hidden="true" className="text-rose">
                      ·
                    </span>
                    <span className="text-xs text-ivory/55">{activeReview.event}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Carousel controls + always-mounted progress bar slot (zero hover jump) */}
            <div className="mt-10 border-t border-hairline-light pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-[11px] uppercase tracking-label text-ivory/75">
                    {formatCounter(activeIndex, total)}
                  </span>

                  <div
                    className="hidden sm:flex items-center gap-2"
                    role="tablist"
                    aria-label="Select testimonial"
                  >
                    {reviewsData.map((review, idx) => (
                      <button
                        key={review.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`View review by ${review.name}`}
                        onClick={() => {
                          setDirection(idx > activeIndex ? 1 : -1);
                          setActiveIndex(idx);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-500 ease-editorial ${
                          idx === activeIndex ? 'w-7 bg-rose' : 'w-1.5 bg-ivory/25 hover:bg-ivory/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/75 transition-colors hover:border-rose hover:text-rose"
                  >
                    {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous review"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory transition-colors hover:border-rose hover:bg-rose"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next review"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory transition-colors hover:border-rose hover:bg-rose"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`mt-5 h-px w-full overflow-hidden bg-ivory/10 transition-opacity duration-300 ${
                  isAutoPlaying ? 'opacity-100' : 'opacity-25'
                }`}
              >
                {isAutoPlaying && (
                  <motion.div
                    key={activeIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                    className="h-full origin-left bg-rose/75"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}