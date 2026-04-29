import Link from "next/link";
import { Ornament } from "@/components/Ornament";
import { defaultLocale } from "@/lib/i18n";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-parchment-grain">
      <p className="font-wordmark text-[0.78rem] tracking-[0.32em] text-burgundy">
        404
      </p>
      <h1 className="font-serif text-5xl md:text-6xl text-aubergine mt-4">
        Stranica nije pronađena
      </h1>
      <Ornament className="text-gold mt-8" width={200} />
      <p className="mt-8 italic text-aubergine/75 max-w-md">
        Možda je flaša otvorena prerano. Vratite se na početnu stranicu.
      </p>
      <Link
        href={`/${defaultLocale}`}
        className="mt-10 px-8 py-3 bg-burgundy text-cream-soft font-wordmark text-[0.78rem] tracking-[0.32em] hover:bg-burgundy-deep transition-colors"
      >
        Početna
      </Link>
    </div>
  );
}
