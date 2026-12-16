export const WHATSAPP_NUMBER = "917505855555";

export const FARM_CONTACT_INFO = {
  brandName: "Hyderabad Delight",
  crestName: "Dairy",
  addressLine1: "Plot 42, Green Meadows, Near Financial District",
  addressLine2: "Gachibowli, Hyderabad, Telangana - 500032",
  phoneDisplay: "+91 75058 55555",
  email: "care@hyderabaddelight.com",
  supportHours: "6:00 AM – 8:00 PM (Mon – Sun)",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Financial+District+Gachibowli+Hyderabad+500032&output=embed",
  mapLinkUrl:
    "https://maps.google.com/?q=Financial+District+Gachibowli+Hyderabad+500032",
};

export interface TextBannerItem {
  id: string;
  type: "text";
  badgeText: string;
  headline: string;
  highlightedHeadline: string;
  subtitle: string;
  ctaText: string;
}

export interface ImageBannerItem {
  id: string;
  type: "image";
  imageUrl: string;
  altText?: string;
  linkHref?: string;
}

export type HomeBannerItem = TextBannerItem | ImageBannerItem;

export const DEFAULT_BANNERS: HomeBannerItem[] = [
  {
    id: "banner-a2-milk",
    type: "image",
    imageUrl: "/banner-a2-milk.png",
    altText: "Hyderabad Delight Dairy - Pure A2 Milk Fresh Every Morning",
    linkHref: "/products",
  },
  {
    id: "banner-bilona-ghee",
    type: "image",
    imageUrl: "/banner-bilona-ghee.png",
    altText: "Hyderabad Delight Dairy - Pure Traditional Bilona Ghee",
    linkHref: "/products",
  },
  {
    id: "banner-a2-curd",
    type: "image",
    imageUrl: "/banner-a2-curd.png",
    altText: "Hyderabad Delight Dairy - Thick, Fresh and Naturally Set Curd",
    linkHref: "/products",
  },
];

export const SERVICEABLE_PINCODES: Record<string, string> = {
  "500033": "Jubilee Hills",
  "500034": "Banjara Hills",
  "500081": "Madhapur",
  "500084": "Kondapur",
  "500032": "Gachibowli",
  "500072": "Kukatpally",
  "500049": "Miyapur",
  "500090": "Nizampet",
};

export const DELIVERY_FREQUENCIES = [
  "One-Time Order",
  "Daily",
  "Alternate Days",
  "Weekends Only",
] as const;

export type DeliveryFrequency = (typeof DELIVERY_FREQUENCIES)[number];

export const PRODUCT_CATEGORIES = [
  "All",
  "Fresh Milk",
  "Curd & Buttermilk",
  "Ghee & Butter",
  "Paneer",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type IllustrationType =
  | "a2-milk"
  | "buffalo-milk"
  | "toned-milk"
  | "clay-curd"
  | "buttermilk"
  | "bilona-ghee"
  | "white-butter"
  | "malai-paneer";

export interface PackSizeOption {
  label: string;
  price: number;
}

export interface DairyProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  tagline: string;
  description: string;
  aboutMatter?: string;
  highlights: string[];
  badge?: string;
  imageUrl?: string;
  illustrationType: IllustrationType;
  packSizes: PackSizeOption[];
  nutritionNote?: string;
  shelfLife?: string;
}

