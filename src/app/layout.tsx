import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Atlas AI Commerce | Agentic Shopping Platform",
    template: "%s | Atlas AI Commerce"
  },
  description:
    "A premium AI-enabled e-commerce platform with UCP endpoints, Stripe checkout, Supabase-ready data, and agentic shopping flows.",
  keywords: [
    "AI commerce",
    "agentic shopping",
    "UCP commerce",
    "Next.js ecommerce",
    "Stripe checkout",
    "Supabase commerce",
    "Shopify Plus portfolio"
  ],
  openGraph: {
    title: "Atlas AI Commerce",
    description:
      "Premium agent-ready storefront demonstrating AI recommendations, UCP compatibility, dashboards, and checkout.",
    url: siteUrl,
    siteName: "Atlas AI Commerce",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Atlas AI Commerce storefront"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas AI Commerce",
    description: "Agentic shopping storefront built with Next.js, Supabase, Stripe, and Vercel."
  },
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
