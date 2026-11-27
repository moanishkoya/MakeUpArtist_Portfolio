import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EDITORIAL_EASE } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  defaultOpenId?: string | null;
}

export function Accordion({ items, defaultOpenId = null }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReducedMotion = usePrefersReducedMotion();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="border-t border-hairline">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id} className="border-b border-hairline">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group flex w-full items-center justify-between gap-6 py-6 sm:py-7 text-left transition-colors"
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-sans text-[11px] tracking-label text-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl lg:text-[26px] font-light leading-snug text-ink transition-colors group-hover:text-rose">
                    {item.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline text-ink transition-all duration-500 ease-editorial group-hover:border-rose group-hover:text-rose"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-500 ease-editorial ${
                      isOpen ? 'rotate-45 text-rose' : 'rotate-0'
                    }`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 pl-9 sm:pl-12 pr-6 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}