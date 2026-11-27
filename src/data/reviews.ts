export interface ReviewItem {
  id: string;
  name: string;
  event: string;
  quote: string;
  rating: number;
}

export interface RatingSummary {
  score: string;
  totalReviews: string;
  platformNote: string;
}

export const ratingSummary: RatingSummary = {
  score: '5.0',
  totalReviews: '240+ verified reviews',
  platformNote: 'Google & Instagram Client Ratings',
};

export const reviewsData: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Ananya Reddy',
    event: 'Bridal Muhurtham & Reception · Hyderabad',
    quote:
      'Keerthi gave me the exact luminous skin I dreamed of. Through six hours of rituals, tears, and warm stage lights, my makeup never creased or felt heavy—my family could not stop talking about how natural I still looked.',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Dr. Kavitha Rao',
    event: 'Mother of the Bride & Family Package',
    quote:
      'Having someone with over fifteen years of experience changes the entire energy of a wedding morning. She was punctual to the minute, deeply calming, and made both my daughter and me look radiant without a trace of cakiness.',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Meghana Varma',
    event: 'Engagement Ceremony · Secunderabad',
    quote:
      'Every photograph from my engagement looks like a magazine editorial. She listened patiently to my skin concerns during the trial and matched my undertone better than any artist I have ever worked with.',
    rating: 5,
  },
  {
    id: 'rev-4',
    name: 'Shruti & Divya Nair',
    event: 'Sangeet & Bridal Party Styling',
    quote:
      'Our hair and saree draping held through three hours of nonstop dancing. The mini touch-up kit she left with us was such a thoughtful luxury touch.',
    rating: 5,
  },
  {
    id: 'rev-5',
    name: 'Priyanka Deshmukh',
    event: 'Pre-Wedding Editorial Shoot',
    quote:
      'We shot outdoors from sunrise until noon and my complexion looked fresh in every single raw frame. Keerthi understands how natural light and camera lenses read texture.',
    rating: 5,
  },
  {
    id: 'rev-6',
    name: 'Nandini Kulkarni',
    event: '1:1 Self-Makeup Masterclass',
    quote:
      'Worth every minute. Instead of pushing random products, she taught me how to use what I already own and built a clean 15-minute routine that finally flatters my skin.',
    rating: 5,
  },
];