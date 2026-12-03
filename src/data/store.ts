/**
 * ─────────────────────────────────────────────────────────────
 *  THE AGNI TALES — STORE DATA (single source of truth)
 * ─────────────────────────────────────────────────────────────
 *  Everything a shop owner needs to edit lives in this file.
 *
 *  ⚠ PRICES: No prices were supplied with the product photos or
 *    pamphlets (they read "[PRICE]"). Every price below is a DEMO
 *    PLACEHOLDER and is shown on the site with a "Demo price" label
 *    while PRICES_CONFIRMED is false. Replace the numbers and set
 *    PRICES_CONFIRMED = true when real prices are ready.
 *
 *  ⚠ SCENTS: No scent list was supplied. CONFIRMED_SCENTS is empty,
 *    so all scent names on the site are labelled "Demo scent".
 *    Add real scents to CONFIRMED_SCENTS to make them selectable as
 *    confirmed options.
 *
 *  ⚠ SHIPPING: Shipping is offered, but no rates or delivery
 *    estimates were supplied. SHIPPING.rates stays null until filled.
 * ─────────────────────────────────────────────────────────────
 */

export const PRICES_CONFIRMED = false;

export const CONTACT = {
  phoneDisplay: "+1 (617) 717-9239",
  phoneE164: "+16177179239",
};

/** Real, confirmed scents go here, e.g. ["Vanilla", "Pine"]. Empty = none confirmed yet. */
export const CONFIRMED_SCENTS: string[] = [];

/** Concept scents used for the six collection worlds. Always shown as demo/unconfirmed. */
export const DEMO_SCENTS = [
  "Smoked Wood & Vanilla",
  "Peppermint",
  "Pine & Cedarwood",
  "Warm Vanilla",
  "Cinnamon & Star Anise",
  "Rose",
] as const;

export const SHIPPING = {
  available: true,
  rates: null as null | string, // e.g. "Flat $8 within the US"
  estimate: null as null | string, // e.g. "Ships in 3–5 business days"
};

export type Size = "S" | "M" | "L";
/** How many gift-box slots one piece of each size uses. */
export const SLOT_UNITS: Record<Size, number> = { S: 1, M: 2, L: 4 };

export type Product = {
  id: string;
  name: string;
  /** What it actually is — dessert-shaped pieces are clearly candles or wax melts. */
  kind: string;
  blurb: string;
  image: string;
  /** Number of pieces when sold as a set, otherwise 1. */
  pieces: number;
  /** DEMO price for the whole listing (set price when pieces > 1). */
  price: number;
  /** DEMO price for one piece bought individually, when individual pieces are offered. */
  unitPrice?: number;
  size: Size;
  hasWick: boolean;
  /** Pieces that can go into the gift-box builder. */
  builder?: { id: string; name: string; image: string }[];
  collection: "Holiday Edit" | "Tiny & Merry" | "Dessert Bar" | "Floral" | "Gift Sets";
  dessert?: boolean;
  /** True when the only image we have is cropped from the collection sheet, not a product photo. */
  fromCatalogueArt?: boolean;
};

const C = "/candles/";
const P = "/pieces/";

