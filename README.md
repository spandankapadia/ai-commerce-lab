# Atlas AI Commerce

A portfolio-ready AI commerce platform built with Next.js, TypeScript, Tailwind CSS, Supabase-ready adapters, Stripe checkout, and Vercel-friendly route handlers.

## Highlights

- Premium Shopify Plus-style storefront
- AI-powered product recommendation endpoint with local fallback ranking
- Product catalog, cart, checkout, order tracking, inventory, admin dashboard, and customer dashboard
- Universal Commerce Protocol-style endpoints for agentic shopping
- Product schema markup, Open Graph tags, sitemap, robots.txt, and `llms.txt`
- Supabase and Stripe integration points with safe demo behavior when keys are missing

## UCP Endpoints

- `GET /api/ucp/merchant`
- `GET /api/ucp/catalog`
- `GET /api/ucp/availability?sku=NOVA-JACKET-01`
- `GET /api/ucp/cart`
- `POST /api/ucp/cart`
- `GET /api/ucp/checkout`
- `POST /api/ucp/checkout`
- `GET /api/ucp/orders/AT-2048`

## Local Setup

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add Supabase or Stripe keys when you want live services.

## Deployment

Deploy on Vercel, set `NEXT_PUBLIC_SITE_URL` to the production URL, and add Stripe/Supabase environment variables in the Vercel project settings.
