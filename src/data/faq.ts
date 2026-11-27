export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I book for my wedding or event?',
    answer:
      'For peak wedding dates (November–February and April–May), we recommend reserving your date 3 to 6 months in advance. For engagements, parties, and shoots, 2 to 4 weeks notice is usually sufficient depending on availability.',
  },
  {
    id: 'faq-2',
    question: 'Do you travel to my wedding venue or destination outside Hyderabad?',
    answer:
      'Yes. We regularly travel on-location across Hyderabad and Secunderabad, as well as destination weddings across India. Travel and accommodation logistics are shared transparently in your custom quote.',
  },
  {
    id: 'faq-3',
    question: 'Can I book a bridal trial session before finalizing?',
    answer:
      'Absolutely. Bridal trials are hosted at our studio by appointment so we can test foundation undertones, eye depth, lashes, and hair styling against your outfit swatches before your wedding day.',
  },
  {
    id: 'faq-4',
    question: 'Which makeup and skincare brands are in your kit?',
    answer:
      'We work exclusively with authentic, dermatologist-tested luxury and pro-artistry labels including MAC, NARS, Charlotte Tilbury, Bobbi Brown, Estée Lauder, Huda Beauty, Dior, and Bioderma, with strict single-use hygiene protocols.',
  },
  {
    id: 'faq-5',
    question: 'What is required to confirm and lock my booking date?',
    answer:
      'A 30% advance retainer confirms your date exclusively on our calendar, with the remaining balance payable on or before the event day. Dates are held on a first-confirmed basis.',
  },
  {
    id: 'faq-6',
    question: 'How much time should I allocate for bridal makeup, hair, and draping?',
    answer:
      'Please reserve 3 to 3.5 hours of uninterrupted time for full bridal makeup, hairstyling, floral placement, and saree or lehenga draping so the experience remains calm and unhurried.',
  },
];