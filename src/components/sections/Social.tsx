import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { InstagramIcon } from '../ui/Icons';

export function Social() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Instagram showcase"
      className="relative bg-ivory text-ink pt-24 pb-14 md:pt-32 md:pb-20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col gap-5 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-label text-muted">
              <InstagramIcon className="h-3.5 w-3.5 text-rose" />
              Studio Journal
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light tracking-tight text-ink">
              Follow the glow{' '}
              <span className="italic text-rose">{siteConfig.instagramHandle}</span>
            </h2>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start sm:self-auto border-b border-ink/25 pb-1 text-xs uppercase tracking-label text-ink transition-colors hover:border-rose hover:text-rose"
          >
            View Instagram
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {siteConfig.social.posts.map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.url || siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View Instagram post: ${post.caption}`}
              data-cursor="view"
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.05,
                ease: EDITORIAL_EASE,
              }}
              className="group relative aspect-square overflow-hidden bg-espresso/10"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial will-change-transform group-hover:scale-[1.08]"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-espresso/60 p-4 text-center text-ivory opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100">
                <InstagramIcon className="h-5 w-5 text-rose mb-2.5" />
                <span className="line-clamp-2 text-[11px] leading-snug text-ivory/90">
                  {post.caption}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}