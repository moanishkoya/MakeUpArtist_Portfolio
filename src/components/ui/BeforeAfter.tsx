import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  className?: string;
}

export function BeforeAfter({ beforeSrc, afterSrc, alt, className }: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    event.stopPropagation();
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    event.stopPropagation();
    event.currentTarget.releasePointerCapture(event.pointerId);
    setIsDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      setPosition((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        'relative h-full w-full touch-none select-none overflow-hidden bg-espresso cursor-ew-resize',
        className
      )}
    >
      {/* After image (full base layer) */}
      <img
        src={afterSrc}
        alt={`${alt} — After makeup`}
        draggable={false}
        className="h-full w-full object-cover"
      />

      {/* Before image (GPU-clipped reveal layer) */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0 will-change-[clip-path]"
      >
        <img
          src={beforeSrc}
          alt={`${alt} — Before makeup`}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Editorial corner tags */}
      <span className="pointer-events-none absolute top-4 left-4 z-10 border border-ivory/25 bg-espresso/75 px-3 py-1 text-[10px] uppercase tracking-label text-ivory backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute top-4 right-4 z-10 border border-rose/50 bg-espresso/75 px-3 py-1 text-[10px] uppercase tracking-label text-ivory backdrop-blur-sm">
        After
      </span>

      {/* Vertical hairline + interactive drag handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after look"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center focus:outline-none group"
      >
        <span
          aria-hidden="true"
          className="h-full w-px bg-ivory/85 shadow-[0_0_12px_rgba(26,20,18,0.65)]"
        />
        <span
          aria-hidden="true"
          className={cn(
            'absolute flex h-11 w-11 items-center justify-center rounded-full border border-ivory/70 bg-espresso/90 text-ivory shadow-xl backdrop-blur-sm transition-transform duration-300 ease-editorial group-focus-visible:ring-2 group-focus-visible:ring-rose',
            isDragging ? 'scale-110 border-rose' : 'group-hover:scale-105'
          )}
        >
          <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
          <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
        </span>
      </div>

      {/* Subtle drag hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-ivory/20 bg-espresso/70 px-3.5 py-1 text-[10px] uppercase tracking-label text-ivory/85 backdrop-blur-sm">
        Drag to compare
      </div>
    </div>
  );
}