export interface StatItem {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  artistName: string;
  studioName: string;
  city: string;
  serviceAreas: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  workingHours: string;
  mapEmbedUrl: string;
  formspreeEndpoint: string;
  showPrices: boolean;
  navLinks: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    accentWordIndex: 1;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    rotatingBadgeText: string;
    mainPortrait: {
      src: string;
      alt: string;
    };
    floatingTopRight: {
      src: string;
      alt: string;
    };
    floatingBottomLeft: {
      src: string;
      alt: string;
    };
  };
  stats: StatItem[];
  marqueeItems: string[];
  about: {
    label: string;
    heading: string;
    leadParagraph: string;
    secondaryParagraph: string;
    signature: string;
    mainImage: {
      src: string;
      alt: string;
    };
    insetImage: {
      src: string;
      alt: string;
    };
    highlights: Array<{
      label: string;
      detail: string;
    }>;
  };
  bridalShowcase: {
    eyebrow: string;
    heading: string;
    description: string;
    slides: Array<{
      id: string;
      title: string;
      subtitle: string;
      image: string;
    }>;
  };
  process: {
    label: string;
    heading: string;
    steps: ProcessStep[];
  };
  social: {
    title: string;
    posts: Array<{
      id: string;
      image: string;
      caption: string;
      url: string;
    }>;
  };
  contact: {
    label: string;
    headingPrefix: string;
    headingAccent: string;
    subheading: string;
  };
}

