export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  includes: string[];
  duration: string;
  priceFrom: string;
  image: string;
  eventTypeMatch: 'Bridal' | 'Engagement' | 'Party' | 'Photoshoot' | 'Lesson' | 'Other';
}

export const servicesData: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    number: '01',
    title: 'Bridal Makeup (HD & Airbrush)',
    shortDescription:
      'Luminous, sweat-resistant couture bridal artistry tailored to your ceremony lighting.',
    fullDescription:
      'Our signature bridal experience combines clinical skin preparation with weightless HD or silicone-based Airbrush layering. Designed to look effortless in person and flawless under 4K cinema lenses from muhurtham through vidaai.',
    includes: [
      'Customized skin barrier prep & hydrating under-eye treatment',
      'Choice of luxury HD or waterproof Airbrush complexion finish',
      'Custom mink/silk individual lashes & waterproof eye artistry',
      'Bridal hairstyling with extension padding & fresh floral placement',
      'Traditional Kanjeevaram / lehenga saree & double-dupatta draping',
      'Complimentary personalized bridal touch-up pouch',
    ],
    duration: '3 – 3.5 Hours',
    priceFrom: '₹22,000',
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Bridal',
  },
  {
    id: 'engagement-reception',
    number: '02',
    title: 'Engagement & Reception Makeup',
    shortDescription:
      'Modern evening glamour with sculpted dimension, soft shimmer, and statement hair.',
    fullDescription:
      'Crafted for evening stages, flash photography, and cocktail receptions. We balance soft-focus skin with either a romantic rose-gold eye or a classic winged liner paired with effortless waves or a sleek architectural bun.',
    includes: [
      'Illuminating primer & long-wear HD complexion sculpting',
      'Custom eye look (soft shimmer, halo, or classic smoked liner)',
      'Premium false lashes & brow lamination styling',
      'Contemporary hairstyling (Hollywood waves, textured bun, or sleek ponytail)',
      'Gown, lehenga, or saree draping',
    ],
    duration: '2.5 Hours',
    priceFrom: '₹15,000',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Engagement',
  },
  {
    id: 'party-event',
    number: '03',
    title: 'Party & Event Makeup',
    shortDescription:
      'Polished, radiant occasion looks for bridesmaids, sangeet nights, and milestone celebrations.',
    fullDescription:
      'Whether you are the sister of the bride or attending an intimate festive dinner, this service delivers fresh, breathable coverage and camera-ready polish without feeling heavy.',
    includes: [
      'Skin-type matched hydrating prep & medium-to-full HD coverage',
      'Soft glam eye & lip color harmony matched to your outfit',
      'Strip or individual lashes',
      'Blow-dry styling, soft curls, or classic updo',
      'Saree or dupatta pinning',
    ],
    duration: '90 Minutes',
    priceFrom: '₹5,500',
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Party',
  },
  {
    id: 'photoshoot-editorial',
    number: '04',
    title: 'Photoshoot & Editorial Makeup',
    shortDescription:
      'High-definition, studio-lit beauty for pre-wedding shoots, brand campaigns, and portraits.',
    fullDescription:
      'Built specifically for close-up macro lenses, outdoor golden-hour shoots, and studio strobes. Includes clean skin texture preservation and optional on-set look changes.',
    includes: [
      'Glass-skin or editorial matte complexion balancing for studio lighting',
      'Precision color correction & collarbone/shoulder body glow',
      'Editorial hair styling tailored to movement & wind',
      'Optional half-day on-location touch-up & second look transition',
    ],
    duration: '2 Hours (or Half-Day)',
    priceFrom: '₹8,500',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Photoshoot',
  },
  {
    id: 'hair-styling-draping',
    number: '05',
    title: 'Hair Styling & Draping',
    shortDescription:
      'Intricate bridal braids, sculptural buns, and crisp architectural saree draping.',
    fullDescription:
      'Standalone hair artistry and garment draping for brides and guests who need structural perfection that holds comfortably through hours of rituals and dancing.',
    includes: [
      'Heat-protected blow-dry prep & volume foundation',
      'Traditional poola jada, messy floral bun, or Hollywood curls',
      'Secure placement of jadai, maang tikka, and bridal veil',
      'Precision box-pleat Kanjeevaram or Banarasi saree draping',
    ],
    duration: '60 – 90 Minutes',
    priceFrom: '₹3,000',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Other',
  },
  {
    id: 'skin-prep-facials',
    number: '06',
    title: 'Skin Prep & Facials',
    shortDescription:
      'Restorative pre-wedding skin rituals designed to make makeup melt seamlessly into skin.',
    fullDescription:
      'Great makeup begins weeks before the brush touches your skin. Drawing on 15+ years of clinical beautician expertise, these gentle, barrier-safe treatments calm inflammation and boost natural luminosity.',
    includes: [
      'Detailed skin analysis & barrier sensitivity check',
      'Deep enzymatic cleanse, gentle exfoliation & steam hydration',
      'Sculpting lymphatic facial massage to depuff & lift',
      'Custom brightening mask & personalized home-care routine',
    ],
    duration: '75 Minutes',
    priceFrom: '₹3,500',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Other',
  },
  {
    id: 'makeup-masterclass',
    number: '07',
    title: 'Makeup Lessons / Masterclass (1:1)',
    shortDescription:
      'Private hands-on coaching to master your everyday glow and festive evening look.',
    fullDescription:
      'An intimate studio session tailored to your exact face shape, skin tone, and existing vanity bag. Learn brush control, shade matching, and a foolproof 15-minute routine.',
    includes: [
      'Audit of your current skincare & makeup kit',
      'Personalized shopping list matched to your budget & undertone',
      'Step-by-step practice on one side of your face with guided correction',
      'Day-to-night eye & lip transition techniques',
    ],
    duration: '3 Hours',
    priceFrom: '₹7,500',
    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Lesson',
  },
  {
    id: 'family-guest-packages',
    number: '08',
    title: 'Family & Guest Makeup Packages',
    shortDescription:
      'Coordinated, punctual styling for mothers of the bride, bridesmaids, and wedding parties.',
    fullDescription:
      'Keep your entire bridal party running smoothly on schedule. Keerthi and her senior assistant team deliver cohesive, age-appropriate elegance for mothers, sisters, and close relatives.',
    includes: [
      'Dedicated team allocation for 3 to 10+ family members',
      'Age-appropriate, creaseless hydration & soft definition for mothers',
      'Coordinated hairstyling & saree draping for the entire group',
      'On-location venue setup across Hyderabad & destination venues',
    ],
    duration: '2 – 4 Hours (Group)',
    priceFrom: '₹12,000 (Pack of 3)',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85',
    eventTypeMatch: 'Bridal',
  },
];