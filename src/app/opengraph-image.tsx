import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Atlas AI Commerce storefront";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111214",
          color: "#f7f3ea",
          padding: 64,
          fontFamily: "Arial"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span>Atlas AI Commerce</span>
          <span>UCP Ready</span>
        </div>
        <div>
          <div style={{ color: "#b58d4e", fontSize: 30, marginBottom: 20 }}>
            Next-generation agentic shopping
          </div>
          <div style={{ fontSize: 86, fontWeight: 700, lineHeight: 0.94, maxWidth: 900 }}>
            Premium AI storefront for modern commerce.
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 26, color: "#d9d1c1" }}>
          <span>Next.js</span>
          <span>Supabase</span>
          <span>Stripe</span>
          <span>Vercel</span>
        </div>
      </div>
    ),
    size
  );
}
