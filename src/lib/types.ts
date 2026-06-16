export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  tagline: string;
  description: string;
  aiSummary: string;
  category: string;
  price: number;
  currency: "USD";
  inventory: number;
  rating: number;
  reviewCount: number;
  image: string;
  colors: string[];
  tags: string[];
  stripePriceId?: string;
};

export type CartLine = {
  sku: string;
  quantity: number;
};

export type OrderStatus =
  | "received"
  | "allocated"
  | "packed"
  | "in_transit"
  | "delivered";
