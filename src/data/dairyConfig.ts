export const WHATSAPP_NUMBER = "917505855555";

export const FARM_CONTACT_INFO = {
  brandName: "Snow Drop Farms",
  crestName: "Dairy Products",
  addressLine1: "Plot 42, Green Meadows, Near Financial District",
  addressLine2: "Gachibowli, Hyderabad, Telangana - 500032",
  phoneDisplay: "+91 75058 55555",
  email: "care@snowdropfarms.com",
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
    id: "banner-hero-image",
    type: "image",
    imageUrl: "/hero-banner.jpg",
    altText: "Snow Drop Farms - Pure Goodness, Naturally Yours",
    linkHref: "/products",
  },
  {
    id: "banner-default-text",
    type: "text",
    badgeText: "Snow Drop Farms • Pure Farm-to-Doorstep Dairy",
    headline: "Fresh, Hormone-Free",
    highlightedHeadline: "Morning Dairy in Hyderabad",
    subtitle:
      "Untouched A2 Desi Cow Milk, rich Buffalo Milk, pot-set curd, and wooden-churned Bilona Ghee — flash-chilled to 4°C and delivered fresh to your doorstep.",
    ctaText: "Explore Our Products",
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
  source: "contact-form" | "whatsapp-cart";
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
