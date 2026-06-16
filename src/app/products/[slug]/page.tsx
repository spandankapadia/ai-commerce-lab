import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShoppingBag, Sparkles, Star } from "lucide-react";
import { getProductBySlug, products } from "@/lib/products";
import { productJsonLd } from "@/lib/schema";
import { siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: product.aiSummary,
    alternates: {
      canonical: `${siteUrl}/products/${product.slug}`
    },
    openGraph: {
      title: product.name,
      description: product.aiSummary,
      url: `${siteUrl}/products/${product.slug}`,
      images: [
        {
          url: product.image,
          width: 1400,
          height: 1000,
          alt: product.name
        }
      ],
      type: "website"
    }
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <header className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-3 font-semibold">
            <span className="grid size-10 place-items-center bg-ink text-ivory">
              <Sparkles size={18} />
            </span>
            Atlas AI Commerce
          </a>
          <a href="/#catalog" className="text-sm font-semibold text-ink/64">
            Back to catalog
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[0.95fr_1.05fr]">
        <img src={product.image} alt={product.name} className="aspect-[4/5] w-full object-cover" />
        <div className="self-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
            {product.category}
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-none">{product.name}</h1>
          <p className="mt-4 text-xl text-ink/64">{product.tagline}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="text-3xl font-semibold">{formatter.format(product.price)}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-moss">
              <Star size={16} fill="currentColor" />
              {product.rating} ({product.reviewCount})
            </span>
            <span className="text-sm text-ink/52">{product.inventory} in stock</span>
          </div>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/66">{product.description}</p>
          <div className="mt-7 bg-white p-5">
            <p className="inline-flex items-center gap-2 font-semibold">
              <Sparkles size={18} className="text-ocean" />
              AI commerce summary
            </p>
            <p className="mt-2 leading-7 text-ink/62">{product.aiSummary}</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="bg-white px-3 py-2 text-sm font-semibold text-ink/66">
                {tag}
              </span>
            ))}
          </div>
          <a
            href="/#checkout"
            className="mt-8 inline-flex items-center gap-2 bg-ink px-5 py-3 font-semibold text-ivory"
          >
            <ShoppingBag size={18} />
            Add through storefront
          </a>
        </div>
      </section>
    </main>
  );
}
