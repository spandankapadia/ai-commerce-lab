import { NextResponse } from "next/server";
import { merchantProfile } from "@/lib/site";

export function GET() {
  return NextResponse.json({
    protocol: "ucp",
    version: "1.0",
    merchant: merchantProfile
  });
}
