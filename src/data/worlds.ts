/**
 * The six swipeable "worlds" are creative collection CONCEPTS, not confirmed product lines.
 * Their scent notes are demo content until confirmed (see CONFIRMED_SCENTS in store.ts).
 */
export type Deco = "ember" | "candy" | "needle" | "ribbon" | "cinnamon" | "anise" | "petal" | "snow" | "frost" | "pine" | "star";

export type World = {
  id: string;
  name: string;
  tagline: string;
  notes: string[];
  productId: string;
  image: string;
  bg: [string, string, string];
  accent: string;
  wax: [string, string];
  ink: string;
  decos: Deco[];
};

export const WORLDS: World[] = [
  {
    id: "midnight-ember",
    name: "Midnight Ember",
    tagline: "Smoked wood, amber glow, a hush of warm vanilla.",
    notes: ["Amber", "Smoky wood", "Warm vanilla"],
    productId: "swirl-candle",
    image: "/candles/swirl-candle.webp",
    bg: ["#2a0c14", "#4a1320", "#1a1416"],
    accent: "#e0a64a",
    wax: ["#7a1730", "#b8344f"],
    ink: "#f6ecdc",
    decos: ["ember", "ember", "star"],
  },
  {
    id: "candy-cane-glow",
    name: "Candy Cane Glow",
    tagline: "Peppermint brightness on a frosted night.",
    notes: ["Peppermint", "Sugared frost", "Cool vanilla"],
    productId: "merry-minis",
    image: "/candles/merry-minis.webp",
    bg: ["#5c0f22", "#9b1e3a", "#2b0a13"],
    accent: "#ffe9ef",
    wax: ["#fff6f2", "#e8435f"],
    ink: "#fff6f2",
    decos: ["candy", "frost", "snow"],
  },
  {
    id: "emerald-forest",
    name: "Emerald Forest",
    tagline: "Evergreen needles, cedarwood and cold mountain air.",
    notes: ["Pine needle", "Cedarwood", "Fir balsam"],
    productId: "christmas-tree-duo",
    image: "/candles/christmas-tree-duo.webp",
    bg: ["#0b2a1f", "#14472f", "#061a12"],
    accent: "#d8b45a",
    wax: ["#1f5c43", "#3f8a66"],
    ink: "#f4ede0",
    decos: ["needle", "pine", "snow"],
  },
  {
    id: "golden-warmth",
    name: "Golden Warmth",
    tagline: "Ribbons of molten wax and soft vanilla light.",
    notes: ["Vanilla bean", "Honeyed amber", "Soft musk"],
    productId: "coffee-bean-jar",
    image: "/candles/coffee-bean-jar.webp",
    bg: ["#3a2410", "#7a5418", "#1d1208"],
    accent: "#f3d27a",
    wax: ["#e9c46a", "#f7e2a8"],
    ink: "#fff7e6",
    decos: ["ribbon", "star", "ember"],
  },
  {
    id: "gingerbread-magic",
    name: "Gingerbread Magic",
    tagline: "Cinnamon sticks, star anise and a kitchen full of cheer.",
    notes: ["Cinnamon", "Star anise", "Brown sugar"],
    productId: "gingerbread-crew",
    image: "/candles/gingerbread-crew.webp",
    bg: ["#2e1a10", "#5a3826", "#180d07"],
    accent: "#e6b27a",
    wax: ["#8a5634", "#c98a5a"],
    ink: "#f8ecdc",
    decos: ["cinnamon", "anise", "star"],
  },
  {
    id: "rose-snow",
    name: "Rose & Snow",
    tagline: "Rose petals drifting through a quiet snowfall.",
    notes: ["Rose petal", "Powdered snow", "White musk"],
    productId: "blush-rose",
    image: "/candles/blush-rose.webp",
    bg: ["#4a1a2a", "#a3485f", "#2a0f19"],
    accent: "#ffd6df",
    wax: ["#f4c3cf", "#fbe7ec"],
    ink: "#fff5f7",
    decos: ["petal", "snow", "petal"],
  },
];
