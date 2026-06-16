import { NextResponse } from "next/server";
import { priceCart } from "@/lib/cart";
import { getProductBySku } from "@/lib/products";
import { siteUrl } from "@/lib/site";
import { isStripeConfigured, stripe } from "@/lib/stripe";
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
    checkout: {
      method: "POST",
      url: `${siteUrl}/api/ucp/checkout`,
      accepts: {
        items: [{ sku: "NOVA-JACKET-01", quantity: 1 }]
      },
      demo: !isStripeConfigured
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { items?: CartLine[] };
    const items = body.items?.length ? body.items : demoLines;
    const cart = priceCart(items);

    if (!stripe) {
      return NextResponse.json({
        protocol: "ucp",
        version: "1.0",
        mode: "demo",
        checkout: {
          id: `demo_checkout_${Date.now()}`,
          url: `${siteUrl}/checkout/demo`,
          cart,
          message: "Add STRIPE_SECRET_KEY to create live Stripe Checkout Sessions."
        }
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${siteUrl}/orders/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/#checkout`,
      line_items: items.map((item) => {
        const product = getProductBySku(item.sku);

        if (!product) {
          throw new Error(`Unknown SKU: ${item.sku}`);
        }

        return {
          quantity: item.quantity,
          price_data: {
            currency: product.currency.toLowerCase(),
            unit_amount: product.price * 100,
            product_data: {
              name: product.name,
              description: product.tagline,
              images: [product.image],
              metadata: {
                sku: product.sku
              }
            }
          }
        };
      })
    });

    return NextResponse.json({
      protocol: "ucp",
      version: "1.0",
      mode: "stripe",
      checkout: {
        id: session.id,
        url: session.url,
        cart
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "checkout_failed",
        message: error instanceof Error ? error.message : "Unable to create checkout"
      },
      { status: 400 }
    );
  }
}
