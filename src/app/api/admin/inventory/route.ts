import { NextResponse } from "next/server";
import { products } from "@/lib/products";
import { isSupabaseConfigured } from "@/lib/supabase";

export function GET() {
  return NextResponse.json({
    source: isSupabaseConfigured ? "supabase" : "demo-fixture",
    inventory: products.map((product) => ({
      sku: product.sku,
      name: product.name,
      quantity: product.inventory,
      status: product.inventory < 20 ? "reorder" : "healthy",
      reorder_point: 20
    }))
  });
}
