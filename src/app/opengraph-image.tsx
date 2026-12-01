import { ImageResponse } from "next/og";
import { creditExamples, landing } from "@/shared/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const draft = creditExamples[1];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#f5f3ee",
          padding: 56,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 4 }}>
          <div style={{ display: "flex", color: "#f5f3ee" }}>Nr8tr</div>
          <div style={{ display: "flex", color: "#f5a524" }}>TC 00:00:03:14</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            padding: 20,
            background: "#121317",
            borderRadius: 16,
            border: "2px solid #f5a524",
          }}
        >
          <div style={{ display: "flex", fontSize: 52, lineHeight: 1.05, maxWidth: 980 }}>{landing.title}</div>
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 200,
              background: "#000000",
              borderRadius: 8,
              border: "1px solid #3a3d46",
              alignItems: "flex-end",
              padding: 12,
            }}
          >
            <div style={{ display: "flex", color: "#34d399", fontSize: 22 }}>
              {draft.credits} cr · {draft.dollars} · 5s 480p
            </div>
          </div>
        </div>
        <div style={{ display: "flex", color: "#c8cbd2", fontSize: 22 }}>Director monitor · priced before the credit moves</div>
      </div>
    ),
    size,
  );
}