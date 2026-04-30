"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navHref, type Dictionary, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const navOrder = [
  "home",
  "founder",
  "brand",
  "assortment",
  "partners",
  "blog",
  "press",
  "contact",
] as const;

export function Header({ locale, dict }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = navOrder.map((key) => ({
    key,
    label: dict.nav[key],
    href: navHref(locale, dict.routes[key]),
  }));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-soft/92 backdrop-blur-md border-b border-taupe/40 shadow-[0_1px_0_rgba(110,63,138,0.05)]"
          : "bg-cream-soft/0 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <BrandMark locale={locale} size="sm" />

        <nav className="hidden lg:flex items-center gap-6 text-[0.92rem]">
          {links.map((link, i) => (
            <span key={link.key} className="flex items-center gap-6">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-aubergine/85 transition-colors hover:text-lilac-deep"
              >
                {link.label}
              </Link>
              {i < links.length - 1 && (
                <span aria-hidden className="text-gold/60 text-xs">✦</span>
              )}
            </span>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LanguageSwitcher locale={locale} />
        </div>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-taupe/60 text-aubergine"
        >
          <span className="sr-only">Menu</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            {open ? (
              <path
                d="M5 5 L 15 15 M15 5 L 5 15"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path d="M3 6 L 17 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M3 10 L 17 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M3 14 L 17 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-taupe/40 bg-cream-soft px-6 py-6">
          <ul className="flex flex-col gap-4 text-lg">
            {links.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-aubergine hover:text-lilac-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-taupe/40 pt-5">
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      )}
    </header>
  );
}
