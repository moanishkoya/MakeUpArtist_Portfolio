import { cn } from '../../lib/utils';

interface SectionLabelProps {
  label: string;
  dark?: boolean;
  className?: string;
}

export function SectionLabel({ label, dark = false, className }: SectionLabelProps) {
  return (
    <div className={cn('inline-flex items-center gap-4', className)}>
      <span
        aria-hidden="true"
        className={cn('h-px w-10', dark ? 'bg-ivory/30' : 'bg-ink/25')}
      />
      <span
        className={cn(
          'text-[11px] uppercase tracking-label font-medium',
          dark ? 'text-ivory/65' : 'text-muted'
        )}
      >
        {label}
      </span>
    </div>
  );
}