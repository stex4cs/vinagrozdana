import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { wines } from "@/lib/content/wines";
import { press } from "@/lib/content/press";
import { SectionHeading } from "@/components/SectionHeading";
import { WineCard } from "@/components/WineCard";
import { Ornament, CornerOrnament } from "@/components/Ornament";

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const heroLines = dict.home.heroTitle.split("\n");

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-lilac-veil">
        <CornerOrnament className="absolute top-6 left-6 text-gold/60" size={120} />
        <CornerOrnament
          className="absolute top-6 right-6 text-gold/60 -scale-x-100"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-6 left-6 text-gold/60 -scale-y-100"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-6 right-6 text-gold/60 -scale-100"
          size={120}
        />

        <div className="mx-auto max-w-5xl px-6 lg:px-10 pt-28 pb-32 lg:pt-36 lg:pb-40 text-center fade-rise">
          <p className="eyebrow">{dict.home.eyebrow}</p>
          <h1 className="display-hero mt-8">
            {heroLines.map((line, i) => (
              <span key={i} className="block">
                {i === heroLines.length - 1 ? <em>{line}</em> : line}
              </span>
            ))}
          </h1>
          <Ornament className="text-gold mx-auto mt-12" width={240} />
          <p className="lead mt-12 max-w-2xl mx-auto">{dict.home.heroLead}</p>
          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/${dict.routes.assortment}`}
              className="px-10 py-4 bg-plum text-cream-soft font-wordmark text-[0.78rem] tracking-[0.36em] hover:bg-plum-deep transition-colors"
            >
              {dict.home.heroCtaPrimary}
            </Link>
            <Link
              href={`/${locale}/${dict.routes.brand}`}
              className="px-10 py-4 border border-lilac-deep/40 text-lilac-deep font-wordmark text-[0.78rem] tracking-[0.36em] hover:border-lilac-deep hover:bg-lilac-deep hover:text-cream-soft transition-colors"
            >
              {dict.home.heroCtaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="py-28 lg:py-36 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.storyEyebrow}
            title={dict.home.storyTitle}
          />
          <p className="prose-body drop-cap mt-12 mx-auto text-justify">
            {dict.home.storyBody}
          </p>
        </div>
      </section>

      {/* WINES PREVIEW */}
      <section className="py-28 lg:py-36 bg-parchment-grain border-y border-taupe/40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.wines.eyebrow}
            title={dict.home.wines.title}
          />
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {wines.map((wine) => (
              <WineCard
                key={wine.slug}
                wine={wine}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
          <div className="mt-20 flex justify-center">
            <Link
              href={`/${locale}/${dict.routes.assortment}`}
              className="font-wordmark text-[0.78rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
            >
              {dict.home.wines.ctaAll} →
            </Link>
          </div>
        </div>
      </section>

      {/* PRESS PREVIEW */}
      <section className="py-28 lg:py-36 bg-cream">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.home.pressEyebrow}
            title={dict.home.pressTitle}
          />
          <div className="mt-16 space-y-12">
            {press.slice(0, 2).map((item) => (
              <article
                key={item.url}
                className="border-l-2 border-lilac-deep/60 pl-6 md:pl-10"
              >
                <p className="eyebrow text-lilac-deep">
                  {item.outlet} · {item.date}
                </p>
                <h3 className="font-serif text-2xl md:text-[2rem] text-aubergine mt-3 leading-snug">
                  {item.title[locale]}
                </h3>
                <p className="lead mt-3">{item.excerpt[locale]}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 font-wordmark text-[0.72rem] tracking-[0.36em] text-lilac-deep hover:text-aubergine transition-colors"
                >
                  {dict.press.readCta} →
                </a>
              </article>
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <Link
              href={`/${locale}/${dict.routes.press}`}
              className="font-wordmark text-[0.78rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
            >
              {dict.home.pressCta} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
