import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.fullName} — AI Developer & Software Engineer Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background:
            "radial-gradient(900px 500px at 100% 0%, rgba(34,211,238,0.22), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(52,211,153,0.22), transparent 60%), #07090c",
          color: "#eef2f6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6ee7b7",
          }}
        >
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
            {site.fullName}
          </div>
          <div style={{ fontSize: 34, color: "#b4bfcb", maxWidth: 900 }}>
            {site.title}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#7d8a99" }}>
          {site.location} · Laravel · MySQL · Redis · Data Analytics
        </div>
      </div>
    ),
    { ...size },
  );
}
