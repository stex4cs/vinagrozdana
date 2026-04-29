"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeShort, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  variant?: "dark" | "light";
};

export function LanguageSwitcher({ locale, variant = "dark" }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const segments = pathname.split("/").filter(Boolean);
  const rest = segments.slice(1).join("/");

  const baseTone =
    variant === "dark" ? "text-aubergine/70" : "text-cream-soft/70";
  const activeTone =
    variant === "dark"
      ? "text-lilac-deep hover:text-lilac-deep"
      : "text-gold-soft hover:text-gold-soft";
  const hoverTone =
    variant === "dark" ? "hover:text-lilac-deep" : "hover:text-gold-soft";

  return (
    <div
      className={`font-wordmark text-[0.72rem] tracking-[0.36em] flex items-center gap-3 ${baseTone}`}
    >
      {locales.map((loc, i) => {
        const target = rest ? `/${loc}/${rest}` : `/${loc}`;
        const isActive = loc === locale;
        return (
          <span key={loc} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="opacity-40">·</span>}
            <Link
              href={target}
              className={`transition-colors ${
                isActive ? `${activeTone} font-medium` : hoverTone
              }`}
              aria-current={isActive ? "true" : undefined}
            >
              {localeShort[loc]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