export const PRODUCTS: DairyProduct[] = [
  {
    id: "a2-desi-cow-milk",
    name: "Pure A2 Desi Cow Milk",
    category: "Fresh Milk",
    tagline: "Single-origin Gir & Sahiwal herd • Glass-bottled",
    description:
      "Unprocessed, hormone-free A2 beta-casein milk from free-grazing desi cows, chilled to 4°C within minutes of 4 AM milking.",
    aboutMatter:
      "Pure, wholesome, and naturally nourishing, Hyderabad Delight A2 Milk comes from carefully raised indigenous cows known for producing the highly valued A2 protein. Unlike regular milk, A2 milk is considered easier to digest and closer to the milk traditionally consumed in Indian households.\n\nOur milk is collected fresh every morning, handled with strict hygiene standards, and delivered directly to your doorstep to preserve its natural taste and nutrition. With no adulteration, no preservatives, and minimal processing, every bottle carries the richness and purity of farm-fresh dairy.\n\nNaturally creamy and full of essential nutrients, Hyderabad Delight A2 Milk is perfect for daily consumption, helping you and your family enjoy authentic dairy goodness just as nature intended.",
    highlights: ["100% A2 Protein", "Zero Preservatives", "4 AM Farm Milking"],
    badge: "Bestseller",
    imageUrl: "/products/a2-desi-cow-milk.jpg",
    illustrationType: "a2-milk",
    nutritionNote: "Fat: 4.2%–4.5% | Protein: 3.4g / 100ml | Rich in A2 Beta-Casein",
    shelfLife: "Best consumed within 24–36 hours refrigerated at 4°C",
    packSizes: [
      { label: "500 ml", price: 48 },
      { label: "1 L", price: 92 },
    ],
  },
  {
    id: "farm-fresh-buffalo-milk",
    name: "Farm Fresh Buffalo Milk",
    category: "Fresh Milk",
    tagline: "Rich & creamy 6.5%+ fat • Ideal for thick curd & tea",
    description:
      "Naturally thick, sweet, and full-bodied Murrah buffalo milk with dense malai layer and zero synthetic thickeners.",
    aboutMatter:
      "Rich, creamy, and naturally satisfying, Hyderabad Delight Buffalo Milk is sourced directly from healthy Murrah buffaloes nourished on fresh green fodder and balanced farm feed. Known for its high natural butterfat and dense malai layer, it brings authentic richness to your everyday tea, coffee, desserts, and homemade curd.\n\nCollected at dawn and immediately flash-chilled to 4°C without synthetic thickeners or milk powder, every glass-bottled batch preserves its natural sweetness, calcium, and protein for your entire family.",
    highlights: ["High Natural Cream", "Thick Malai", "Lab Tested Daily"],
    badge: "Thick Cream",
    imageUrl: "/products/farm-fresh-buffalo-milk.jpg",
    illustrationType: "buffalo-milk",
    nutritionNote: "Fat: 6.5%+ | Protein: 4.1g / 100ml | High Calcium & Cream",
    shelfLife: "Best consumed within 24–36 hours refrigerated at 4°C",
    packSizes: [
      { label: "500 ml", price: 44 },
      { label: "1 L", price: 84 },
    ],
  },
  {
    id: "standardized-toned-milk",
    name: "Standardized Toned Milk",
    category: "Fresh Milk",
    tagline: "Light, balanced daily nutrition • 3.0% fat",
    description:
      "Gentle, light-on-the-stomach fresh farm milk balanced for everyday fitness, coffee, smoothies, and growing kids.",
    aboutMatter:
      "Light, balanced, and easy to digest, Hyderabad Delight Standardized Toned Milk is crafted from pure farm-fresh milk with a gentle 3.0% fat profile. Ideal for fitness-conscious routines, morning smoothies, and growing children, it delivers reliable daily protein and calcium without heaviness.\n\nJust like all our dairy, it is completely free from antibiotics, preservatives, and artificial additives — chilled to 4°C and delivered fresh every morning.",
    highlights: ["Light & Digestible", "High Calcium", "Antibiotic-Free"],
    imageUrl: "/products/standardized-toned-milk.jpg",
    illustrationType: "toned-milk",
    nutritionNote: "Fat: 3.0% | SNF: 8.5% | Low Calorie Daily Protein",
    shelfLife: "Best consumed within 36 hours refrigerated at 4°C",
    packSizes: [
      { label: "500 ml", price: 36 },
      { label: "1 L", price: 68 },
    ],
  },
  {
    id: "pot-set-farm-curd",
    name: "Thick Pot-Set Farm Curd",
    category: "Curd & Buttermilk",
    tagline: "Cultured with traditional heirloom starter",
    description:
      "Velvety, naturally sweet curd slow-set in food-grade earthen-inspired tubs for rich probiotics and firm texture.",
    aboutMatter:
      "Thick, smooth, and naturally set, Hyderabad Delight Fresh Curd is made from pure farm milk using traditional culturing methods. Prepared daily to ensure freshness, our curd delivers the authentic homemade taste that has been part of Indian kitchens for generations.\n\nRich in probiotics, calcium, and natural goodness, it supports digestion and adds comforting richness to every meal without artificial setting agents or milk powder.",
    highlights: ["Live Probiotics", "Zero Milk Powder", "Naturally Sweet"],
    badge: "Family Favorite",
    imageUrl: "/products/pot-set-farm-curd.jpg",
    illustrationType: "clay-curd",
    nutritionNote: "Active Lactobacillus cultures | Zero added thickeners or starch",
    shelfLife: "Fresh for 3 days refrigerated at 4°C",
    packSizes: [
      { label: "500 g", price: 55 },
      { label: "1 kg", price: 105 },
    ],
  },
  {
    id: "spiced-farm-buttermilk",
    name: "Spiced Farm Buttermilk / Majjiga",
    category: "Curd & Buttermilk",
    tagline: "Churned fresh with ginger, curry leaves & jeera",
    description:
      "Cooling traditional Andhra-Telangana style majjiga hand-churned from morning curd and tempered with crushed herbs.",
    aboutMatter:
      "Refreshing, light, and full of natural probiotics, Hyderabad Delight Spiced Farm Buttermilk (Majjiga) is hand-churned from freshly set morning curd and delicately tempered with roasted jeera, fresh ginger, and aromatic curry leaves.\n\nCrafted without artificial flavors or preservatives, it is the ideal hydrating companion for warm Hyderabad afternoons and wholesome family meals.",
    highlights: ["Hand-Churned", "Fresh Curry Leaves", "Cooling & Hydrating"],
    imageUrl: "/products/spiced-farm-buttermilk.jpg",
    illustrationType: "buttermilk",
    nutritionNote: "Natural electrolytes & probiotics | Roasted jeera & ginger",
    shelfLife: "Best consumed chilled within 48 hours",
    packSizes: [
      { label: "500 ml", price: 40 },
      { label: "1 L", price: 75 },
    ],
  },
  {
    id: "bilona-a2-cow-ghee",
    name: "Traditional Bilona A2 Cow Ghee",
    category: "Ghee & Butter",
    tagline: "Curd-churned in wooden mathani • Danedar aroma",
    description:
      "Slow-simmered over gentle flame from cultured A2 desi cow makkhan in small batches for rich golden granules and nutty aroma.",
    aboutMatter:
      "Crafted in small batches using the age-old Bilona method, Hyderabad Delight Traditional A2 Cow Ghee begins with pure A2 milk set into curd and gently churned in a wooden mathani to separate fresh makkhan.\n\nSlowly simmered over a low flame until rich golden danedar granules and a nutty aroma emerge, every jar captures pure nutrition rich in fat-soluble vitamins and authentic traditional taste.",
    highlights: ["Curd-Churned Bilona", "Rich in Omega-3", "Small Batch"],
    badge: "Artisanal",
    imageUrl: "/products/bilona-a2-cow-ghee.jpg",
    illustrationType: "bilona-ghee",
    nutritionNote: "99.7% Pure Milk Fat | Rich in Vitamins A, D, E, K & CLA",
    shelfLife: "9 months at room temperature away from direct sunlight",
    packSizes: [
      { label: "250 ml", price: 460 },
      { label: "500 ml", price: 890 },
      { label: "1 L", price: 1720 },
    ],
  },
  {
    id: "pure-white-makkhan",
    name: "Pure White Makkhan / Farm Butter",
    category: "Ghee & Butter",
    tagline: "Unsalted, whipped fresh from cultured cream",
    description:
      "Cloud-soft, snow-white cultured butter churned every dawn with zero added salt, palm oil, or yellow coloring.",
    aboutMatter:
      "Whipped fresh from cultured cream at dawn, Hyderabad Delight Pure White Makkhan delivers the nostalgic, melt-in-the-mouth taste of traditional homemade butter. Prepared with 100% pure dairy cream and zero added salt, palm oil, or artificial coloring, it pairs wonderfully with hot parathas, rotis, and wholesome breakfast dishes.",
    highlights: ["100% Unsalted", "No Artificial Color", "Freshly Churned"],
    imageUrl: "/products/pure-white-makkhan.jpg",
    illustrationType: "white-butter",
    nutritionNote: "82% Cultured Butterfat | Zero salt or vegetable oils",
    shelfLife: "7 days refrigerated at 4°C",
    packSizes: [
      { label: "250 g", price: 195 },
      { label: "500 g", price: 375 },
    ],
  },
  {
    id: "soft-malai-paneer",
    name: "Soft Malai Paneer",
    category: "Paneer",
    tagline: "Coagulated with natural lemon & whey • Melt-in-mouth",
    description:
      "Ultra-soft, protein-packed cottage cheese made fresh each morning from whole farm milk without citric acid.",
    aboutMatter:
      "Soft, pillowy, and rich in natural protein, Hyderabad Delight Malai Paneer is prepared fresh every morning from whole farm milk coagulated gently with natural lemon and whey — never harsh citric acid or synthetic binders.\n\nWith over 20g of protein per 100g, it stays tender whether grilled, pan-seared, or simmered in your favorite homestyle curries.",
    highlights: ["Zero Citric Acid", "20g+ Protein / 100g", "Made Fresh Daily"],
    badge: "Fresh Batch",
    imageUrl: "/products/soft-malai-paneer.jpg",
    illustrationType: "malai-paneer",
    nutritionNote: "21g Protein / 100g | Made from pure whole buffalo & cow milk",
    shelfLife: "Best within 4 days refrigerated",
    packSizes: [
      { label: "200 g", price: 115 },
      { label: "500 g", price: 275 },
    ],
  },
];

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  pincode: string;
  areaOrAddress: string;
  requirementSummary: string;
  source: "contact-form" | "whatsapp-cart" | "quick-order";
  createdAt: string;
}

