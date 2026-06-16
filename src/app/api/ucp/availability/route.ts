import { NextResponse } from "next/server";
import { getProductBySku, products } from "@/lib/products";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sku = searchParams.get("sku");
  const selectedProducts = sku ? [getProductBySku(sku)].filter(Boolean) : products;

  return NextResponse.json({
    protocol: "ucp",
    version: "1.0",
    availability: selectedProducts.map((product) => ({
      sku: product!.sku,
      available: product!.inventory > 0,
      quantity: product!.inventory,
      fulfillment: {
        ships_from: "US",
        estimated_delivery_days: product!.inventory > 0 ? [2, 5] : null
      }
    }))
  });
}
