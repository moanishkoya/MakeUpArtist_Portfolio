export type PortfolioCategory = 'All' | 'Bridal' | 'Party' | 'Editorial' | 'Everyday' | 'Hair';
export type PortfolioAspect = 'portrait' | 'square' | 'landscape';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  aspect: PortfolioAspect;
  caption: string;
  beforeImage?: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  'All',
  'Bridal',
  'Party',
  'Editorial',
  'Everyday',
  'Hair',
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'work-01',
    title: 'Kanjeevaram Dawn Bride',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85',
    beforeImage:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80',
    aspect: 'portrait',
    caption: 'Luminous HD bridal skin with warm rose-gold lids and antique temple gold jewelry.',
  },
  {
    id: 'work-02',
    title: 'Glass Skin Studio Study',
    category: 'Editorial',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Barely-there editorial complexion work under soft directional studio light.',
  },
  {
    id: 'work-03',
    title: 'Mogra & Gold Chignon',
    category: 'Hair',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Hand-sculpted low bridal bun framed with fresh jasmine buds and heirloom hairpins.',
  },
  {
    id: 'work-04',
    title: 'Candlelit Reception Glam',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    beforeImage:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    aspect: 'landscape',
    caption: 'Softly smoked espresso wing and satin terracotta lip for an evening reception.',
  },
  {
    id: 'work-05',
    title: 'Cocktail Hour Rose Shimmer',
    category: 'Party',
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Champagne-rose lid wash and brushed brows for a bridesmaids soirée.',
  },
  {
    id: 'work-06',
    title: 'Sunlit Linen & Dew',
    category: 'Everyday',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Effortless daytime skin tint, cream blush, and feathered brows.',
  },
  {
    id: 'work-07',
    title: 'Royal Crimson & Gold',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Airbrush bridal finish designed to stay pristine through a 6-hour traditional ceremony.',
  },
  {
    id: 'work-08',
    title: 'Velvet Editorial Monochrome',
    category: 'Editorial',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
    beforeImage:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    aspect: 'portrait',
    caption: 'Sculpted matte contour and velvet berry lip for an autumn fashion lookbook.',
  },
  {
    id: 'work-09',
    title: 'Cascading Sangeet Waves',
    category: 'Hair',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Humidity-proof glossy Hollywood waves with soft side volume.',
  },
  {
    id: 'work-10',
    title: 'Mehendi Courtyard Radiance',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    aspect: 'landscape',
    caption: 'Warm bronzed glow and fluttery individual lashes for a sunlit afternoon mehendi.',
  },
  {
    id: 'work-11',
    title: 'Festive Silk & Kohl',
    category: 'Party',
    image:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Tightlined kohl eyes paired with warm peach-nude lips for a family celebration.',
  },
  {
    id: 'work-12',
    title: 'Soft Focus Portrait',
    category: 'Everyday',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Clean grooming and natural skin balancing for corporate and family portraits.',
  },
  {
    id: 'work-13',
    title: 'Nocturne Couture Bride',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Editorial bridal glamour blending classic Indian ornament with modern clean skin.',
  },
  {
    id: 'work-14',
    title: 'Bronze Chiaroscuro',
    category: 'Editorial',
    image:
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=900&q=85',
    aspect: 'landscape',
    caption: 'High-fashion metallic bronze pigment and wet-look highlighter.',
  },
  {
    id: 'work-15',
    title: 'Traditional Poola Jada',
    category: 'Hair',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Intricate floral braid work engineered for balanced weight and all-day comfort.',
  },
  {
    id: 'work-16',
    title: 'Engagement Pastel Dream',
    category: 'Party',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Soft mauve-pink monochrome tones harmonizing with pastel organza.',
  },
  {
    id: 'work-17',
    title: 'Morning Espresso & Silk',
    category: 'Everyday',
    image:
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=85',
    aspect: 'portrait',
    caption: 'Subtle under-eye brightening, hydrated lips, and brushed-up brows.',
  },
  {
    id: 'work-18',
    title: 'Gilded Veil Finale',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85',
    aspect: 'square',
    caption: 'Pre-ceremony skin prep and luminous final veil setting.',
  },
];