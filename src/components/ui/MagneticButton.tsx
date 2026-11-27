import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '../../lib/utils';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'rose' | 'ink' | 'outline' | 'ivory';
  cursorLabel?: 'book' | 'view';
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  target,
  rel,
  variant = 'rose',
  cursorLabel = 'book',
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.28;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses = {
    rose: 'bg-rose text-ivory border border-rose hover:text-ivory',
    ink: 'bg-ink text-ivory border border-ink hover:text-ivory',
    ivory: 'bg-ivory text-ink border border-ivory hover:text-ivory',
    outline: 'bg-transparent text-ink border border-ink/30 hover:border-ink hover:text-ivory',
  }[variant];

  const fillBg = variant === 'rose' ? 'bg-espresso' : 'bg-rose';

  const baseClasses = cn(
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-xs uppercase tracking-label font-medium transition-colors duration-500 ease-editorial disabled:opacity-50',
    variantClasses,
    className
  );

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-editorial group-hover:translate-y-0',
          fillBg
        )}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      data-cursor={cursorLabel}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}