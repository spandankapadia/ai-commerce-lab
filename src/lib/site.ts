export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const merchantProfile = {
  id: "merchant_atlas_ai",
  name: "Atlas AI Commerce",
  legalName: "Atlas AI Commerce Studio LLC",
  description:
    "A premium AI-enabled commerce storefront built for agentic shopping, recommendation APIs, and modern UCP discovery.",
  url: siteUrl,
  supportEmail: "support@atlas-ai-commerce.example",
  currencies: ["USD"],
  regions: ["US"],
  channels: ["web", "ucp", "ai-agent"],
  capabilities: [
    "product_discovery",
    "availability",
    "cart_management",
    "checkout",
    "order_tracking",
    "ai_recommendations"
  ]
};
