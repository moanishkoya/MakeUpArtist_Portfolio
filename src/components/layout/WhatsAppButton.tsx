import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/site';

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      data-cursor="book"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-espresso px-4 py-3.5 text-ivory shadow-lg ring-1 ring-ivory/15 transition-transform duration-500 ease-editorial hover:scale-105"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" />
      </span>
      <MessageCircle className="h-4 w-4 text-ivory transition-colors group-hover:text-rose" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-label">WhatsApp</span>
    </a>
  );
}