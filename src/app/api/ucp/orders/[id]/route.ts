import { NextResponse } from "next/server";
import type { OrderStatus } from "@/lib/types";

type Props = {
  params: Promise<{ id: string }>;
};

const timeline: Array<{ status: OrderStatus; label: string; completed: boolean }> = [
  { status: "received", label: "Order received", completed: true },
  { status: "allocated", label: "Inventory allocated", completed: true },
  { status: "packed", label: "Packed by fulfillment", completed: true },
  { status: "in_transit", label: "In transit", completed: true },
  { status: "delivered", label: "Delivered", completed: false }
];

export async function GET(_request: Request, { params }: Props) {
  const { id } = await params;

  return NextResponse.json({
    protocol: "ucp",
    version: "1.0",
    order: {
      id,
      status: "in_transit",
      carrier: "Atlas Priority",
      tracking_number: "ATL2048DEMO",
      estimated_delivery: "2026-06-20",
      timeline,
      agent_updates: [
        "Customer notified with delivery window.",
        "Care instructions queued for delivery day.",
        "Related refill recommendation suppressed until after delivery."
      ]
    }
  });
}
