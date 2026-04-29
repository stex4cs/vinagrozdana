import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { Ornament } from "./Ornament";
import type { Dictionary, Locale } from "@/lib/i18n";

const INSTAGRAM_URL = "https://www.instagram.com/vina.grozdana/";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: Props) {
  const year = new Date().getFullYear();

  const navKeys = [
    "home",
    "founder",
    "brand",
    "assortment",
    "partners",
    "blog",
    "press",
    "contact",
  ] as const;

  return (
    <footer className="mt-24 bg-aubergine-grain text-cream-soft">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 pt-16 pb-10">
        <div className="flex flex-col items-center gap-6">
          <BrandMark locale={locale} variant="light" size="lg" />
          <p className="text-center text-cream-soft/80 max-w-md italic">
            {dict.footer.builtBy}
          </p>
          <Ornament className="text-gold-soft" width={220} />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 text-cream-soft/85">
          <div>
            <h4 className="eyebrow text-gold-soft mb-4">
              {dict.footer.quickLinks}
            </h4>
            <ul className="space-y-2">
              {navKeys.map((key) => {
                const href =
                  dict.routes[key] === ""
                    ? `/${locale}`
                    : `/${locale}/${dict.routes[key]}`;
                return (
                  <li key={key}>
                    <Link
                      href={href}
                      className="hover:text-gold-soft transition-colors"
                    >
                      {dict.nav[key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-gold-soft mb-4">
              {dict.footer.follow}
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-soft transition-colors"
                >
                  Instagram · @vina.grozdana
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/nije.kraj.poezija/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-soft transition-colors"
                >
                  Instagram · @nije.kraj.poezija
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-gold-soft mb-4">
              {dict.footer.legal}
            </h4>
            <p className="text-sm leading-relaxed text-cream-soft/70">
              {dict.footer.age}
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-cream-soft/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-cream-soft/60">
          <span>
            © {year} Vina Grozdana. {dict.footer.rights}
          </span>
          <span className="font-wordmark text-[0.7rem] tracking-[0.32em] text-gold-soft/80">
            Fruška Gora · Srbija
          </span>
        </div>
      </div>
    </footer>
  );
}
