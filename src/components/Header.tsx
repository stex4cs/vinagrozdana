"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

type NavKey = (typeof navOrder)[number];

const sectionIdByKey: Record<NavKey, string | null> = {
  home: "pocetak",
  founder: "osnivac",
  brand: "brend",
  assortment: "asortiman",
  partners: "partneri",
  blog: null,
  press: "drugi-o-nama",
  contact: "kontakt",
};

export function Header({ locale, dict }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const pathname = usePathname() ?? "";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const ids = Object.values(sectionIdByKey).filter(
      (id): id is string => Boolean(id),
    );
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) {
      setActiveId(null);
      return;
    }
    const ratios = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        });
        let bestId: string | null = null;
        let bestRatio = 0;
        ratios.forEach((r, id) => {
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        });
        setActiveId(bestRatio > 0 ? bestId : null);
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );
    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [pathname]);

  const blogPath = `/${locale}/${dict.routes.blog}`;
  const isOnBlog = pathname === blogPath || pathname.startsWith(`${blogPath}/`);

  const links = navOrder.map((key) => ({
    key,
    label: dict.nav[key],
    href: navHref(locale, dict.routes[key]),
  }));

  const isActive = (key: NavKey) => {
    if (key === "blog") return isOnBlog;
    if (isOnBlog) return false;
    const id = sectionIdByKey[key];
    return !!id && id === activeId;
  };

  return (
    <header
      className={`sticky top-0 z-50 site-header ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <div className="site-header-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="site-header-inner mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 lg:px-10">
        <div className="site-header-brand">
          <BrandMark locale={locale} size="sm" />
        </div>

        <nav className="hidden lg:flex items-center gap-5 text-[0.92rem]">
          {links.map((link, i) => (
            <span key={link.key} className="flex items-center gap-5">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.key) ? "page" : undefined}
                className={`nav-link ${isActive(link.key) ? "is-active" : ""}`}
              >
                {link.label}
              </Link>
              {i < links.length - 1 && (
                <span aria-hidden className="text-gold/60 text-xs">
                  ✦
                </span>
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
                  aria-current={isActive(link.key) ? "page" : undefined}
                  className={`nav-link ${isActive(link.key) ? "is-active" : ""}`}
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
