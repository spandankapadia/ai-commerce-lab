import { NextResponse } from "next/server";
import { getRecommendations } from "@/lib/products";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    intent?: string;
    seedSku?: string;
  };

  return NextResponse.json({
    mode: "local-ai-ranking",
    recommendations: getRecommendations(body.intent, body.seedSku)
  });
}
