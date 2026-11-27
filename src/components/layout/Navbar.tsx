import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { InstagramIcon } from '../ui/Icons';

interface NavbarProps {
  onNavigate: (target: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 48);

    if (mobileOpen) {
      setHidden(false);
      return;
    }

    if (latest > 180 && latest > previous) {
      setHidden(true);
    } else if (latest < previous) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-editorial',
          scrolled
            ? 'bg-ivory/[0.88] backdrop-blur-md border-b border-hairline'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12 lg:px-16"
        >
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="font-serif text-2xl md:text-[26px] font-normal tracking-tight text-ink"
          >
            {siteConfig.studioName}
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="group relative py-1 text-xs uppercase tracking-label text-ink/85 transition-colors hover:text-ink"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-rose transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                />
              </a>
            ))}

            <MagneticButton
              variant="rose"
              className="px-6 py-2.5"
              onClick={() => onNavigate('#contact')}
            >
              Book Now
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-hairline p-2.5 text-ink"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-espresso text-ivory px-7 py-8"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="flex items-center justify-between border-b border-hairline-light pb-5">
              <span className="font-serif text-2xl">{siteConfig.studioName}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-full border border-hairline-light p-2.5 text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-5 py-10">
              {siteConfig.navLinks.map((link, idx) => (
                <div key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                    className="group flex items-baseline gap-4 font-serif text-5xl font-light text-ivory transition-colors hover:text-rose"
                  >
                    <span className="font-sans text-xs tracking-label text-rose/80">
                      0{idx + 1}
                    </span>
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-hairline-light pt-6">
              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/80 hover:border-rose hover:text-rose"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  aria-label="Call studio"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory/80 hover:border-rose hover:text-rose"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('#contact');
                }}
                className="rounded-full bg-rose px-6 py-3 text-xs uppercase tracking-label text-ivory"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}