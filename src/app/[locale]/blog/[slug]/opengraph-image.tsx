import { ImageResponse } from "next/og";
import { getPost, posts } from "@/lib/content/posts";
import { isLocale, locales } from "@/lib/i18n";

export const alt = "Vina Grozdana — Beleške iz podruma";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug })),
  );
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function Image({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "sr";
  const post = getPost(slug);
  if (!post) {
    return new ImageResponse(<div>Not found</div>, { ...size });
  }

  const dateFormatter = new Intl.DateTimeFormat(
    locale === "sr" ? "sr-Latn-RS" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ece0ea",
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: "#2b1838",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 440,
            height: 440,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(212,184,120,0.3), transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -100,
            width: 440,
            height: 440,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(110,63,138,0.3), transparent 70%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 48,
            left: 48,
            width: 100,
            height: 100,
            borderTop: "1px solid #b08d3a",
            borderLeft: "1px solid #b08d3a",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 48,
            width: 100,
            height: 100,
            borderBottom: "1px solid #b08d3a",
            borderRight: "1px solid #b08d3a",
          }}
        />

        <div
          style={{
            padding: 96,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: 12,
              color: "#6e3f8a",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Vina Grozdana · {locale === "sr" ? "Beleške" : "Journal"}
          </div>

          <div
            style={{
              fontSize: 72,
              lineHeight: 1.08,
              marginTop: 28,
              maxWidth: 1000,
              letterSpacing: -1,
              display: "flex",
            }}
          >
            {post.title[locale]}
          </div>

          <div
            style={{
              marginTop: 36,
              width: 280,
              height: 1,
              background:
                "linear-gradient(to right, transparent, #b08d3a 18%, #b08d3a 82%, transparent)",
            }}
          />

          <div
            style={{
              marginTop: 30,
              fontSize: 26,
              fontStyle: "italic",
              color: "#2b1838aa",
              display: "flex",
              gap: 24,
            }}
          >
            <span>{dateFormatter.format(new Date(post.date))}</span>
            <span style={{ color: "#b08d3a" }}>·</span>
            <span>{post.author}</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
