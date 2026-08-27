/* ------------------------------------------------------------------ */
/*  Central content file — edit everything about the site from here.   */
/*  Items marked PLACEHOLDER are editable samples the salon should     */
/*  replace with verified details before launch.                       */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Nikky Bawa Ladies Salon",
  shortName: "Nikky Bawa",
  subName: "Ladies Salon",
  tagline: "Beauty • Confidence • Timeless Style",
  since: 1982,
  phoneDisplay: "+91 99814 15156",
  phoneHref: "tel:+919981415156",
  whatsappNumber: "919981415156",
  instagramHandle: "@nikkybawa_ladiessalon_bhopal",
  instagramUrl: "https://www.instagram.com/nikkybawa_ladiessalon_bhopal/",
  // Address detail as published on the salon's own Instagram bio
  addressLine1: "Betwa Apartment, Roshanpura Square",
  addressLine2: "Above Bank of Baroda, Roshanpura",
  addressCity: "Bhopal, Madhya Pradesh",
  addressShort: "Roshanpura, Bhopal",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Betwa%20Apartment%2C%20Roshanpura%20Square%2C%20Bhopal%2C%20Madhya%20Pradesh&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Betwa+Apartment,+Roshanpura+Square,+Bhopal,+Madhya+Pradesh",
  // PLACEHOLDER — replace with the salon's real domain when live
  domain: "https://www.nikkybawasalon.com",
};

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Bridal", href: "#bridal" },
  { label: "Gallery", href: "#gallery" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" },
];

/* Follower figure sourced from @nikkybawa_ladiessalon_bhopal (Instagram, Aug 2026).
   Update this number as the community grows. */
export type Stat =
  | { value: number; suffix: string; label: string }
  | { text: string; label: string };

export const stats: Stat[] = [
  { value: 40, suffix: "+", label: "Years of Experience" },
  { value: 59, suffix: "K+", label: "Instagram Community" },
  { text: "Premium", label: "Beauty Services" },
  { text: "Bhopal", label: "Roshanpura" },
];

export const aboutValues = [
  "Four decades of trusted expertise",
  "Personalised consultations, every visit",
  "Modern techniques, timeless care",
  "A comfortable, women-first space",
];

export const serviceCategories = [
  {
    id: "hair",
    index: "01",
    name: "Hair",
    tagline: "Cut · Colour · Care",
    image: "/images/svc-hair.jpg",
    alt: "Stylist styling long glossy dark hair into soft waves at the salon",
    description:
      "Precision cuts, luminous colour and deep-repair rituals that keep your hair at its healthiest, glossiest best.",
    services: [
      "Haircut & Styling",
      "Hair Colour",
      "Global Colour",
      "Highlights",
      "Keratin Treatment",
      "Hair Spa",
      "Hair Treatments",
    ],
  },
  {
    id: "skin-beauty",
    index: "02",
    name: "Skin & Beauty",
    tagline: "Glow · Care · Ritual",
    image: "/images/svc-skin.jpg",
    alt: "Woman relaxing during a luxury facial treatment in a serene cream-toned room",
    description:
      "Time-tested facials, skin rituals and grooming care — personalised to what your skin truly needs.",
    services: [
      "Facials",
      "Skin Care",
      "Cleanup",
      "Waxing",
      "Threading",
      "Beauty Treatments",
    ],
  },
  {
    id: "nails",
    index: "03",
    name: "Nails",
    tagline: "Mani · Pedi · Art",
    image: "/images/svc-nails.jpg",
    alt: "Fresh nude-champagne manicure being finished on elegant hands",
    description:
      "Immaculate manicures, pedicures and nail art — finished beautifully, with uncompromising hygiene.",
    services: ["Manicure", "Pedicure", "Nail Art"],
  },
  {
    id: "makeup",
    index: "04",
    name: "Makeup",
    tagline: "Soft Glam · Bridal",
    image: "/images/svc-makeup.jpg",
    alt: "Makeup artist applying blush to a radiant client in a warmly lit salon",
    description:
      "Camera-ready looks for every celebration — from soft everyday glam to full bridal artistry that lasts.",
    services: [
      "Party Makeup",
      "Engagement Makeup",
      "Bridal Makeup",
      "Special Occasion Makeup",
    ],
  },
];

export const signatureServices = [
  {
    index: "01",
    name: "Bridal Makeup",
    description:
      "Signature bridal artistry for the day everything matters.",
    image: "/images/sig-bridal.jpg",
    alt: "Indian bride in a red and gold lehenga with traditional jewellery",
  },
  {
    index: "02",
    name: "Hair Transformation",
    description: "Colour, keratin and restyling by seasoned hands.",
    image: "/images/sig-hair.jpg",
    alt: "Long glossy dark hair with caramel highlights being styled",
  },
  {
    index: "03",
    name: "Luxury Beauty Treatments",
    description: "Skin rituals that leave you lit from within.",
    image: "/images/sig-beauty.jpg",
    alt: "Woman receiving a gold-infused luxury facial with rose petals",
  },
  {
    index: "04",
    name: "Signature Styling",
    description: "Blowouts and finishes, crafted the classic way.",
    image: "/images/sig-styling.jpg",
    alt: "Stylish blowout being finished before an arched salon mirror",
  },
];

export const bridalOccasions = [
  "Bridal Makeup",
  "Engagement",
  "Sangeet",
  "Mehendi",
  "Haldi",
  "Reception",
  "Family Functions",
];

