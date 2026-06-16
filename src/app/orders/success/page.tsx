import { CheckCircle2, Sparkles } from "lucide-react";

export const metadata = {
  title: "Order Confirmed",
  description: "Order confirmation for Atlas AI Commerce."
};

export default function OrderSuccessPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-5 text-ink">
      <section className="max-w-xl bg-white p-8 text-center shadow-sm">
        <span className="mx-auto grid size-14 place-items-center bg-moss text-white">
          <CheckCircle2 size={26} />
        </span>
        <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-clay">
          <Sparkles size={16} />
          Order confirmed
        </p>
        <h1 className="mt-3 text-4xl font-semibold">Your demo order is ready for tracking.</h1>
        <p className="mt-4 leading-7 text-ink/62">
          The order status API is available at `/api/ucp/orders/AT-2048` for storefronts and
          shopping agents.
        </p>
        <a
          href="/api/ucp/orders/AT-2048"
          className="mt-7 inline-flex bg-ink px-5 py-3 font-semibold text-ivory"
        >
          View order status JSON
        </a>
      </section>
    </main>
  );
}
