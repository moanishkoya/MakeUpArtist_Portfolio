import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import {
  portfolioCategories,
  portfolioData,
  type PortfolioAspect,
  type PortfolioCategory,
  type PortfolioItem,
} from '../../data/portfolio';
import { EDITORIAL_EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';
import { Lightbox } from '../ui/Lightbox';

interface PortfolioProps {
  onEnquireLook?: (item: PortfolioItem) => void;
}

const aspectClasses: Record<PortfolioAspect, string> = {
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
};

export function Portfolio({ onEnquireLook }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTablet = useMediaQuery('(min-width: 640px)');
  const prefersReducedMotion = usePrefersReducedMotion();

  const columnCount = isDesktop ? 3 : isTablet ? 2 : 1;

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return portfolioData;
    return portfolioData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Distribute items across balanced masonry columns so Framer Motion layout animations never clip
  const columns = useMemo(() => {
    const cols: PortfolioItem[][] = Array.from({ length: columnCount }, () => []);
    filteredItems.forEach((item, index) => {
      cols[index % columnCount].push(item);
    });
    return cols;
  }, [filteredItems, columnCount]);

  const activeIndex = useMemo(() => {
    if (!activeItemId) return null;
    const idx = filteredItems.findIndex((item) => item.id === activeItemId);
    return idx >= 0 ? idx : null;
  }, [activeItemId, filteredItems]);

  const handleCategorySelect = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setActiveItemId(null);
  };

  const handleEnquire = (item: PortfolioItem) => {
    setActiveItemId(null);
    onEnquireLook?.(item);
  };

  return (
    <section id="work" className="relative bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Asymmetric editorial header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <SectionLabel label="03 / WORK" className="mb-7" />
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[0.98] tracking-tight text-ink">
              Real skin, real light,{' '}
              <span className="italic text-rose">lasting</span> memories.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/70">
              Explore bridal ceremonies, evening receptions, hair artistry, and studio editorials.
              Tap any photograph to open fullscreen view—selected looks include an interactive
              before &amp; after slider.
            </p>
          </div>
        </div>

        {/* Category filter bar */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4">
          <LayoutGroup id="portfolio-filter-pills">
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-2"
            >
              {portfolioCategories.map((category) => {
                const isSelected = activeCategory === category;
                const count =
                  category === 'All'
                    ? portfolioData.length
                    : portfolioData.filter((item) => item.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategorySelect(category)}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-[11px] uppercase tracking-label transition-colors duration-300',
                      isSelected ? 'text-ivory' : 'text-ink/70 hover:text-ink'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activePortfolioPill"
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-espresso"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-baseline gap-1.5">
                      <span>{category}</span>
                      <span
                        className={cn(
                          'text-[9px]',
                          isSelected ? 'text-rose' : 'text-muted'
                        )}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p className="hidden sm:block text-[11px] uppercase tracking-label text-muted">
            Showing {String(filteredItems.length).padStart(2, '0')} Works
          </p>
        </div>

        {/* Masonry-style grid */}
        <LayoutGroup id="portfolio-masonry">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {columns.map((columnItems, colIndex) => (
              <div
                key={`col-${colIndex}`}
                className={cn(
                  'flex flex-col gap-6 lg:gap-7',
                  // Subtle editorial vertical offset on middle column for asymmetric magazine rhythm
                  colIndex === 1 && 'lg:pt-12'
                )}
              >
                <AnimatePresence mode="popLayout">
                  {columnItems.map((item) => (
                    <motion.article
                      key={item.id}
                      layout={!prefersReducedMotion}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveItemId(item.id)}
                        data-cursor="view"
                        aria-label={`Open ${item.title} (${item.category})`}
                        className="group relative block w-full overflow-hidden bg-espresso/10 text-left focus-visible:ring-2 focus-visible:ring-rose"
                      >
                        <div className={cn('relative w-full overflow-hidden', aspectClasses[item.aspect])}>
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-editorial will-change-transform group-hover:scale-105"
                          />

                          {/* Before/After indicator pill */}
                          {item.beforeImage && (
                            <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 border border-ivory/30 bg-espresso/75 px-3 py-1 text-[10px] uppercase tracking-label text-ivory backdrop-blur-sm">
                              <SlidersHorizontal className="h-3 w-3 text-rose" />
                              Before / After
                            </span>
                          )}

                          {/* Hover editorial overlay */}
                          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent p-6 opacity-100 sm:opacity-0 transition-opacity duration-500 ease-editorial sm:group-hover:opacity-100">
                            <div className="flex items-end justify-between gap-4 translate-y-0 sm:translate-y-3 transition-transform duration-500 ease-editorial sm:group-hover:translate-y-0">
                              <div>
                                <span className="block text-[10px] uppercase tracking-label text-rose">
                                  {item.category}
                                </span>
                                <h3 className="mt-1 font-serif text-2xl font-light text-ivory">
                                  {item.title}
                                </h3>
                              </div>

                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors duration-300 group-hover:border-rose group-hover:bg-rose">
                                <ArrowUpRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {/* Fullscreen Lightbox */}
      <Lightbox
        items={filteredItems}
        currentIndex={activeIndex}
        onClose={() => setActiveItemId(null)}
        onChangeIndex={(nextIdx) => {
          const nextItem = filteredItems[nextIdx];
          if (nextItem) setActiveItemId(nextItem.id);
        }}
        onEnquireLook={handleEnquire}
      />
    </section>
  );
}