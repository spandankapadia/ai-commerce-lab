import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export function GET() {
  return NextResponse.json({
    protocol: "ucp",
    version: "1.0",
    count: products.length,
    products: products.map((product) => ({
      id: product.id,
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      description: product.description,
      ai_summary: product.aiSummary,
      category: product.category,
      price: {
        amount: product.price,
        currency: product.currency
      },
      inventory: {
        available: product.inventory > 0,
        quantity: product.inventory
      },
      media: [product.image],
      attributes: {
        colors: product.colors,
        tags: product.tags,
        rating: product.rating,
        review_count: product.reviewCount
      }
    }))
  });
}
