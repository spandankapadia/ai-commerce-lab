import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "prd_nova",
    slug: "nova-adaptive-jacket",
    sku: "NOVA-JACKET-01",
    name: "Nova Adaptive Jacket",
    tagline: "Climate-aware outerwear for city travel.",
    description:
      "A premium technical shell with heat-mapped lining, recycled ripstop, and hidden commute pockets.",
    aiSummary:
      "Best for shoppers who want a polished travel layer that handles changing weather and daily carry.",
    category: "Apparel",
    price: 348,
    currency: "USD",
    inventory: 42,
    rating: 4.9,
    reviewCount: 184,
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1400&q=80",
    colors: ["Graphite", "Moss", "Ivory"],
    tags: ["travel", "weatherproof", "premium", "commute"]
  },
  {
    id: "prd_lumen",
    slug: "lumen-smart-weekender",
    sku: "LUMEN-BAG-02",
    name: "Lumen Smart Weekender",
    tagline: "A carry-on that organizes itself.",
    description:
      "Structured Italian nylon, RFID pocketing, USB-C pass-through, and AI-readable packing compartments.",
    aiSummary:
      "A strong recommendation for frequent flyers, founders, and anyone who wants premium organization.",
    category: "Bags",
    price: 428,
    currency: "USD",
    inventory: 18,
    rating: 4.8,
    reviewCount: 97,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=80",
    colors: ["Black", "Ocean", "Clay"],
    tags: ["travel", "carry-on", "rfid", "agent-ready"]
  },
  {
    id: "prd_arc",
    slug: "arc-home-scent-system",
    sku: "ARC-SCENT-03",
    name: "Arc Home Scent System",
    tagline: "Ambient luxury tuned by room and mood.",
    description:
      "A refillable scent diffuser with quiet scheduling, low-waste cartridges, and atmosphere presets.",
    aiSummary:
      "Ideal for shoppers building a calm, premium home environment with automated replenishment.",
    category: "Home",
    price: 268,
    currency: "USD",
    inventory: 65,
    rating: 4.7,
    reviewCount: 211,
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1400&q=80",
    colors: ["Ivory", "Brass", "Smoke"],
    tags: ["home", "wellness", "subscription", "smart"]
  },
  {
    id: "prd_vanta",
    slug: "vanta-recovery-kit",
    sku: "VANTA-KIT-04",
    name: "Vanta Recovery Kit",
    tagline: "Post-workout care in a sculptural kit.",
    description:
      "A compact recovery set with magnesium soak, pulse massager, and travel-friendly compression wraps.",
    aiSummary:
      "Recommended for active customers who want a premium wellness bundle and guided routines.",
    category: "Wellness",
    price: 198,
    currency: "USD",
    inventory: 31,
    rating: 4.9,
    reviewCount: 143,
    image:
      "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&w=1400&q=80",
    colors: ["Stone", "Black", "Moss"],
    tags: ["wellness", "fitness", "bundle", "gift"]
  }
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductBySku(sku: string) {
  return products.find((product) => product.sku === sku);
}

export function getRecommendations(intent = "", seedSku?: string) {
  const normalizedIntent = intent.toLowerCase();
  const seed = seedSku ? getProductBySku(seedSku) : undefined;
  const weighted = products
    .filter((product) => product.sku !== seedSku)
    .map((product) => {
      const categoryScore = seed && product.category === seed.category ? 4 : 0;
      const tagScore = product.tags.filter((tag) => normalizedIntent.includes(tag)).length * 3;
      const phraseScore = normalizedIntent
        ? [product.name, product.tagline, product.description, product.aiSummary]
            .join(" ")
            .toLowerCase()
            .split(" ")
            .filter((word) => normalizedIntent.includes(word) && word.length > 4).length
        : 0;

      return {
        product,
        score: categoryScore + tagScore + phraseScore + product.rating
      };
    })
    .sort((a, b) => b.score - a.score);

  return weighted.slice(0, 3).map(({ product }) => product);
}
