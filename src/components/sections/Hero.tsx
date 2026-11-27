import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { siteConfig, type StatItem } from '../../data/site';
import { EDITORIAL_EASE, gsap } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroProps {
  ready: boolean;
  onNavigate: (target: string) => void;
}

function CountUpStat({ stat, ready }: { stat: StatItem; ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const formattedFinal = stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value);
  const formattedZero = stat.decimals ? (0).toFixed(stat.decimals) : '0';

  const [display, setDisplay] = useState(prefersReducedMotion ? formattedFinal : formattedZero);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(formattedFinal);
      return;
    }
    if (!inView || !ready) return;

    const controls = animate(0, stat.value, {
      duration: 1.8,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        setDisplay(stat.decimals ? latest.toFixed(stat.decimals) : String(Math.round(latest)));
      },
    });
    return () => controls.stop();
  }, [inView, ready, prefersReducedMotion, stat.decimals, stat.value, formattedFinal]);

  return (
    <div ref={ref} className="space-y-1">
      <p className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-ink">
        {display}
        <span className="text-rose">{stat.suffix}</span>
      </p>
      <p className="text-[11px] uppercase tracking-label text-muted">{stat.label}</p>
    </div>
  );
}

export function Hero({ ready, onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const floatTopRef = useRef<HTMLDivElement>(null);
  const floatBottomRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mainImageRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(floatTopRef.current, {
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(floatBottomRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-ivory pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Editorial typography column */}
          <div className="relative z-10 lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="mb-7 inline-flex items-center gap-3 text-[11px] uppercase tracking-label text-muted"
            >
              <span className="h-px w-8 bg-rose" aria-hidden="true" />
              {siteConfig.hero.eyebrow}
            </motion.p>

            <h1 className="font-serif text-[clamp(3.6rem,9.2vw,8.75rem)] font-light leading-[0.9] tracking-[-0.03em] text-ink">
              {siteConfig.hero.headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: '110%', opacity: 0 }}
                    animate={ready ? { y: '0%', opacity: 1 } : {}}
                    transition={{
                      duration: 1.05,
                      delay: 0.1 + index * 0.12,
                      ease: EDITORIAL_EASE,
                    }}
                    className={
                      index === siteConfig.hero.accentWordIndex
                        ? 'block italic text-rose pl-6 sm:pl-14'
                        : 'block'
                    }
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-8 max-w-md text-[15px] sm:text-base leading-relaxed text-ink/75"
            >
              {siteConfig.hero.subtext}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.58, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <MagneticButton variant="rose" onClick={() => onNavigate('#contact')}>
                {siteConfig.hero.primaryCta}
              </MagneticButton>

              <button
                type="button"
                onClick={() => onNavigate('#work')}
                className="group inline-flex items-center gap-2.5 border-b border-ink/25 pb-1.5 text-xs uppercase tracking-label text-ink transition-colors hover:border-rose hover:text-rose"
              >
                {siteConfig.hero.secondaryCta}
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-y-1" />
              </button>
            </motion.div>
          </div>

          {/* Asymmetric arch portrait + floating parallax detail frames */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[460px] lg:max-w-none">
              {/* Rotating circular typography seal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-6 -top-8 z-20 hidden sm:block h-32 w-32"
              >
                <motion.svg
                  viewBox="0 0 120 120"
                  className="h-full w-full text-ink/70"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                >
                  <defs>
                    <path
                      id="hero-badge-circle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="fill-current text-[9.5px] uppercase tracking-[0.25em]">
                    <textPath href="#hero-badge-circle">
                      {siteConfig.hero.rotatingBadgeText}
                    </textPath>
                  </text>
                </motion.svg>
              </div>

              {/* Primary arch-masked portrait */}
              <div
                ref={mainImageRef}
                data-cursor="view"
                className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[240px] bg-espresso/10"
              >
                <motion.img
                  src={siteConfig.hero.mainPortrait.src}
                  alt={siteConfig.hero.mainPortrait.alt}
                  fetchPriority="high"
                  decoding="async"
                  initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 1.12, opacity: 0 }}
                  animate={ready ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.3, delay: 0.2, ease: EDITORIAL_EASE }}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating top-right detail */}
              <div
                ref={floatTopRef}
                className="hidden sm:block absolute -right-6 top-16 z-20 w-32 md:w-36 overflow-hidden border border-ivory bg-ivory p-1.5 shadow-xl"
              >
                <img
                  src={siteConfig.hero.floatingTopRight.src}
                  alt={siteConfig.hero.floatingTopRight.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              {/* Floating bottom-left detail */}
              <div
                ref={floatBottomRef}
                className="hidden sm:block absolute -left-10 bottom-10 z-20 w-36 md:w-44 overflow-hidden border border-ivory bg-ivory p-1.5 shadow-xl"
              >
                <img
                  src={siteConfig.hero.floatingBottomLeft.src}
                  alt={siteConfig.hero.floatingBottomLeft.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="mt-16 md:mt-24 grid grid-cols-3 gap-6 border-t border-hairline pt-8 sm:gap-12">
          {siteConfig.stats.map((stat) => (
            <CountUpStat key={stat.label} stat={stat} ready={ready} />
          ))}
        </div>
      </div>
    </section>
  );
}