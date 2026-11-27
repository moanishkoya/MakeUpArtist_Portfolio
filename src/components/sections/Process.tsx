import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE, gsap } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !lineFillRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );

      const dots = timelineRef.current?.querySelectorAll<HTMLElement>('.process-node');
      dots?.forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.75, backgroundColor: '#F6F1EA', borderColor: 'rgba(31,26,23,0.25)' },
          {
            scale: 1,
            backgroundColor: '#B76E79',
            borderColor: '#B76E79',
            duration: 0.4,
            scrollTrigger: {
              trigger: dot,
              start: 'top 68%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-ivory text-ink py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Sticky left editorial header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionLabel label={siteConfig.process.label} className="mb-7" />

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.02] tracking-tight text-ink">
                From first conversation to{' '}
                <span className="italic text-rose">final veil pin.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm sm:text-[15px] leading-relaxed text-ink/70">
                Every booking follows a calm, unhurried four-stage ritual designed to remove
                wedding-morning stress and leave you completely present.
              </p>

              <div className="mt-10 hidden lg:flex items-center gap-4 border-t border-hairline pt-6 text-[11px] uppercase tracking-label text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
                <span>Four considered stages · Zero rush</span>
              </div>
            </div>
          </div>

          {/* Right vertical scroll-drawn timeline */}
          <div ref={timelineRef} className="relative lg:col-span-6 lg:col-start-7 pl-8 sm:pl-12">
            {/* Static background hairline */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] sm:left-[9px] w-px bg-hairline"
            />

            {/* Animated scroll-drawn rose line */}
            <div
              ref={lineFillRef}
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] sm:left-[9px] w-px origin-top bg-rose will-change-transform"
              style={prefersReducedMotion ? { transform: 'scaleY(1)' } : undefined}
            />

            <ol className="space-y-14 sm:space-y-20">
              {siteConfig.process.steps.map((step, index) => (
                <motion.li
                  key={step.number}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.85,
                    delay: index * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="relative border-b border-hairline pb-12 last:border-b-0 last:pb-0"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="process-node absolute -left-8 sm:-left-12 top-1.5 h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] rounded-full border border-rose bg-rose"
                  />

                  <span className="block font-sans text-[11px] uppercase tracking-label text-rose">
                    Step {step.number}
                  </span>

                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-tight text-ink">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/75">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}