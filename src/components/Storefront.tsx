"use client";

import {
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck
} from "lucide-react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import type { Product } from "@/lib/types";

type Props = {
  products: Product[];
};

type CartState = Record<string, number>;

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function Storefront({ products }: Props) {
  const [query, setQuery] = useState("premium travel gear for a founder");
  const [cart, setCart] = useState<CartState>({ [products[0]?.sku ?? ""]: 1 });
  const [activeDashboard, setActiveDashboard] = useState<"customer" | "admin">("customer");

  const recommendations = useMemo(() => {
    const normalized = query.toLowerCase();

    return [...products]
      .map((product) => ({
        product,
        score:
          product.rating +
          product.tags.filter((tag) => normalized.includes(tag)).length * 4 +
          [product.name, product.tagline, product.description, product.aiSummary]
            .join(" ")
            .toLowerCase()
            .split(" ")
            .filter((word) => normalized.includes(word) && word.length > 4).length
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ product }) => product);
  }, [products, query]);

  const cartItems = products
    .filter((product) => cart[product.sku])
    .map((product) => ({
      product,
      quantity: cart[product.sku],
      subtotal: product.price * cart[product.sku]
    }));

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const tax = Math.round(subtotal * 0.0825);
  const shipping = subtotal > 300 ? 0 : 12;
  const total = subtotal + tax + shipping;

  function addToCart(product: Product) {
    setCart((current) => ({
      ...current,
      [product.sku]: Math.min((current[product.sku] || 0) + 1, product.inventory)
    }));
  }

  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-3" aria-label="Atlas AI Commerce home">
            <span className="grid size-10 place-items-center bg-ink text-ivory">
              <Sparkles size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold uppercase tracking-[0.22em]">
                Atlas
              </span>
              <span className="block text-xs text-ink/62">AI Commerce</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-ink/72 md:flex">
            <a href="#catalog">Catalog</a>
            <a href="#ai">AI Recs</a>
            <a href="#ucp">UCP</a>
            <a href="#dashboards">Dashboards</a>
          </nav>
          <a
            href="#checkout"
            className="focus-ring inline-flex items-center gap-2 bg-ink px-4 py-2 text-sm font-semibold text-ivory"
          >
            <ShoppingBag size={16} />
            {cartItems.length}
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 opacity-42">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/24" />
        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl content-center px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 border border-ivory/24 bg-ivory/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
              <Bot size={15} />
              Universal Commerce Protocol Ready
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] md:text-7xl">
              Agentic shopping for premium retail.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/76">
              A next-generation storefront with AI recommendations, live commerce APIs,
              inventory operations, Stripe checkout paths, and dashboards designed to impress
              buyers, agents, and hiring teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="focus-ring inline-flex items-center gap-2 bg-ivory px-5 py-3 font-semibold text-ink"
              >
                <ShoppingBag size={18} />
                Shop catalog
              </a>
              <a
                href="#ucp"
                className="focus-ring inline-flex items-center gap-2 border border-ivory/34 px-5 py-3 font-semibold text-ivory"
              >
                <Bot size={18} />
                View UCP routes
              </a>
            </div>
          </div>
          <div className="mt-12 grid content-end gap-4 md:mt-0">
            <div className="border border-ivory/18 bg-ivory/12 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ivory/70">AI revenue lift model</span>
                <span className="text-sm font-semibold text-brass">+24.8%</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Intent", "Stock", "Margin"].map((label, index) => (
                  <div key={label} className="bg-ivory/10 p-4">
                    <div className="text-2xl font-semibold">{[97, 88, 31][index]}</div>
                    <div className="mt-1 text-xs text-ivory/62">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-ivory p-5 text-ink shadow-soft">
              <div className="flex items-center gap-3">
                <PackageCheck className="text-moss" />
                <div>
                  <p className="font-semibold">Order AT-2048 is in transit</p>
                  <p className="text-sm text-ink/60">Agent notified customer with ETA and care tips.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-7 md:grid-cols-4">
          {[
            ["Next.js", "App Router + SEO"],
            ["Supabase", "Data-ready adapters"],
            ["Stripe", "Checkout route"],
            ["Vercel", "Edge-friendly APIs"]
          ].map(([label, copy]) => (
            <div key={label}>
              <p className="font-semibold">{label}</p>
              <p className="mt-1 text-sm text-ink/58">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
              Product Catalog
            </p>
            <h2 className="mt-3 text-4xl font-semibold">Premium SKUs with agent-readable data.</h2>
          </div>
          <p className="max-w-xl text-ink/62">
            Each product ships with inventory, offer data, Open Graph coverage, and JSON-LD product
            schema for search engines and AI answer systems.
          </p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-4">
          {products.map((product) => (
            <article key={product.sku} className="group bg-white shadow-sm">
              <a href={`/products/${product.slug}`} className="block overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </a>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/48">
                    {product.category}
                  </p>
                  <p className="text-sm font-semibold">{formatter.format(product.price)}</p>
                </div>
                <h3 className="mt-3 text-xl font-semibold">{product.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-ink/62">{product.tagline}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-ink/52">{product.inventory} in stock</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="focus-ring inline-flex items-center gap-2 bg-ink px-3 py-2 text-sm font-semibold text-ivory"
                  >
                    <ShoppingBag size={15} />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ai" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">
              AI Recommendations
            </p>
            <h2 className="mt-3 text-4xl font-semibold">Intent-aware merchandising.</h2>
            <p className="mt-4 leading-7 text-ink/62">
              The local engine scores intent, product traits, inventory, and similarity. The API is
              ready to be upgraded with a hosted model for embeddings, reranking, or tool-calling.
            </p>
            <label className="mt-7 block text-sm font-semibold" htmlFor="intent">
              Shopper intent
            </label>
            <div className="mt-2 flex border border-ink/16 bg-ivory">
              <Search className="ml-3 mt-3 text-ink/46" size={18} />
              <input
                id="intent"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="focus-ring min-w-0 flex-1 bg-transparent px-3 py-3"
              />
            </div>
          </div>
          <div className="grid gap-4">
            {recommendations.map((product, index) => (
              <div key={product.sku} className="grid grid-cols-[92px_1fr_auto] gap-4 border border-ink/10 p-4">
                <img src={product.image} alt="" className="size-[92px] object-cover" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                    Match #{index + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/60">{product.aiSummary}</p>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="focus-ring self-center bg-ink p-3 text-ivory"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="checkout" className="mx-auto grid max-w-7xl gap-7 px-5 py-16 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
            Shopping Cart
          </p>
          <h2 className="mt-3 text-4xl font-semibold">Checkout-ready cart state.</h2>
          <div className="mt-7 grid gap-3">
            {cartItems.map((item) => (
              <div key={item.product.sku} className="grid grid-cols-[72px_1fr_auto] gap-4 bg-white p-4">
                <img src={item.product.image} alt="" className="size-[72px] object-cover" />
                <div>
                  <p className="font-semibold">{item.product.name}</p>
                  <p className="mt-1 text-sm text-ink/58">
                    Qty {item.quantity} · {item.product.sku}
                  </p>
                </div>
                <p className="font-semibold">{formatter.format(item.subtotal)}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="bg-ink p-6 text-ivory">
          <h3 className="text-2xl font-semibold">Order Summary</h3>
          <div className="mt-6 grid gap-3 text-sm">
            <SummaryRow label="Subtotal" value={formatter.format(subtotal)} />
            <SummaryRow label="Estimated tax" value={formatter.format(tax)} />
            <SummaryRow label="Shipping" value={shipping === 0 ? "Included" : formatter.format(shipping)} />
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-ivory/16 pt-5 text-xl font-semibold">
            <span>Total</span>
            <span>{formatter.format(total)}</span>
          </div>
          <a
            href="/api/ucp/checkout"
            className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 bg-ivory px-5 py-3 font-semibold text-ink"
          >
            <CreditCard size={18} />
            Stripe checkout API
          </a>
          <p className="mt-4 text-sm leading-6 text-ivory/62">
            Add Stripe keys to create live Checkout Sessions; without keys the endpoint returns a
            portfolio-safe demo response.
          </p>
        </aside>
      </section>

      <section id="ucp" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">
                UCP Compatibility
              </p>
              <h2 className="mt-3 text-4xl font-semibold">Agent-readable commerce endpoints.</h2>
            </div>
            <p className="max-w-xl text-ink/62">
              These routes expose merchant, catalog, cart, checkout, inventory, and order state for
              AI shopping agents and protocol evaluators.
            </p>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              ["/api/ucp/merchant", "Merchant profile"],
              ["/api/ucp/catalog", "Product catalog"],
              ["/api/ucp/availability", "Availability"],
              ["/api/ucp/cart", "Cart"],
              ["/api/ucp/checkout", "Checkout"],
              ["/api/ucp/orders/AT-2048", "Order status"]
            ].map(([href, label]) => (
              <a key={href} href={href} className="group border border-ink/12 p-5 hover:bg-ivory">
                <p className="font-semibold">{label}</p>
                <p className="mt-2 break-all text-sm text-ink/52">{href}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="dashboards" className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
              Operations
            </p>
            <h2 className="mt-3 text-4xl font-semibold">Customer and admin dashboards.</h2>
          </div>
          <div className="grid grid-cols-2 border border-ink/12 bg-white p-1">
            {(["customer", "admin"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveDashboard(tab)}
                className={clsx(
                  "focus-ring px-5 py-2 text-sm font-semibold capitalize",
                  activeDashboard === tab ? "bg-ink text-ivory" : "text-ink/64"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {(activeDashboard === "customer" ? customerCards : adminCards).map((card) => (
            <div key={card.title} className="bg-white p-6 shadow-sm">
              <card.icon className="text-ocean" />
              <h3 className="mt-5 text-xl font-semibold">{card.title}</h3>
              <p className="mt-2 min-h-14 text-sm leading-6 text-ink/62">{card.copy}</p>
              <p className="mt-6 text-3xl font-semibold">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-ink px-5 py-10 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
          <p className="font-semibold">Atlas AI Commerce</p>
          <p className="max-w-2xl text-sm leading-6 text-ivory/62">
            Built for portfolio review: SEO, GEO/AEO content, UCP APIs, premium merchandising,
            agentic recommendations, dashboards, Supabase adapters, Stripe checkout, and Vercel
            deployment readiness.
          </p>
        </div>
      </footer>
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-ivory/72">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

const customerCards = [
  {
    title: "Order Tracking",
    copy: "Shipment stages, ETA, care instructions, and proactive agent notifications.",
    value: "AT-2048",
    icon: Truck
  },
  {
    title: "Personal AI Stylist",
    copy: "Intent memory and recommendation context for replenishment and gifting.",
    value: "97%",
    icon: Bot
  },
  {
    title: "Trusted Checkout",
    copy: "Stripe-ready payment flow with clean fallback behavior for demo mode.",
    value: "$707",
    icon: ShieldCheck
  }
];

const adminCards = [
  {
    title: "Inventory Health",
    copy: "Low-stock alerts, replenishment thresholds, and SKU availability exposed to UCP.",
    value: "91%",
    icon: Boxes
  },
  {
    title: "Revenue Intelligence",
    copy: "AI-assisted merchandising insights across margin, demand, and conversion.",
    value: "+24.8%",
    icon: BarChart3
  },
  {
    title: "Fulfillment SLA",
    copy: "Order allocation, packing stages, and operational status in one control surface.",
    value: "99.1%",
    icon: LayoutDashboard
  }
];
