# Vercel Deployment Checklist

## Local Verification

- [ ] Run `npm install`
- [ ] Run `npm run build`
- [ ] Confirm the homepage compiles
- [ ] Confirm product pages compile
- [ ] Confirm product catalog renders
- [ ] Confirm cart pricing works
- [ ] Confirm checkout endpoint loads in demo mode or Stripe mode
- [ ] Confirm UCP endpoints respond
- [ ] Confirm `/sitemap.xml` generates
- [ ] Confirm `/robots.txt` generates
- [ ] Confirm no required build-time environment variables are missing

## Environment Variables

The app builds without required secrets. Add these in Vercel when enabling live integrations:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`

## GitHub Push

```bash
git init
git add .
git commit -m "Initial AI commerce platform"
git branch -M main
git remote add origin https://github.com/spandankapadia/ai-commerce-lab.git
git push -u origin main
```

## Vercel Deployment

```bash
npm install -g vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_SITE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add STRIPE_SECRET_KEY production
vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
vercel env add STRIPE_WEBHOOK_SECRET production
vercel --prod
```

If you connect the GitHub repo in the Vercel dashboard, every push to `main` can deploy automatically.
