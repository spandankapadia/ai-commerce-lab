import { CreditCard, LockKeyhole, Sparkles } from "lucide-react";
import { products } from "@/lib/products";

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export const metadata = {
  title: "Demo Checkout",
  description: "Demo Stripe checkout page for Atlas AI Commerce."
};

export default function DemoCheckoutPage() {
  const items = products.slice(0, 2);
  const subtotal = items.reduce((sum, product) => sum + product.price, 0);
  const tax = Math.round(subtotal * 0.0825);
  const total = subtotal + tax;

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-3 font-semibold">
            <span className="grid size-10 place-items-center bg-ink text-ivory">
              <Sparkles size={18} />
            </span>
            Atlas AI Commerce
          </a>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-moss">
            <LockKeyhole size={16} />
            Demo secure checkout
          </span>
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-12 lg:grid-cols-[1fr_0.75fr]">
        <div className="bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
            Checkout
          </p>
          <h1 className="mt-3 text-4xl font-semibold">Review your order.</h1>
          <div className="mt-7 grid gap-4">
            {items.map((product) => (
              <div key={product.sku} className="grid grid-cols-[72px_1fr_auto] gap-4 border-b border-ink/10 pb-4">
                <img src={product.image} alt="" className="size-[72px] object-cover" />
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="mt-1 text-sm text-ink/58">{product.sku}</p>
                </div>
                <p className="font-semibold">{formatter.format(product.price)}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="bg-ink p-6 text-ivory">
          <CreditCard size={28} className="text-brass" />
          <h2 className="mt-5 text-2xl font-semibold">Stripe-ready summary</h2>
          <div className="mt-6 grid gap-3 text-sm text-ivory/72">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatter.format(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated tax</span>
              <span>{formatter.format(tax)}</span>
            </div>
          </div>
          <div className="mt-6 flex justify-between border-t border-ivory/16 pt-5 text-xl font-semibold">
            <span>Total</span>
            <span>{formatter.format(total)}</span>
          </div>
          <p className="mt-6 text-sm leading-6 text-ivory/62">
            This demo page confirms the checkout route loads without secrets. Add Stripe keys in
            Vercel to redirect shoppers to live Stripe Checkout Sessions.
          </p>
          <a
            href="/orders/success"
            className="mt-6 inline-flex w-full items-center justify-center bg-ivory px-5 py-3 font-semibold text-ink"
          >
            Complete demo order
          </a>
        </aside>
      </section>
    </main>
  );
}
