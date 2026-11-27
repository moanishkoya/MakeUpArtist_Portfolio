import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { InstagramIcon } from '../ui/Icons';

interface FooterProps {
  onNavigate: (target: string | number) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory pt-20 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-10 border-t border-hairline-light pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-label text-rose mb-4">
              {siteConfig.city} · Luxury Beauty Studio
            </p>
            <p className="max-w-sm text-sm text-ivory/70 leading-relaxed">
              {siteConfig.hero.subtext}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-label text-ivory/45 mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-ivory/80 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-label text-ivory/45 mb-4">Connect</p>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/80 transition-colors hover:border-rose hover:text-rose"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  aria-label="Phone"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/80 transition-colors hover:border-rose hover:text-rose"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/80 transition-colors hover:border-rose hover:text-rose"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate(0)}
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-label text-ivory/75 transition-colors hover:text-rose"
              >
                Back to top
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline-light transition-transform duration-500 ease-editorial group-hover:-translate-y-1 group-hover:border-rose">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-hairline-light py-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {siteConfig.studioName}. All rights reserved.
          </span>
          <span>{siteConfig.serviceAreas}</span>
        </div>
      </div>

      {/* Oversized partially cropped editorial wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EDITORIAL_EASE }}
        aria-hidden="true"
        className="select-none overflow-hidden pt-2"
      >
        <p className="whitespace-nowrap text-center font-serif text-[13.5vw] font-light leading-[0.76] tracking-[-0.03em] text-ivory/10 translate-y-[16%]">
          {siteConfig.studioName}
        </p>
      </motion.div>
    </footer>
  );
}