import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, X } from 'lucide-react';
import type { ServiceItem } from '../../data/services';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { MagneticButton } from './MagneticButton';

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (service: ServiceItem) => void;
}

export function ServiceDrawer({ service, onClose, onBook }: ServiceDrawerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[85] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/75 backdrop-blur-sm"
          />

          {/* Slide-over editorial sheet */}
          <motion.aside
            data-lenis-prevent
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: '0%' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-ivory text-ink shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5 sm:px-8">
              <span className="text-[11px] uppercase tracking-label text-muted">
                {service.number} / Service Details
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-rose hover:text-rose"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <div className="aspect-[16/10] w-full overflow-hidden bg-espresso/10">
                <motion.img
                  key={service.id}
                  src={service.image}
                  alt={service.title}
                  initial={prefersReducedMotion ? { opacity: 1 } : { scale: 1.07, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-7">
                <h3
                  id="service-drawer-title"
                  className="font-serif text-3xl sm:text-4xl font-light leading-tight tracking-tight text-ink"
                >
                  {service.title}
                </h3>

                {/* Meta strip */}
                <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-hairline py-4 text-xs uppercase tracking-label">
                  <div className="inline-flex items-center gap-2 text-ink/80">
                    <Clock className="h-3.5 w-3.5 text-rose" />
                    <span>{service.duration}</span>
                  </div>

                  {siteConfig.showPrices && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-muted">Starting at</span>
                      <span className="font-serif text-xl normal-case tracking-normal text-ink">
                        {service.priceFrom}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-6 text-[15px] leading-relaxed text-ink/80">
                  {service.fullDescription}
                </p>

                {/* Inclusions */}
                <div className="mt-8">
                  <p className="mb-4 text-[11px] uppercase tracking-label text-muted">
                    What&apos;s Included
                  </p>
                  <ul className="divide-y divide-hairline border-y border-hairline">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3.5 py-3.5 text-sm text-ink/85">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-rose/40 text-rose">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sticky bottom CTA */}
            <div className="flex flex-col gap-3 border-t border-hairline bg-ivory px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-xs text-muted">
                Pre-fills the enquiry form with this service.
              </p>
              <MagneticButton
                variant="rose"
                onClick={() => onBook(service)}
                className="w-full sm:w-auto"
              >
                Book This Service
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}