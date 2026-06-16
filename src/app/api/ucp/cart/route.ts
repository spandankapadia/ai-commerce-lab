import { NextResponse } from "next/server";
import { priceCart } from "@/lib/cart";
import type { CartLine } from "@/lib/types";

const demoLines: CartLine[] = [
  {
    sku: "NOVA-JACKET-01",
    quantity: 1
  },
  {
    sku: "LUMEN-BAG-02",
    quantity: 1
  }
];

export function GET() {
  return NextResponse.json({
    protocol: "ucp",
    version: "1.0",
    cart: priceCart(demoLines)
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { items?: CartLine[] };
    const cart = priceCart(body.items?.length ? body.items : demoLines);

    return NextResponse.json({
      protocol: "ucp",
      version: "1.0",
      cart
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "invalid_cart",
        message: error instanceof Error ? error.message : "Unable to price cart"
      },
      { status: 400 }
    );
  }
}
