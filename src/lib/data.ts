export const img = (id: string) => `https://images.unsplash.com/${id}`;

export const IMAGES = {
  hero: img("photo-1442512595331-e89e73853f31"),
  story: img("photo-1501339847302-ac426a4a7cbb"),
  storyInset: img("photo-1506372023823-741c83b836fe"),
  craft: img("photo-1511920170033-f8396924c348"),
  beans: img("photo-1447933601403-0c6688de566e"),
  visit: img("photo-1559925393-8be0ec4767c8"),
};

export const NAV_LINKS = [
  { href: "#story", label: "Story" },
  { href: "#menu", label: "Menu" },
  { href: "#craft", label: "Craft" },
  { href: "#gallery", label: "Space" },
  { href: "#visit", label: "Visit" },
];

export type MenuItem = {
  name: string;
  note: string;
  price: string;
  image: string;
  tag?: string;
};

export const MENU: Record<string, MenuItem[]> = {
  Espresso: [
    {
      name: "District Espresso",
      note: "Double shot of our house blend. Dark cocoa, cherry, a long caramel finish.",
      price: "₹220",
      image: img("photo-1485808191679-5f86510681a2"),
      tag: "House",
    },
    {
      name: "Velvet Flat White",
      note: "Ristretto pulled into silky micro-foam with whole or oat milk.",
      price: "₹280",
      image: img("photo-1572442388796-11668a67e53d"),
    },
    {
      name: "Golden Cortado",
      note: "Equal parts espresso and steamed milk, finished with a whisper of honey.",
      price: "₹260",
      image: img("photo-1559496417-e7f25cb247f3"),
    },
  ],
  "Slow Bar": [
    {
      name: "Single-Origin Pour Over",
      note: "Rotating micro-lots, hand-poured through a V60. Ask about today's bean.",
      price: "₹340",
      image: img("photo-1442512595331-e89e73853f31"),
      tag: "Signature",
    },
    {
      name: "Batch Filter",
      note: "Bright, clean and endlessly refillable. Our everyday cup.",
      price: "₹180",
      image: img("photo-1514432324607-a09d9b4aefdd"),
    },
    {
      name: "Tasting Flight",
      note: "Three origins side by side: one espresso, one filter, one milk drink.",
      price: "₹520",
      image: img("photo-1498804103079-a6351b050096"),
      tag: "For two",
    },
  ],
  Cold: [
    {
      name: "18-Hour Cold Brew",
      note: "Steeped overnight in small batches. Smooth, low acid, high clarity.",
      price: "₹290",
      image: img("photo-1461023058943-07fcbe16d735"),
      tag: "Best seller",
    },
    {
      name: "Iced Vanilla Latte",
      note: "Madagascan vanilla bean syrup, espresso and cold milk over clear ice.",
      price: "₹310",
      image: img("photo-1517701604599-bb29b565090c"),
    },
    {
      name: "Espresso Tonic",
      note: "A shot of espresso over citrus tonic and ice. Bitter, bright and fizzy.",
      price: "₹300",
      image: img("photo-1495474472287-4d71bcdd2085"),
    },
  ],
};

export const GALLERY = [
  { src: img("photo-1453614512568-c4024d13c247"), alt: "Warm-lit coffee bar with hanging bulbs" },
  { src: img("photo-1600093463592-8e36ae95ef56"), alt: "Plant-filled conservatory seating" },
  { src: img("photo-1509042239860-f550ce710b93"), alt: "Lattes among potted plants" },
  { src: img("photo-1554118811-1e0d58224f24"), alt: "Bright café interior with a fiddle-leaf fig" },
  { src: img("photo-1521017432531-fbd92d768814"), alt: "Industrial café with wooden tables" },
];

export const TESTIMONIALS = [
  {
    quote:
      "The pour over here ruined every other coffee for me. The baristas talk about beans like sommeliers talk about wine.",
    name: "Aanya Mehra",
    role: "Regular since day one",
  },
  {
    quote:
      "My favourite place to work in the city. Great light, great playlist, and the cold brew is dangerously good.",
    name: "Kabir Sethi",
    role: "Product designer",
  },
  {
    quote:
      "Every visit feels like a small ritual. You come for the espresso and stay for the conversations.",
    name: "Ishita Rao",
    role: "Food writer",
  },
];

export const HOURS = [
  { days: "Monday – Friday", time: "7:00 am – 10:00 pm" },
  { days: "Saturday", time: "8:00 am – 11:00 pm" },
  { days: "Sunday", time: "8:00 am – 9:00 pm" },
];
