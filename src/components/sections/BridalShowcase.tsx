import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { gsap, ScrollTrigger } from '../../lib/animations';
import { formatCounter } from '../../lib/utils';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';

export function BridalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lastSlideRef = useRef(0);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersReducedMotion = usePrefersReducedMotion();

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(900);

  const slides = siteConfig.bridalShowcase.slides;
  const shouldPin = isDesktop && !prefersReducedMotion;

  // Measure exact horizontal travel distance so outer wrapper matches 1:1 with zero trailing gap
  useEffect(() => {
    if (!shouldPin) {
      setScrollDistance(0);
      return;
    }

    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const dist = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
      setScrollDistance(dist);
      setViewportHeight(window.innerHeight);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [shouldPin]);

  // Drive horizontal track smoothly with GSAP ScrollTrigger while CSS sticky pins the frame
  useEffect(() => {
    if (!shouldPin || !sectionRef.current || !trackRef.current || scrollDistance <= 0) {
      if (trackRef.current) {
        gsap.set(trackRef.current, { clearProps: 'transform' });
      }
      return;
    }

    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                slides.length - 1,
                Math.round(self.progress * (slides.length - 1))
              );
              if (nextIdx !== lastSlideRef.current) {
                lastSlideRef.current = nextIdx;
                setActiveSlideIndex(nextIdx);
              }
            },
          },
        }
      );

      const images = track.querySelectorAll<HTMLImageElement>('.bridal-slide-img');
      gsap.fromTo(
        images,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
          },
        }
      );
    }, section);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [shouldPin, scrollDistance, slides.length]);

  const handleMobileScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (shouldPin) return;
    const el = event.currentTarget;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    setActiveSlideIndex(Math.min(slides.length - 1, Math.round(ratio * (slides.length - 1))));
  };

  return (
    <section
      ref={sectionRef}
      aria-label={siteConfig.bridalShowcase.heading}
      style={
        shouldPin && scrollDistance > 0
          ? { height: `${viewportHeight + scrollDistance}px` }
          : undefined
      }
      className="relative bg-espresso text-ivory"
    >
      <div className="py-20 lg:py-0 lg:sticky lg:top-0 lg:h-screen lg:flex lg:items-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 md:px-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16">
          {/* Left fixed editorial column */}
          <div className="lg:col-span-4 lg:pr-4">
            <SectionLabel label={siteConfig.bridalShowcase.eyebrow} dark className="mb-7" />

            <h2 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-light leading-[0.98] tracking-tight text-ivory">
              The <span className="italic text-rose">Bridal</span> Collection
            </h2>

            <p className="mt-6 max-w-sm text-sm sm:text-[15px] leading-relaxed text-ivory/65">
              {siteConfig.bridalShowcase.description}
            </p>

            {/* Editorial progress & counter */}
            <div className="mt-10 border-t border-hairline-light pt-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-label">
                <span className="text-ivory">
                  {formatCounter(activeSlideIndex, slides.length)}
                </span>
                <span className="inline-flex items-center gap-2 text-ivory/55">
                  {shouldPin ? 'Scroll to explore' : 'Swipe to explore'}
                  <ArrowRight className="h-3.5 w-3.5 text-rose" />
                </span>
              </div>

              {shouldPin && (
                <div className="mt-4 h-px w-full overflow-hidden bg-ivory/15">
                  <div
                    ref={progressBarRef}
                    style={{ transform: 'scaleX(0)' }}
                    className="h-full w-full origin-left bg-rose will-change-transform"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right horizontal track */}
          <div
            ref={viewportRef}
            onScroll={handleMobileScroll}
            className={
              shouldPin
                ? 'lg:col-span-8 overflow-hidden'
                : 'lg:col-span-8 -mx-6 px-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            }
          >
            <div
              ref={trackRef}
              className="flex w-max gap-6 sm:gap-8 lg:gap-10 pr-6 lg:pr-12 will-change-transform"
            >
              {slides.map((slide, index) => (
                <figure
                  key={slide.id}
                  data-cursor="view"
                  className="group snap-center shrink-0 w-[78vw] sm:w-[46vw] lg:w-[340px] xl:w-[380px]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-ivory/5">
                    <img
                      src={slide.image}
                      alt={`${slide.title} — ${slide.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      className="bridal-slide-img h-full w-full scale-110 object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.14]"
                    />
                    <span className="absolute top-4 left-4 border border-ivory/25 bg-espresso/70 px-2.5 py-1 text-[10px] uppercase tracking-label text-ivory/90 backdrop-blur-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-hairline-light pb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-light text-ivory">
                        {slide.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/60">
                        {slide.subtitle}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}