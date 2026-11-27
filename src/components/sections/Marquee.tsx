import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { siteConfig } from '../../data/site';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export function Marquee() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityBoost = useTransform(smoothVelocity, [-2000, 0, 2000], [3.2, 0, 3.2]);
  const directionRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const baseSpeed = 0.0022;
    const extra = Math.abs(velocityBoost.get()) * 0.0018;
    let next = baseX.get() + directionRef.current * (baseSpeed + extra) * delta;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {siteConfig.marqueeItems.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center gap-10">
          <span className="text-stroke-ink font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-tight">
            {item}
          </span>
          <span aria-hidden="true" className="h-px w-10 bg-rose/60" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Specialties marquee"
      className="overflow-hidden border-y border-hairline bg-ivory py-8 md:py-11 select-none"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { x }}
        className="flex w-max will-change-transform"
      >
        {renderTrack('a')}
        {renderTrack('b')}
      </motion.div>
    </section>
  );
}