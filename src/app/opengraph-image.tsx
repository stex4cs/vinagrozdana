import { ImageResponse } from "next/og";

export const alt = "Vina Grozdana — Vino kao poezija";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 25% 18%, rgba(216,197,224,0.35), transparent 55%), radial-gradient(circle at 78% 82%, rgba(182,150,200,0.30), transparent 60%), #f4ecf2",
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: "#2b1838",
          position: "relative",
        }}
      >
        {/* corner ornaments */}
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 48,
            width: 110,
            height: 110,
            borderTop: "1px solid #b08d3a",
            borderLeft: "1px solid #b08d3a",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 48,
            width: 110,
            height: 110,
            borderTop: "1px solid #b08d3a",
            borderRight: "1px solid #b08d3a",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 48,
            left: 48,
            width: 110,
            height: 110,
            borderBottom: "1px solid #b08d3a",
            borderLeft: "1px solid #b08d3a",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 48,
            width: 110,
            height: 110,
            borderBottom: "1px solid #b08d3a",
            borderRight: "1px solid #b08d3a",
          }}
        />

        <div
          style={{
            fontSize: 22,
            letterSpacing: 16,
            color: "#6e3f8a",
            textTransform: "uppercase",
            marginBottom: 32,
            display: "flex",
          }}
        >
          Fruška Gora · 2025
        </div>

        <div
          style={{
            fontSize: 132,
            letterSpacing: -2,
            lineHeight: 1,
            display: "flex",
          }}
        >
          Vina <span style={{ fontStyle: "italic", color: "#6e3f8a", marginLeft: 22 }}>Grozdana</span>
        </div>

        {/* central ornament line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 42,
            width: 380,
            height: 2,
            background:
              "linear-gradient(to right, transparent, #b08d3a 18%, #b08d3a 82%, transparent)",
          }}
        />

        <div
          style={{
            marginTop: 36,
            fontSize: 32,
            fontStyle: "italic",
            color: "#4a2560",
            maxWidth: 820,
            textAlign: "center",
            lineHeight: 1.35,
            display: "flex",
          }}
        >
          Vino kao poezija, sećanje kao koren.
        </div>
      </div>
    ),
    { ...size },
  );
}
