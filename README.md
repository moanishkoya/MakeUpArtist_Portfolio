# Keerthi Makeovers — Editorial Makeup Artist Portfolio

A scroll-driven, luxury editorial portfolio website built with **Vite + React + TypeScript + Tailwind CSS + Framer Motion + GSAP ScrollTrigger + Lenis**.

All text, contact details, prices, testimonials, FAQs, and photography live inside typed files in `src/data/` so you can customize everything without modifying component code.

---

## Quick Start

```bash
npm install
npm run dev

How to Customize Content & Details
1. Contact Info, Studio Name, Stats & Prices (src/data/site.ts)
Open src/data/site.ts and update:

artistName, studioName, city, serviceAreas

phoneDisplay (formatted for display) and phoneRaw (for tel: links)

whatsappNumber (country code + number, digits only—no + or spaces, e.g. 919849012345)

email, instagramHandle, instagramUrl, workingHours

showPrices: set to false if you want to hide "Starting at" prices across the Services catalogue and drawer

mapEmbedUrl: replace with your studio's Google Maps or OpenStreetMap embed URL

2. Enable Live Booking Form Submissions (Formspree)
Create a free form at formspree.io connected to your mom's email address.

Copy the generated endpoint (e.g. https://formspree.io/f/abcd1234).

Paste it into formspreeEndpoint inside src/data/site.ts.(While set to the default placeholder URL, the form runs in local demo mode so you can preview the animated success state without sending emails.)

3. Swap Placeholder Images with Real Photos
Optimize your real photos (recommended: .webp or .jpg, ~1200px wide, under 300KB each for fast mobile loading).

Drop them into public/images/ with clean names, e.g.:

public/images/hero-main.webp

public/images/bridal-01.webp

public/images/bridal-01-before.webp

Replace the Unsplash URLs with /images/your-file.webp in:

src/data/site.ts (Hero portraits, About photos, Bridal Collection slides, Instagram strip)

src/data/services.ts (Service preview photos)

src/data/portfolio.ts (Portfolio gallery items — add optional beforeImage on any look to activate the draggable Before/After comparison slider in the lightbox)

4. Edit Services, Reviews & FAQs
Services & pricing: src/data/services.ts

Testimonials & rating summary: src/data/reviews.ts

FAQ accordion items: src/data/faq.ts

5. Update SEO & Link Previews (index.html)
Update the <title>, og:title, og:description, og:image, and the LocalBusiness JSON-LD block (telephone, email, address) inside index.html before deploying.