export const siteConfig: SiteConfig = {
  artistName: 'Keerthi',
  studioName: 'Keerthi Makeovers',
  city: 'Hyderabad',
  serviceAreas: 'Hyderabad, Secunderabad & Destination Weddings Across India',
  phoneDisplay: '+91 98490 00000',
  phoneRaw: '+918121128803',
  whatsappNumber: '918121128803',
  whatsappDefaultMessage:
    'Hello Keerthi! I visited your portfolio and would love to enquire about makeup availability for my upcoming event.',
  email: 'blisskeerthi@gmail.com',
  instagramHandle: '@keerthimakeovers',
  instagramUrl: 'https://www.instagram.com/keerthi__makeovers?cnvx=MWl0Y3J0bWt6OGttcw==',
  workingHours: 'Tue – Sun · 9:00 AM – 8:00 PM (Early Bridal Calls on Request)',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=78.4700%2C17.4800%2C78.5250%2C17.5200&layer=mapnik',
  // Replace with your Formspree endpoint (e.g., https://formspree.io/f/yourFormId)
  formspreeEndpoint: 'https://formspree.io/f/placeholder',
  showPrices: true,
  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'MAKEUP ARTIST & BEAUTICIAN · HYDERABAD',
    headlineLines: ['Beauty,', 'beautifully', 'done.'],
    accentWordIndex: 1,
    subtext:
      'Over 15 years of crafting timeless looks for brides, families and every occasion that deserves to be remembered.',
    primaryCta: 'Book Your Look',
    secondaryCta: 'View Portfolio',
    rotatingBadgeText: 'BRIDAL • PARTY • EDITORIAL • ',
    mainPortrait: {
      src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=85',
      alt: 'Luminous bridal portrait with warm rose-gold tones and traditional jewelry',
    },
    floatingTopRight: {
      src: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
      alt: 'Close-up of luxury cosmetic brushes and warm neutral eyeshadow palette',
    },
    floatingBottomLeft: {
      src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      alt: 'Soft luminous skin finish and delicate bridal hair styling detail',
    },
  },
  stats: [
    { value: 15, suffix: '+', label: 'Years of Artistry' },
    { value: 1200, suffix: '+', label: 'Brides & Clients' },
    { value: 5.0, suffix: '', decimals: 1, label: 'Client Rating' },
  ],
  marqueeItems: [
    'Bridal Makeup',
    'Party Glam',
    'Editorial',
    'Hair Styling',
    'Skin Prep',
  ],
  about: {
    label: '01 / ABOUT',
    heading: 'Fifteen years of quiet confidence, luminous skin, and unhurried craft.',
    leadParagraph:
      'Every face tells a story. For more than fifteen years, my work has been about listening to yours and bringing it to life with skill, patience and a little bit of magic.',
    secondaryParagraph:
      'Trained across classical beauty therapy, HD airbrush artistry, and editorial skin work, I believe makeup should never mask who you are. Whether you are stepping into a silk saree at dawn or walking into an evening reception under warm lights, every brushstroke is tailored to your undertone, lighting, and comfort.',
    signature: 'Keerthi',
    mainImage: {
      src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=85',
      alt: 'Editorial beauty portrait showcasing luminous complexion and sculpted brow work',
    },
    insetImage: {
      src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=650&q=80',
      alt: 'Curated luxury skincare and makeup vanity setup',
    },
    highlights: [
      {
        label: '15+ Years Experience',
        detail: 'Trusted across weddings, receptions, and editorial shoots since 2010',
      },
      {
        label: 'Certified Cosmetologist',
        detail: 'Advanced training in HD, Airbrush, Bridal Styling & Clinical Skin Prep',
      },
      {
        label: 'Luxury Kit Only',
        detail: 'MAC, NARS, Charlotte Tilbury, Bobbi Brown, Huda Beauty & Estée Lauder',
      },
    ],
  },
  bridalShowcase: {
    eyebrow: 'FEATURED COLLECTION',
    heading: 'The Bridal Collection',
    description:
      'From dawn muhurtham ceremonies in Kanjeevaram silk to candlelit receptions, each bridal look is engineered to stay weightless and radiant for 14+ hours.',
    slides: [
      {
        id: 'bridal-1',
        title: 'Dawn Muhurtham',
        subtitle: 'Dewy temple-gold radiance & classical jasmine braid',
        image:
          'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=950&q=85',
      },
      {
        id: 'bridal-2',
        title: 'Velvet Reception',
        subtitle: 'Smoked espresso liner, sculpted cheekbones & satin rose lip',
        image:
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=950&q=85',
      },
      {
        id: 'bridal-3',
        title: 'Mehendi Sunlit Glow',
        subtitle: 'Breathable second-skin tint with soft bronzed shimmer',
        image:
          'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=950&q=85',
      },
      {
        id: 'bridal-4',
        title: 'Sangeet Nocturne',
        subtitle: 'Kohl-rimmed drama paired with Hollywood waves',
        image:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=950&q=85',
      },
      {
        id: 'bridal-5',
        title: 'Intimate Pheras',
        subtitle: 'Soft-focus airbrush finish built for tears, hugs, and flash photography',
        image:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=950&q=85',
      },
    ],
  },
  process: {
    label: '04 / PROCESS',
    heading: 'From first conversation to final veil pin.',
    steps: [
      {
        number: '01',
        title: 'Consultation',
        description:
          'We discuss your outfits, jewelry, venue lighting, and skin history so every detail aligns long before the event date.',
      },
      {
        number: '02',
        title: 'Skin Prep & Trial',
        description:
          'A personalized pre-event skincare roadmap paired with an optional trial session to test undertones, lashes, and hair architecture.',
      },
      {
        number: '03',
        title: 'The Big Day',
        description:
          'Calm, punctual on-venue arrival with sanitized luxury tools, unhurried complexion layering, hair styling, and crisp saree or dupatta draping.',
      },
      {
        number: '04',
        title: 'Touch-up Kit',
        description:
          'You leave the chair with a custom mini touch-up pouch—blotting papers, lip shade sample, and pins—to stay camera-ready till the last dance.',
      },
    ],
  },
  social: {
    title: 'Follow the glow @keerthi__makeovers',
    posts: [
      {
        id: 'ig-1',
        image:
          'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
        caption: 'Golden hour bridal portraits in Hyderabad',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
      {
        id: 'ig-2',
        image:
          'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80',
        caption: 'Soft rose-gold shimmer for an intimate engagement',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
      {
        id: 'ig-3',
        image:
          'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
        caption: 'Textured low bun adorned with fresh mogra buds',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
      {
        id: 'ig-4',
        image:
          'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',
        caption: 'Editorial glass-skin study in natural window light',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
      {
        id: 'ig-5',
        image:
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
        caption: 'Inside the bridal kit: warm neutral pigments',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
      {
        id: 'ig-6',
        image:
          'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80',
        caption: 'Pre-bridal radiance facial & lymphatic massage',
        url: 'https://www.instagram.com/keerthi__makeovers/',
      },
    ],
  },
  contact: {
    label: '06 / CONTACT',
    headingPrefix: "Let's create your ",
    headingAccent: 'look.',
    subheading:
      'Share your event date, venue, and the mood you envision. Expect a personal reply within a few hours.',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}