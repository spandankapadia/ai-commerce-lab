# AI Commerce Lab

A portfolio-grade, AI-enabled e-commerce platform built with Next.js, TypeScript, Tailwind CSS, Supabase, Stripe, and Vercel. The project demonstrates a premium Shopify Plus-style storefront with agentic shopping flows, Universal Commerce Protocol-style endpoints, SEO foundations, and AI-search readiness.

## Features

- Premium product catalog with product detail pages
- Intent-aware AI product recommendations
- Shopping cart and demo checkout flow
- Stripe Checkout integration point with safe demo fallback
- Supabase-ready data adapter and SQL schema
- Order tracking and customer dashboard concepts
- Inventory management and admin dashboard concepts
- Product schema markup, Open Graph metadata, sitemap, robots.txt, and `llms.txt`
- UCP-compatible commerce API endpoints for shopping agents

## Tech Stack

### Next.js

The app uses the Next.js App Router for pages, route handlers, metadata, sitemap generation, robots.txt generation, and production builds optimized for Vercel.

### TypeScript

The project is written in strict TypeScript. Shared commerce types live in `src/lib/types.ts`, with typed product, cart, order, Stripe, and Supabase helpers.

### Tailwind CSS

Tailwind CSS powers the storefront styling, responsive layouts, dashboard surfaces, and premium retail visual system.

### Stripe Integration

Stripe support is implemented in `src/lib/stripe.ts` and `/api/ucp/checkout`. If `STRIPE_SECRET_KEY` is present, the checkout endpoint can create Stripe Checkout Sessions. Without Stripe keys, it returns a safe demo checkout response for portfolio review.

### Supabase Integration

Supabase support is implemented in `src/lib/supabase.ts`. The app builds without Supabase credentials, while `supabase/schema.sql` provides a starter schema for products, orders, and order items.

## UCP Endpoints

The app exposes agent-readable commerce endpoints:

- `GET /api/ucp/merchant`
- `GET /api/ucp/catalog`
- `GET /api/ucp/availability?sku=NOVA-JACKET-01`
- `GET /api/ucp/cart`
- `POST /api/ucp/cart`
- `GET /api/ucp/checkout`
- `POST /api/ucp/checkout`
- `GET /api/ucp/orders/AT-2048`

Additional operational endpoints:

- `POST /api/recommendations`
- `GET /api/admin/inventory`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run typecheck
```

## Environment Variables

The app does not require secrets to build. Add these for live integrations:

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
4. Add Stripe and Supabase environment variables if enabling live services.
5. Deploy.

CLI deployment:

```bash
npm install -g vercel
vercel login
vercel link
vercel --prod
```

## GitHub Deployment

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/spandankapadia/ai-commerce-lab.git
git push -u origin main
```

Repository URL:

```text
https://github.com/spandankapadia/ai-commerce-lab
```
