# Nikky Bawa Ladies Salon — Website

A premium, conversion-focused website for **Nikky Bawa Ladies Salon**, Roshanpura, Bhopal — serving women since 1982.

Warm ivory & champagne-gold editorial design · Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion.

---

## Quick start

```bash
npm install
npm run dev        # development — http://localhost:3000
npm run build      # production build
npm start          # production server
```

## Where to edit content

Almost all text/data lives in **one file**: `src/data/site.ts`

| Section              | File                                             |
| -------------------- | ------------------------------------------------ |
| Phone, address, Instagram, WhatsApp links | `src/data/site.ts` → `site` |
| Stats strip          | `src/data/site.ts` → `stats`                     |
| Services & categories| `src/data/site.ts` → `serviceCategories`         |
| Signature services   | `src/data/site.ts` → `signatureServices`         |
| Bridal journey       | `src/data/site.ts` → `bridalJourney`             |
| Gallery images & filters | `src/data/site.ts` → `galleryItems`          |
| Instagram grid       | `src/data/site.ts` → `instagramPosts`            |
| Offers               | `src/data/site.ts` → `offers`                    |
| Testimonials         | `src/data/site.ts` → `testimonials`              |
| SEO title/description/schema | `src/app/layout.tsx`                     |
| Colors & fonts       | `src/app/globals.css` (`@theme` block)           |
| Images               | `public/images/`                                 |

## ⚠️ Placeholders to replace before launch

Search `src/data/site.ts` and `src/app/layout.tsx` for **"PLACEHOLDER"**:

1. **Testimonials** — illustrative sample reviews. Replace with verified client reviews (Google, in-salon feedback). A visible note in the section reminds visitors of this until replaced.
2. **Offers** — intentionally price-free. Add real package details/prices only when the salon confirms them.
3. **Domain** — `site.domain` and the metadata/JSON-LD URL use `https://www.nikkybawasalon.com`. Replace with the real domain.
4. **"59K+" Instagram figure** — sourced from the salon's public Instagram profile (Aug 2026). Update as it grows.
5. **About "extended story"** — add the founder's story/milestones when provided.
6. **Timings** — not published by the salon; copy currently says "call to confirm". Add real hours once confirmed.
7. **Gallery** — currently uses AI-generated stand-in imagery for the demo. Swap in real salon photos (drop files in `public/images/` and add rows in `galleryItems`).

## Key features

- **Hero** — parallax + slow-settle image, word-reveal headline, shimmer accent, subtle floating light particles
- **Sticky nav** — transparent over hero → solid ivory on scroll; full-screen animated mobile menu
- **Animated counters** in the trust strip
- **Services grid** — 4 categories, 20 services, hover zoom + lift, per-category WhatsApp enquiry links
- **Signature services** — horizontal scroll-snap editorial row
- **Bridal section** — occasion marquee, 3-step journey, collage, WhatsApp CTAs
- **Gallery** — filter tabs, masonry, lazy-loaded images, lightbox with keyboard navigation (←/→/Esc)
- **Instagram** — grid linking to @nikkybawa_ladiessalon_bhopal
- **Testimonials** — auto-playing carousel (replace content, keep the component)
- **Appointment form** — inline validation (Indian mobile format, date ≥ today), success confirmation, and WhatsApp handoff with the booking summary pre-filled
- **Contact** — Google Maps embed, Get Directions / Call Now / WhatsApp actions
- **Mobile** — sticky bottom action bar (WhatsApp | Call | Book), safe-area aware, no horizontal scroll
- **SEO** — targeted keywords in title/description, Open Graph + Twitter cards, `BeautySalon` JSON-LD schema
- **Accessibility** — semantic landmarks, labelled controls, focus-visible rings, `aria-expanded`/`aria-modal`, reduced-motion support

## Tech notes

- `next/font` self-hosts Playfair Display (headings) + Jost (body) — no external font requests.
- All imagery is plain `<img loading="lazy">` with fixed dimensions (no layout shift); the build is fully static.
- WhatsApp deep links: `wa.me/919981415156` with contextual pre-filled messages per section.