export const PRODUCTS: Product[] = [
  {
    id: "santa-express",
    name: "Santa Express",
    kind: "Pillar candle set · 2 pieces",
    blurb: "An engine and carriage, finished with hand-painted gold.",
    image: C + "santa-express.webp",
    pieces: 2,
    price: 38,
    unitPrice: 22,
    size: "M",
    hasWick: true,
    collection: "Holiday Edit",
    builder: [
      { id: "santa-engine", name: "Express Engine", image: P + "santa-express-1.webp" },
      { id: "santa-carriage", name: "Santa Carriage", image: P + "santa-express-2.webp" },
    ],
  },
  {
    id: "ornament-trio",
    name: "Ornament Trio",
    kind: "Bauble candle set · 3 pieces",
    blurb: "Three embossed baubles in raspberry pink.",
    image: C + "ornament-trio.webp",
    pieces: 3,
    price: 24,
    unitPrice: 9,
    size: "S",
    hasWick: false,
    collection: "Holiday Edit",
    builder: [
      { id: "ornament-diamond", name: "Diamond Bauble", image: P + "ornament-trio-1.webp" },
      { id: "ornament-swirl", name: "Swirl Bauble", image: P + "ornament-trio-2.webp" },
      { id: "ornament-script", name: "Script Bauble", image: P + "ornament-trio-3.webp" },
    ],
  },
  {
    id: "merry-minis",
    name: "Merry Minis",
    kind: "Mini wax shapes · 8 pieces",
    blurb: "Eight festive shapes in pink and teal.",
    image: C + "merry-minis.webp",
    pieces: 8,
    price: 28,
    unitPrice: 4,
    size: "S",
    hasWick: false,
    collection: "Tiny & Merry",
    builder: [
      { id: "mini-gnome", name: "Mini Gnome", image: P + "merry-minis-1.webp" },
      { id: "mini-star-teal", name: "Mini Teal Star", image: P + "merry-minis-2.webp" },
      { id: "mini-bauble", name: "Mini Snowflake Bauble", image: P + "merry-minis-3.webp" },
      { id: "mini-sweet", name: "Mini Sweet", image: P + "merry-minis-4.webp" },
      { id: "mini-star-pink", name: "Mini Pink Star", image: P + "merry-minis-5.webp" },
      { id: "mini-mitten", name: "Mini Mitten", image: P + "merry-minis-6.webp" },
      { id: "mini-gift", name: "Mini Gift", image: P + "merry-minis-7.webp" },
      { id: "mini-tree", name: "Mini Tree", image: P + "merry-minis-8.webp" },
    ],
  },
  {
    id: "gingerbread-crew",
    name: "Gingerbread Crew",
    kind: "Gingerbread-shaped candles · 3 pieces",
    blurb: "A smiling trio in pink, teal and cocoa.",
    image: C + "gingerbread-crew.webp",
    pieces: 3,
    price: 21,
    unitPrice: 8,
    size: "S",
    hasWick: false,
    collection: "Tiny & Merry",
    dessert: true,
    builder: [
      { id: "ginger-pink", name: "Pink Gingerbread", image: P + "gingerbread-crew-1.webp" },
      { id: "ginger-teal", name: "Teal Gingerbread", image: P + "gingerbread-crew-2.webp" },
      { id: "ginger-cocoa", name: "Cocoa Gingerbread", image: P + "gingerbread-crew-3.webp" },
    ],
  },
  {
    id: "christmas-tree-duo",
    name: "Christmas Tree Duo",
    kind: "Tree pillar candles · 2 pieces",
    blurb: "Ombré trees in raspberry and teal, frosted white at the tip.",
    image: C + "christmas-tree-duo.webp",
    pieces: 2,
    price: 34,
    unitPrice: 19,
    size: "M",
    hasWick: true,
    collection: "Holiday Edit",
    fromCatalogueArt: true,
    builder: [{ id: "tree-red", name: "Raspberry Tree Candle", image: C + "tree-candle.webp" }],
  },
  {
    id: "tree-wax-melts",
    name: "Tree Wax Melts",
    kind: "Wax melts in a glass",
    blurb: "A glass filled with teal tree-shaped wax melts.",
    image: C + "tree-wax-melts.webp",
    pieces: 1,
    price: 18,
    size: "M",
    hasWick: false,
    collection: "Tiny & Merry",
    fromCatalogueArt: true,
  },
  {
    id: "coffee-bean-jar",
    name: "Coffee Bean Jar",
    kind: "Jar candle with wax coffee beans",
    blurb: "A ribbed glass jar topped with wax coffee beans.",
    image: C + "coffee-bean-jar.webp",
    pieces: 1,
    price: 26,
    size: "L",
    hasWick: true,
    collection: "Dessert Bar",
    dessert: true,
  },
  {
    id: "cocoa-cream",
    name: "Cocoa & Cream",
    kind: "Dessert-shaped candle",
    blurb: "A cocoa square crowned with a swirl of cream-coloured wax.",
    image: C + "cocoa-cream.webp",
    pieces: 1,
    price: 14,
    size: "M",
    hasWick: false,
    collection: "Dessert Bar",
    dessert: true,
  },
  {
    id: "layer-cake",
    name: "Layer Cake",
    kind: "Dessert-shaped candle",
    blurb: "Three stacked tiers in ivory and raspberry.",
    image: C + "layer-cake.webp",
    pieces: 1,
    price: 16,
    size: "M",
    hasWick: false,
    collection: "Dessert Bar",
    dessert: true,
  },
  {
    id: "tulip-bloom",
    name: "Tulip Bloom",
    kind: "Floral candle",
    blurb: "A closed tulip with marbled raspberry petals.",
    image: C + "tulip-bloom.webp",
    pieces: 1,
    price: 12,
    size: "S",
    hasWick: false,
    collection: "Floral",
    fromCatalogueArt: true,
  },
  {
    id: "blush-rose",
    name: "Blush Rose",
    kind: "Floral candle",
    blurb: "An open rose in pink with white-tipped petals.",
    image: C + "blush-rose.webp",
    pieces: 1,
    price: 14,
    size: "M",
    hasWick: false,
    collection: "Floral",
    fromCatalogueArt: true,
  },
  {
    id: "rose-collection",
    name: "Rose Collection",
    kind: "Wax rose set on a teal tray",
    blurb: "A cluster of crimson and plum wax roses on a teal wax tray.",
    image: C + "rose-collection.webp",
    pieces: 1,
    price: 32,
    size: "L",
    hasWick: false,
    collection: "Floral",
    fromCatalogueArt: true,
  },
  {
    id: "daisy-bloom",
    name: "Daisy Bloom",
    kind: "Floral candle",
    blurb: "A marbled pink-and-white daisy.",
    image: C + "daisy-bloom.webp",
    pieces: 1,
    price: 14,
    size: "M",
    hasWick: false,
    collection: "Floral",
    fromCatalogueArt: true,
  },
  {
    id: "macaron-box",
    name: "Macaron Box",
    kind: "Macaron-shaped candles · 5 pieces, boxed",
    blurb: "Five pastel macaron candles, boxed and ready to give.",
    image: C + "macaron-box.webp",
    pieces: 5,
    price: 30,
    size: "L",
    hasWick: false,
    collection: "Gift Sets",
    dessert: true,
  },
  {
    id: "harvest-pair",
    name: "Harvest Pair",
    kind: "Gourd-shaped candles · 2 pieces",
    blurb: "Mint and peach gourds for the autumn table.",
    image: C + "harvest-pair.webp",
    pieces: 2,
    price: 28,
    size: "L",
    hasWick: false,
    collection: "Gift Sets",
  },
  {
    id: "swirl-candle",
    name: "Swirl Candle",
    kind: "Sculptural sphere candle",
    blurb: "A ribbed raspberry sphere with a spiralling twist.",
    image: C + "swirl-candle.webp",
    pieces: 1,
    price: 16,
    size: "M",
    hasWick: false,
    collection: "Holiday Edit",
  },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/** Individual pieces available in the gift-box builder. */
export type BuilderItem = {
  id: string;
  name: string;
  image: string;
  size: Size;
  price: number;
  from: string;
};

export const BUILDER_ITEMS: BuilderItem[] = PRODUCTS.flatMap((p) => {
  if (p.builder) {
    return p.builder.map((b) => ({
      id: b.id,
      name: b.name,
      image: b.image,
      size: p.size,
      price: p.unitPrice ?? p.price,
      from: p.name,
    }));
  }
  // Single-piece products go in whole; boxed sets (Macaron Box, Harvest Pair) are excluded.
  if (p.pieces === 1) return [{ id: p.id, name: p.name, image: p.image, size: p.size, price: p.price, from: p.name }];
  return [];
});

export const GIFT_BOXES = [
  { slots: 4, label: "4-piece box", price: 8 },
  { slots: 8, label: "8-piece box", price: 12 },
  { slots: 12, label: "12-piece box", price: 16 },
] as const;

export const RIBBONS = [
  { id: "gold", name: "Antique Gold", color: "#c9a24a" },
  { id: "burgundy", name: "Burgundy", color: "#7a1730" },
  { id: "emerald", name: "Emerald", color: "#1f5c43" },
  { id: "ivory", name: "Snow Ivory", color: "#f4ede0" },
  { id: "cocoa", name: "Cocoa", color: "#5a3826" },
] as const;

export const money = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;
