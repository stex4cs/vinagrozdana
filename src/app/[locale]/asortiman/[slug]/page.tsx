import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { wines, getWine } from "@/lib/content/wines";
import { Ornament } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { WineBottle } from "@/components/WineBottle";
import { ViewTransitionLink } from "@/components/ViewTransitionLink";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, SITE_URL, wineProductLd } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    wines.map((wine) => ({ locale, slug: wine.slug })),
  );
}

export default async function WinePage({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const wine = getWine(slug);
  if (!wine) notFound();

  const dict = getDictionary(locale);

  const otherWines = wines.filter((w) => w.slug !== wine.slug);
  const isDark = wine.slug === "nije-kraj";

  return (
    <article className="overflow-hidden">
      <JsonLd
        data={[
          wineProductLd(wine, locale),
          breadcrumbLd([
            { name: "Vina Grozdana", url: `${SITE_URL}/${locale}` },
            {
              name: dict.assortment.eyebrow,
              url: `${SITE_URL}/${locale}#asortiman`,
            },
            {
              name: wine.name[locale],
              url: `${SITE_URL}/${locale}/asortiman/${wine.slug}`,
            },
          ]),
        ]}
      />
      {/* HERO */}
      <section className={`relative border-b border-taupe/40 overflow-hidden ${isDark ? "bg-aubergine-grain text-cream-soft wine-panel-dark" : wine.slug === "osveta" ? "bg-cream" : "bg-parchment-grain"}`}>
        <div className="mx-auto max-w-6xl px-6 lg:px-10 py-20 lg:py-28 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <WineBottle
            src={wine.image}
            alt={wine.name[locale]}
            dark={isDark}
            priority
            sizes="(min-width: 768px) 45vw, 90vw"
            vtName={`wine-${wine.slug}`}
          />

          <Reveal delay={120}>
            <p className={`eyebrow ${isDark ? "text-gold-soft" : "text-lilac-deep"}`}>
              {wine.kindLabel[locale]} · {wine.vintage}
            </p>
            <h1 className={`display-hero mt-4 ${isDark ? "text-cream-soft" : "text-aubergine"}`}>
              <SplitText
                as="span"
                className={isDark ? "text-gold-soft italic" : "text-lilac-deep italic"}
                text={wine.name[locale]}
                italicWrap
                stagger={90}
              />
            </h1>
            <p className={`lead mt-5 max-w-md ${isDark ? "text-cream-soft/85" : ""}`}>
              {wine.tagline[locale]}
            </p>
            <Ornament className={`${isDark ? "text-gold-soft" : "text-gold"} mt-8`} width={180} />

            <dl className="wine-panel-meta mt-10 grid grid-cols-2 gap-y-5 gap-x-10">
              <div>
                <dt>{dict.assortment.typeLabel}</dt>
                <dd>{wine.kindLabel[locale]}</dd>
              </div>
              <div>
                <dt>{dict.assortment.yearLabel}</dt>
                <dd>{wine.vintage}</dd>
              </div>
              <div>
                <dt>{dict.assortment.abvLabel}</dt>
                <dd>{wine.abv}</dd>
              </div>
              <div>
                <dt>{dict.assortment.pairingLabel}</dt>
                <dd className="italic">{wine.pairing[locale]}</dd>
              </div>
            </dl>

            <p className={`mt-10 italic text-sm ${isDark ? "text-cream-soft/65" : "text-aubergine/65"}`}>
              {wine.inspiredBy[locale]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <Reveal className="prose-body">
            {wine.body[locale].map((para, i) => (
              <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
                {para}
              </p>
            ))}
            <Ornament className="text-gold mx-auto mt-12 block" width={180} />
          </Reveal>
        </div>
      </section>

      {/* OTHER WINES */}
      <section className="bg-parchment-grain border-t border-taupe/40 py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center mb-14">
            <span className="eyebrow">{dict.assortment.eyebrow}</span>
            <h2 className="display-section mt-3">
              <SplitText as="span" text={dict.home.wines.title} stagger={80} />
            </h2>
            <Ornament className="text-gold mt-8" width={180} />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {otherWines.map((other, i) => (
              <Reveal as="div" key={other.slug} delay={i * 120}>
                <ViewTransitionLink
                  href={`/${locale}/asortiman/${other.slug}`}
                  className="group flex items-center gap-6 bg-cream/60 border border-taupe/40 p-5 hover:bg-cream transition-colors"
                >
                  <div className="relative w-24 h-32 flex-shrink-0 bg-parchment overflow-hidden border border-taupe/40">
                    <Image
                      src={other.image}
                      alt={other.name[locale]}
                      fill
                      sizes="120px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div>
                    <p className="eyebrow text-lilac-deep">
                      {other.kindLabel[locale]}
                    </p>
                    <h3 className="font-serif text-2xl text-aubergine mt-1 group-hover:text-lilac-deep transition-colors">
                      {other.name[locale]}
                    </h3>
                    <span className="mt-3 inline-block font-wordmark text-[0.7rem] tracking-[0.36em] text-lilac-deep group-hover:text-aubergine transition-colors">
                      {dict.assortment.learnMore} →
                    </span>
                  </div>
                </ViewTransitionLink>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex justify-center" delay={250}>
            <Link
              href={`/${locale}#asortiman`}
              className="font-wordmark text-[0.78rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
            >
              ← {dict.assortment.eyebrow}
            </Link>
          </Reveal>
        </div>
      </section>
    </article>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const wine = getWine(slug);
  if (!wine) return {};
  return {
    title: `${wine.name[rawLocale]} — ${wine.kindLabel[rawLocale]}`,
    description: wine.tagline[rawLocale],
  };
}