export interface DairyStoreData {
  banners: HomeBannerItem[];
  pincodes: Record<string, string>;
  products: DairyProduct[];
  contactCount: number;
  contactSubmissions: ContactSubmission[];
}

export const DEFAULT_STORE_DATA: DairyStoreData = {
  banners: DEFAULT_BANNERS,
  pincodes: SERVICEABLE_PINCODES,
  products: PRODUCTS,
  contactCount: 0,
  contactSubmissions: [],
};

const BUFFALO_GHEE_DEFAULT_MATTER =
  "Creamy, aromatic, and deeply nourishing, Hyderabad Delight Traditional Bilona A2 Buffalo Ghee is prepared in small batches from pure Murrah buffalo milk cultured into curd and hand-churned in a wooden mathani.\n\nSlow-simmered over a gentle flame to preserve its natural rich texture, calcium-supporting nutrition, and authentic homemade aroma, every jar is completely free from preservatives, artificial flavors, or adulterants.";

export function enrichProductsAboutMatter(
  products: DairyProduct[]
): DairyProduct[] {
  return products.map((product) => {
    if (typeof product.aboutMatter === "string") {
      return product;
    }
    if (product.name.toLowerCase().includes("buffalo ghee")) {
      return { ...product, aboutMatter: BUFFALO_GHEE_DEFAULT_MATTER };
    }
    const preset = PRODUCTS.find((p) => p.id === product.id);
    if (preset?.aboutMatter) {
      return { ...product, aboutMatter: preset.aboutMatter };
    }
    return { ...product, aboutMatter: product.description };
  });
}
