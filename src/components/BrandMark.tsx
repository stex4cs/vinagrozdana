import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type BrandMarkProps = {
  locale: Locale;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { wordmark: "text-[0.72rem]", subline: "text-[1.05rem]", icon: 28 },
  md: { wordmark: "text-[0.85rem]", subline: "text-[1.4rem]", icon: 38 },
  lg: { wordmark: "text-[1rem]", subline: "text-[2rem]", icon: 56 },
};

export function BrandMark({
  locale,
  variant = "dark",
  size = "md",
}: BrandMarkProps) {
  const tone = variant === "dark" ? "text-aubergine" : "text-cream-soft";
  const accent = variant === "dark" ? "text-lilac-deep" : "text-gold-soft";
  const s = sizes[size];

  return (
    <Link
      href={`/${locale}`}
      aria-label="Vina Grozdana"
      className={`group inline-flex flex-col items-center gap-1 ${tone}`}
    >
      <GrapeCluster className={accent} size={s.icon} />
      <span
        className={`font-wordmark ${s.wordmark} tracking-[0.36em] opacity-80`}
      >
        Vina
      </span>
      <span
        className={`font-wordmark ${s.subline} tracking-[0.2em] leading-none`}
      >
        Grozdana
      </span>
    </Link>
  );
}

function GrapeCluster({
  size = 38,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* tendril */}
      <path
        d="M32 6 C 28 10, 36 14, 32 18"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      {/* leaf */}
      <path
        d="M32 14 C 22 14, 16 8, 14 12 C 16 18, 24 20, 32 18"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
        opacity="0.85"
      />
      {/* grape cluster — five rows of berries forming a triangular cluster */}
      {[
        [32, 22],
        [26, 28],
        [38, 28],
        [22, 34],
        [32, 34],
        [42, 34],
        [26, 40],
        [38, 40],
        [32, 46],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="3.2"
          fill="currentColor"
          opacity={0.92}
        />
      ))}
      {/* small highlights on berries */}
      {[
        [32, 22],
        [26, 28],
        [38, 28],
        [22, 34],
        [32, 34],
        [42, 34],
        [26, 40],
        [38, 40],
        [32, 46],
      ].map(([cx, cy], i) => (
        <circle
          key={`h-${i}`}
          cx={cx - 0.9}
          cy={cy - 0.9}
          r="0.7"
          fill="rgba(255,255,255,0.6)"
        />
      ))}
    </svg>
  );
}
