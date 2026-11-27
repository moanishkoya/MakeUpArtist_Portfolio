import { useEffect, useRef } from 'react';
import { siteConfig } from '../../data/site';
import { gsap } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const insetImageRef = useRef<HTMLDivElement>(null);
  const wordsContainerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (insetImageRef.current) {
        gsap.fromTo(
          insetImageRef.current,
          { y: 36 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (wordsContainerRef.current) {
        const words = wordsContainerRef.current.querySelectorAll('.about-word');
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: wordsContainerRef.current,
              start: 'top 80%',
              end: 'bottom 52%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const leadWords = siteConfig.about.leadParagraph.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-ivory py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric overlapping portraits */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-espresso/10">
              <img
                src={siteConfig.about.mainImage.src}
                alt={siteConfig.about.mainImage.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={insetImageRef}
              className="relative mt-6 w-2/3 ml-auto sm:absolute sm:-right-8 sm:-bottom-12 sm:mt-0 sm:w-52 md:w-60 border border-ivory bg-ivory p-2 shadow-xl"
            >
              <img
                src={siteConfig.about.insetImage.src}
                alt={siteConfig.about.insetImage.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          {/* Story + scroll-scrubbed highlight reveal */}
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel label={siteConfig.about.label} className="mb-8" />

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-tight text-ink">
              {siteConfig.about.heading}
            </h2>

            <p
              ref={wordsContainerRef}
              className="mt-10 font-serif text-2xl sm:text-3xl font-light leading-snug text-ink"
            >
              {leadWords.map((word, idx) => (
                <span key={idx} className="about-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>

            <p className="mt-7 text-[15px] sm:text-base leading-relaxed text-ink/75">
              {siteConfig.about.secondaryParagraph}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-rose" aria-hidden="true" />
              <span className="font-serif italic text-3xl text-rose">
                {siteConfig.about.signature}
              </span>
            </div>

            {/* Editorial highlights */}
            <div className="mt-12 divide-y divide-hairline border-y border-hairline">
              {siteConfig.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-5 text-xs uppercase tracking-label font-medium text-ink">
                    {item.label}
                  </span>
                  <span className="sm:col-span-7 text-sm text-muted">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}