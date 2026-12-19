/**
 * ALL site copy + image paths live here.
 * To go live with real images: drop the files into /public/images/... with the
 * same names and change IMG_EXT from "svg" to "webp" (or "jpg").
 */
export const IMG_EXT = "webp";
const img = (path: string) => `/images/${path}.${IMG_EXT}`;

export const brand = {
  name: "Maison Delphine",
  short: "DELPHINE",
  tagline: "Model agency & fashion label",
  city: "Paris · Milan · New York",
  email: "bookings@maison-delphine.example",
  instagram: "@maison.delphine",
  note: "Concept presentation — all imagery is AI-generated.",
};

export const nav = [
  { label: "Models", href: "#models" },
  { label: "The Label", href: "#label" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Autumn / Winter Casting",
  lead: "Faces that",
  rotating: ["command rooms", "own the light", "define seasons", "tell stories"],
  sub: "A boutique model agency and fashion label. A curated roster of editorial, runway and beauty talent, dressed in our own collection.",
  cta: "Meet the roster",
  video: "/images/vid-01.mp4",
  poster: img("looks/look-01"),
  badge: "BOOK NOW • BOOK NOW • ",
};

export const marquee = ["Editorial", "Runway", "Couture", "Ready-to-wear", "Campaign", "Lookbook"];

export const models = [
  { slug: "aurelia", name: "Aurelia Voss", tag: "Editorial · Runway" },
  { slug: "mireille", name: "Mireille Dax", tag: "Beauty · Campaign" },
  { slug: "soraya", name: "Soraya Nel", tag: "Couture · Editorial" },
  { slug: "imani", name: "Imani Cole", tag: "Runway · Lookbook" },
  { slug: "linh", name: "Linh Arden", tag: "Beauty · Editorial" },
  { slug: "elara", name: "Elara Sund", tag: "Campaign · Couture" },
].map((m) => ({
  src: img(`models/${m.slug}`),
  alt: `${m.name}, portrait`,
  title: m.name,
  subtitle: m.tag,
}));

/** Liquid Drag slides: bg = seamless backdrop colour of the photo, color = title colour */
export const campaigns = [
  { title: "BLUSH", image: img("looks/look-01"), background: "#ecd3cd", color: "#5c2a3a", imageScale: 1.1 },
  { title: "MAUVE", image: img("looks/look-02"), background: "#cdb3b6", color: "#2b1a20", imageScale: 1.1 },
  { title: "CHAMPAGNE", image: img("looks/look-03"), background: "#e6d5bd", color: "#4a3426", imageScale: 1.1 },
  { title: "IVOIRE", image: img("looks/look-04"), background: "#efe6dc", color: "#8f4a5c", imageScale: 1.1 },
];

export const editorial = {
  eyebrow: "The Edit",
  loop: "Elegance is the only beauty that never fades",
  title: "Light, texture & restraint.",
  body: "Every season we pair our talent with photographers who treat a frame like a painting — slow, deliberate, unforgettable.",
  stats: [
    { n: "40+", l: "Models represented" },
    { n: "12", l: "Countries booked" },
    { n: "150", l: "Campaigns shot" },
  ],
};

export const statement = { text: "Presence", caption: "Drag the word. Feel the room." };

export const contact = {
  eyebrow: "Work with us",
  title: "Let's cast your next story.",
  body: "Booking a model, shooting a campaign or stocking the label? Tell us the dates and the mood. We reply within one working day.",
};

export const label = {
  eyebrow: "The Label",
  title: "Dressed by Delphine",
  body: "Our in-house label designs for the women we represent: fluid tailoring, liquid satin and quiet romance, made in small runs.",
  pieces: [
    { slug: "piece-01", name: "The Aurore Gown", note: "Blush silk tulle" },
    { slug: "piece-02", name: "The Soirée Slip", note: "Mulberry satin" },
    { slug: "piece-03", name: "The Delphine Coat", note: "Ivory wool crepe" },
  ].map((p) => ({ ...p, src: img(`label/${p.slug}`), alt: `${p.name}, ${p.note}` })),
  fabrics: [1, 2, 3].map((n) => ({ src: img(`label/fabric-0${n}`), alt: `Fabric detail ${n}` })),
  cta: "Enquire about the collection",
};
