import { ImageResponse } from "next/og";
import { getWine, wines } from "@/lib/content/wines";
import { isLocale, locales } from "@/lib/i18n";

export const alt = "Vina Grozdana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    wines.map((wine) => ({ locale, slug: wine.slug })),
  );
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

const palettes: Record<
  string,
  { bg: string; ink: string; accent: string; soft: string }
> = {
  osveta: {
    bg: "#ece0ea",
    ink: "#2b1838",
    accent: "#6b1a2c",
    soft: "#6e3f8a",
  },
  "nije-kraj": {
    bg: "#2b1838",
    ink: "#f4ecf2",
    accent: "#d4b878",
    soft: "#d4b878",
  },
  grozdana: {
    bg: "#f4ecf2",
    ink: "#2b1838",
    accent: "#6e3f8a",
    soft: "#b08d3a",
  },
};

export default async function Image({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "sr";
  const wine = getWine(slug);
  if (!wine) {
    return new ImageResponse(<div>Not found</div>, { ...size });
  }
  const p = palettes[wine.slug] ?? palettes.grozdana;
  const isDark = wine.slug === "nije-kraj";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: p.bg,
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: p.ink,
          position: "relative",
        }}
      >
        {/* atmospheric orb */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -100,
            width: 440,
            height: 440,
            borderRadius: 9999,
            background: `radial-gradient(circle, ${p.soft}30, transparent 70%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -120,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: `radial-gradient(circle, ${p.accent}25, transparent 70%)`,
          }}
        />

        {/* corner ornaments */}
        <div style={cornerTL(p.accent)} />
        <div style={cornerTR(p.accent)} />
        <div style={cornerBL(p.accent)} />
        <div style={cornerBR(p.accent)} />

        <div
          style={{
            width: "100%",
            height: "100%",
            padding: 96,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: 14,
              color: p.soft,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Vina Grozdana · {wine.vintage}
          </div>

          <div
            style={{
              fontSize: 18,
              letterSpacing: 10,
              color: p.accent,
              textTransform: "uppercase",
              marginTop: 18,
              display: "flex",
            }}
          >
            {wine.kindLabel[locale]}
          </div>

          <div
            style={{
              fontSize: 168,
              lineHeight: 1,
              fontStyle: "italic",
              color: isDark ? p.soft : p.soft,
              marginTop: 32,
              letterSpacing: -2,
              display: "flex",
            }}
          >
            {wine.name[locale]}
          </div>

          <div
            style={{
              marginTop: 32,
              width: 320,
              height: 1,
              background: `linear-gradient(to right, transparent, ${p.accent} 18%, ${p.accent} 82%, transparent)`,
            }}
          />

          <div
            style={{
              marginTop: 36,
              fontSize: 30,
              fontStyle: "italic",
              maxWidth: 880,
              lineHeight: 1.3,
              color: isDark ? "#f4ecf2cc" : "#2b1838cc",
              display: "flex",
            }}
          >
            {wine.tagline[locale]}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

function cornerTL(color: string) {
  return {
    position: "absolute" as const,
    top: 48,
    left: 48,
    width: 110,
    height: 110,
    borderTop: `1px solid ${color}`,
    borderLeft: `1px solid ${color}`,
  };
}
function cornerTR(color: string) {
  return {
    position: "absolute" as const,
    top: 48,
    right: 48,
    width: 110,
    height: 110,
    borderTop: `1px solid ${color}`,
    borderRight: `1px solid ${color}`,
  };
}
function cornerBL(color: string) {
  return {
    position: "absolute" as const,
    bottom: 48,
    left: 48,
    width: 110,
    height: 110,
    borderBottom: `1px solid ${color}`,
    borderLeft: `1px solid ${color}`,
  };
}
function cornerBR(color: string) {
  return {
    position: "absolute" as const,
    bottom: 48,
    right: 48,
    width: 110,
    height: 110,
    borderBottom: `1px solid ${color}`,
    borderRight: `1px solid ${color}`,
  };
}
