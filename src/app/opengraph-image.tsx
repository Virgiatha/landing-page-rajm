import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.company.name;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          alignItems: "center",
          background: "#ffffff",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", fontSize: 160, fontWeight: 800, letterSpacing: -4 }}>
          <span style={{ color: "#0B2A9C" }}>RA</span>
          <span style={{ color: "#C4081A" }}>JM</span>
        </div>
        <div style={{ marginTop: 16, fontSize: 42, fontWeight: 700, color: "#3A3A3A" }}>
          PT Rian Anugrah Jaya Mandiri
        </div>
        <div style={{ marginTop: 10, fontSize: 28, color: "#5b6472" }}>
          Jasa Hauling Pertambangan Batu Bara
        </div>
      </div>
    ),
    size,
  );
}