export const bridalJourney = [
  {
    step: "01",
    title: "Consultation & Trial",
    text: "Share your outfits, dates and vision — we plan a look that feels unmistakably you.",
  },
  {
    step: "02",
    title: "Beauty Preparation",
    text: "Pre-wedding skin, hair and grooming care scheduled around your celebrations.",
  },
  {
    step: "03",
    title: "The Big Day",
    text: "Flawless, long-lasting makeup and styling — calm, punctual and picture-perfect.",
  },
];

export const galleryCategories = [
  "All",
  "Bridal",
  "Hair",
  "Makeup",
  "Nails",
  "Beauty",
  "Salon",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "portrait" | "square" | "landscape";
};

/* Tip: append new images to /public/images and add a row here —
   filters and the lightbox pick them up automatically. */
export const galleryItems: GalleryItem[] = [
  { src: "/images/sig-bridal.jpg", alt: "Bride in a red and gold lehenga with traditional bridal makeup", category: "Bridal", aspect: "portrait" },
  { src: "/images/sig-hair.jpg", alt: "Glossy hair transformation with caramel highlights", category: "Hair", aspect: "portrait" },
  { src: "/images/svc-makeup.jpg", alt: "Makeup artist finishing a client's blush look", category: "Makeup", aspect: "landscape" },
  { src: "/images/svc-nails.jpg", alt: "Nude-champagne manicure in progress", category: "Nails", aspect: "square" },
  { src: "/images/sig-beauty.jpg", alt: "Luxury gold facial treatment in progress", category: "Beauty", aspect: "portrait" },
  { src: "/images/sig-styling.jpg", alt: "Stylist perfecting a voluminous blowout at the mirror", category: "Salon", aspect: "portrait" },
  { src: "/images/svc-hair.jpg", alt: "Hair styling in progress with a round brush", category: "Hair", aspect: "landscape" },
  { src: "/images/svc-skin.jpg", alt: "Relaxing facial and skin-care ritual", category: "Beauty", aspect: "landscape" },
  { src: "/images/about.jpg", alt: "Warm, elegant interiors of the salon", category: "Salon", aspect: "square" },
  { src: "/images/hero.jpg", alt: "A relaxed client at the salon, dressed in ivory silk", category: "Salon", aspect: "landscape" },
];

/* PLACEHOLDER — illustrative sample reviews for layout only.
   Replace with real, verified client reviews (e.g. from Google) before launch. */
export const testimonials = [
  {
    name: "Priya S.",
    rating: 5,
    service: "Bridal Makeup",
    text: "My wedding makeup lasted through every function and every photograph. The team understood exactly the look I wanted — elegant, not overdone.",
  },
  {
    name: "Ananya R.",
    rating: 5,
    service: "Hair Colour",
    text: "I have trusted the salon with my hair for years. The colour always turns out exactly as discussed, and my hair feels healthier after every visit.",
  },
  {
    name: "Fatima K.",
    rating: 5,
    service: "Facial & Skin Care",
    text: "The most relaxing facial I have had in Bhopal. My skin was glowing for days afterwards — the care here feels genuinely personal.",
  },
  {
    name: "Meera T.",
    rating: 4,
    service: "Keratin Treatment",
    text: "Professional, warm and detail-oriented. Every step of the treatment was explained patiently, and the results speak for themselves.",
  },
  {
    name: "Sneha D.",
    rating: 5,
    service: "Party Makeup",
    text: "Booked party makeup for my sister’s engagement. Natural, long-lasting and I lost count of the compliments!",
  },
];

/* PLACEHOLDER — sample offer cards. No prices or discounts are stated
   until the salon confirms them; copy invites enquiries instead. */
export const offers = [
  {
    title: "Bridal Beauty Packages",
    description:
      "Complete bridal journeys covering makeup, hair, skin and pre-wedding preparation — customised to your celebration.",
    validity: "Limited slots each wedding season",
  },
  {
    title: "Hair Transformation Offers",
    description:
      "Keratin, global colour and restyling journeys. Ask about in-salon transformation packages for your hair type.",
    validity: "Enquire for current in-salon offers",
  },
  {
    title: "Festive Beauty Packages",
    description:
      "Curated glow packages for festivals, engagements and family functions — designed around your dates.",
    validity: "Seasonal — enquire for details",
  },
  {
    title: "Self-Care Specials",
    description:
      "Facials, hair spa and quiet pampering sessions for your monthly reset. Ask about combo rituals.",
    validity: "Enquire in salon or on WhatsApp",
  },
];

export const instagramPosts = [
  { src: "/images/sig-bridal.jpg", alt: "Bridal makeup look by Nikky Bawa Ladies Salon" },
  { src: "/images/sig-hair.jpg", alt: "Hair transformation result" },
  { src: "/images/svc-makeup.jpg", alt: "Makeup in progress at the salon" },
  { src: "/images/svc-nails.jpg", alt: "Manicure detail" },
  { src: "/images/sig-beauty.jpg", alt: "Luxury facial ritual" },
  { src: "/images/about.jpg", alt: "Inside the Nikky Bawa salon" },
];

export const serviceOptions = [
  "Haircut & Styling",
  "Hair Colour / Global Colour",
  "Highlights",
  "Keratin Treatment",
  "Hair Spa / Hair Treatment",
  "Facial / Skin Care",
  "Cleanup",
  "Waxing / Threading",
  "Manicure / Pedicure",
  "Nail Art",
  "Party Makeup",
  "Engagement Makeup",
  "Bridal Makeup",
  "Special Occasion Makeup",
  "Other (mention in message)",
];
