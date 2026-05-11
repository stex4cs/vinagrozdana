import Link from "next/link";
import { CornerOrnament, Ornament } from "@/components/Ornament";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { defaultLocale } from "@/lib/i18n";

export const metadata = {
  title: "Stranica nije pronađena · Vina Grozdana",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-lilac-veil min-h-[100svh] flex items-center">
      <HeroAtmosphere />
      <CornerOrnament className="absolute top-6 left-6 text-gold/60 z-10" size={120} />
      <CornerOrnament className="absolute top-6 right-6 text-gold/60 -scale-x-100 z-10" size={120} />
      <CornerOrnament className="absolute bottom-8 left-6 text-gold/60 -scale-y-100 z-10" size={120} />
      <CornerOrnament className="absolute bottom-8 right-8 text-gold/60 -scale-100 z-10" size={120} />

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10 py-24 text-center fade-rise">
        <p className="font-wordmark text-[0.78rem] tracking-[0.42em] text-lilac-deep">
          404 · Errare humanum est
        </p>

        <h1 className="display-hero mt-8">
          <span className="block">Strana se</span>
          <span className="block">
            <em>izgubila u podrumu.</em>
          </span>
        </h1>

        <Ornament className="text-gold mx-auto mt-10" width={240} />

        <p className="lead mt-10 max-w-xl mx-auto">
          Možda je etiketa izbledela, možda je flaša otvorena prerano.
          Vratite se na početak i pronađite drugu priču.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={`/${defaultLocale}`} className="btn-solid">
            Početna
          </Link>
          <Link href={`/${defaultLocale}#asortiman`} className="btn-ghost">
            Asortiman
          </Link>
        </div>

        <p className="mt-16 italic text-aubergine/55 text-sm">
          The page got lost in the cellar — return home or browse the wines.
        </p>
      </div>
    </section>
  );
}
