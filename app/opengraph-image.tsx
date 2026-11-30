import { ImageResponse } from "next/og";

export const alt = "Mazeen Chawdhury, full stack engineer in New York City";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#000000",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="72" height="72" viewBox="0 0 32 32">
          <path d="M16 7A9 9 0 1 0 25 16" fill="none" stroke="#8fd6ff" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M23 5.4Q23.3 8.7 26.6 9Q23.3 9.3 23 12.6Q22.7 9.3 19.4 9Q22.7 8.7 23 5.4Z" fill="#d4efff" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>Mazeen Chawdhury</div>
          <div style={{ fontSize: 36, color: "#a3a3a3" }}>Full stack engineer and designer in New York City</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8fd6ff" }}>Shipped for City World Ford, Hyundai and Toyota</div>
      </div>
    ),
    size,
  );
}
