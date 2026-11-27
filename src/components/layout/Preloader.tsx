import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onCompleteRef.current();
      return;
    }

    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1750);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [prefersReducedMotion]);

  const letters = siteConfig.studioName.split('');

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        onCompleteRef.current();
      }}
    >
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.95, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso text-ivory px-6"
          aria-label="Loading portfolio"
        >
          <p className="mb-5 text-[11px] uppercase tracking-label text-rose/90">
            {siteConfig.city} · Est. 2010
          </p>

          <div className="overflow-hidden py-2">
            <h2 className="flex flex-wrap justify-center font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08 + index * 0.032,
                    ease: EDITORIAL_EASE,
                  }}
                  className={char === ' ' ? 'w-3 sm:w-5' : 'inline-block'}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="mt-8 h-px w-44 overflow-hidden bg-ivory/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.45, ease: EDITORIAL_EASE }}
              className="h-full origin-left bg-rose"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}