import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/utils';

interface RevealTextProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function RevealText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.1,
  immediate = false,
}: RevealTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <span className={cn('block', className)}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn('block will-change-transform', lineClassName)}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { y: '110%', opacity: 0 }}
            animate={immediate ? { y: '0%', opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.95,
              delay: delay + idx * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}