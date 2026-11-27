import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUpRight, Clock, Minus, Plus } from 'lucide-react';
import { servicesData, type ServiceItem } from '../../data/services';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';
import { ServiceDrawer } from '../ui/ServiceDrawer';

interface ServicesProps {
  onBookService: (service: ServiceItem) => void;
}

export function Services({ onBookService }: ServicesProps) {
  const isDesktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const prefersReducedMotion = usePrefersReducedMotion();

  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(servicesData[0]?.id ?? null);
  const [activeDrawerService, setActiveDrawerService] = useState<ServiceItem | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // Smooth spring coordinates + horizontal velocity tilt for desktop floating preview
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const springX = useSpring(cursorX, { stiffness: 190, damping: 24, mass: 0.55 });
  const springY = useSpring(cursorY, { stiffness: 190, damping: 24, mass: 0.55 });

  const xVelocity = useVelocity(springX);
  const smoothVelocity = useSpring(xVelocity, { stiffness: 200, damping: 30 });
  const rotate = useTransform(smoothVelocity, [-1200, 0, 1200], [-6, 0, 6]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || prefersReducedMotion) return;
    cursorX.set(event.clientX + 28);
    cursorY.set(event.clientY - 175);
  };

  const handleRowClick = (service: ServiceItem) => {
    if (isDesktop) {
      setActiveDrawerService(service);
      return;
    }
    setExpandedMobileId((prev) => (prev === service.id ? null : service.id));
  };

  const handleBookFromDrawer = (service: ServiceItem) => {
    setActiveDrawerService(null);
    onBookService(service);
  };

  return (
    <section
      id="services"
      className="relative bg-espresso text-ivory py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-8 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-7">
            <SectionLabel label="02 / SERVICES" dark className="mb-7" />
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[0.98] tracking-tight text-ivory">
              Curated beauty,{' '}
              <span className="italic text-rose">tailored</span> to every occasion.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm sm:text-[15px] leading-relaxed text-ivory/65">
              Select any service to explore full inclusions, session timing, and bespoke bridal or
              occasion details. Every booking uses exclusively authentic luxury products.
            </p>
          </div>
        </div>

        {/* Stacked editorial catalogue */}
        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredService(null)}
          className="border-t border-hairline-light"
        >
          {servicesData.map((service) => {
            const isMobileOpen = !isDesktop && expandedMobileId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => {
                  if (isDesktop) setHoveredService(service);
                }}
                className="group relative border-b border-hairline-light"
              >
                {/* Animated rose hairline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-rose transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                />

                <button
                  type="button"
                  onClick={() => handleRowClick(service)}
                  aria-expanded={!isDesktop ? isMobileOpen : undefined}
                  data-cursor="view"
                  className="grid w-full grid-cols-12 items-center gap-y-3 py-7 text-left transition-colors sm:py-9"
                >
                  {/* Number */}
                  <span className="col-span-2 sm:col-span-1 font-sans text-xs tracking-label text-ivory/45 transition-colors duration-500 group-hover:text-rose">
                    {service.number}
                  </span>

                  {/* Service name */}
                  <span className="col-span-8 sm:col-span-6 lg:col-span-5 font-serif text-2xl sm:text-4xl lg:text-[42px] font-light leading-tight tracking-tight text-ivory transition-transform duration-500 ease-editorial lg:group-hover:translate-x-3">
                    {service.title}
                  </span>

                  {/* Short description (desktop) */}
                  <span className="hidden lg:block lg:col-span-4 pr-6 text-sm leading-relaxed text-ivory/55 transition-colors duration-500 group-hover:text-ivory/85">
                    {service.shortDescription}
                  </span>

                  {/* Price + action indicator */}
                  <span className="col-span-2 sm:col-span-5 lg:col-span-2 flex items-center justify-end gap-4">
                    {siteConfig.showPrices && (
                      <span className="hidden sm:inline-block text-right">
                        <span className="block text-[10px] uppercase tracking-label text-ivory/40">
                          From
                        </span>
                        <span className="font-serif text-xl text-ivory/90">
                          {service.priceFrom}
                        </span>
                      </span>
                    )}

                    {/* Desktop arrow / Mobile plus-minus */}
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline-light text-ivory/80 transition-all duration-500 ease-editorial group-hover:border-rose group-hover:bg-rose group-hover:text-ivory">
                      {isDesktop ? (
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      ) : isMobileOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </span>
                </button>

                {/* Mobile accordion panel */}
                <AnimatePresence initial={false}>
                  {isMobileOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 pt-1 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-5 overflow-hidden bg-ivory/5">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>

                        <div className="sm:col-span-7 space-y-4">
                          <p className="text-sm leading-relaxed text-ivory/75">
                            {service.shortDescription}
                          </p>

                          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-label text-ivory/60">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-rose" />
                              {service.duration}
                            </span>
                            {siteConfig.showPrices && (
                              <span>
                                From <strong className="font-normal text-ivory">{service.priceFrom}</strong>
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setActiveDrawerService(service)}
                              className="inline-flex items-center gap-2 rounded-full border border-hairline-light px-5 py-2.5 text-[11px] uppercase tracking-label text-ivory transition-colors hover:border-rose hover:text-rose"
                            >
                              View Full Details
                            </button>
                            <button
                              type="button"
                              onClick={() => onBookService(service)}
                              className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-[11px] uppercase tracking-label text-ivory"
                            >
                              Book Service
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop cursor-following floating preview */}
      {isDesktop && !prefersReducedMotion && (
        <AnimatePresence>
          {hoveredService && (
            <motion.div
              aria-hidden="true"
              style={{ x: springX, y: springY, rotate }}
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[270px] overflow-hidden border border-ivory/20 bg-espresso shadow-2xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredService.id}
                    src={hoveredService.image}
                    alt=""
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent px-4 py-3">
                  <span className="block text-[10px] uppercase tracking-label text-rose">
                    {hoveredService.number} · {hoveredService.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Slide-over detail drawer */}
      <ServiceDrawer
        service={activeDrawerService}
        onClose={() => setActiveDrawerService(null)}
        onBook={handleBookFromDrawer}
      />
    </section>
  );
}