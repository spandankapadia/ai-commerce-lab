import { getProductBySku } from "@/lib/products";
import type { CartLine } from "@/lib/types";

export function priceCart(lines: CartLine[]) {
  const items = lines.map((line) => {
    const product = getProductBySku(line.sku);

    if (!product) {
      throw new Error(`Unknown SKU: ${line.sku}`);
    }

    const quantity = Math.max(1, Math.min(line.quantity, product.inventory));

    return {
      ...line,
      quantity,
      product,
      subtotal: product.price * quantity,
      available: product.inventory >= quantity
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const estimatedTax = Math.round(subtotal * 0.0825 * 100) / 100;
  const shipping = subtotal > 300 ? 0 : 12;
  const total = subtotal + estimatedTax + shipping;

  return {
    id: `cart_${Date.now()}`,
    items,
    subtotal,
    estimatedTax,
    shipping,
    total,
    currency: "USD" as const
  };
}
