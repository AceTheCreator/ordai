import { ImageResponse } from "next/og";
import { config, headlines } from "@/content/site";
import { plain } from "@/lib/text";

export const dynamic = "force-static";
export const alt = `${config.name}: AI agency`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, rgba(255,106,43,0.45), #0b0b0a 55%)",
          color: "#efece5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              border: "5px solid #efece5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#ff6a2b" }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -2 }}>ordai</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1, maxWidth: 950 }}>
          {plain(headlines[config.headline])}
        </div>
        <div style={{ fontSize: 26, color: "#8c897f", letterSpacing: 2, textTransform: "uppercase" }}>
          AI agents · Automation · Design · Build · Run
        </div>
      </div>
    ),
    size,
  );
}
