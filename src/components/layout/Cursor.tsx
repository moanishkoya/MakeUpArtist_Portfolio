import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery';

type CursorMode = 'default' | 'view' | 'book';

export function Cursor() {
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.35 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      const cursorType = tagged?.dataset.cursor;
      if (cursorType === 'view' || cursorType === 'book') {
        setMode(cursorType);
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, prefersReducedMotion, rawX, rawY, visible]);

  if (!isFinePointer || prefersReducedMotion) return null;

  const isExpanded = mode !== 'default';

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      animate={{
        opacity: visible ? 1 : 0,
        width: isExpanded ? 76 : 12,
        height: isExpanded ? 76 : 12,
        marginLeft: isExpanded ? -38 : -6,
        marginTop: isExpanded ? -38 : -6,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[95] hidden md:flex items-center justify-center rounded-full border border-rose/80 bg-espresso/85 text-ivory backdrop-blur-sm"
    >
      {isExpanded && (
        <span className="text-[10px] uppercase tracking-label font-medium">
          {mode === 'view' ? 'View' : 'Book'}
        </span>
      )}
    </motion.div>
  );
}