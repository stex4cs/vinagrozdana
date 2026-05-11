import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { wines, type Wine } from "@/lib/content/wines";
import { press } from "@/lib/content/press";
import { partners } from "@/lib/content/partners";
import { Ornament, CornerOrnament } from "@/components/Ornament";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { ChapterMark, ChapterBackdrop } from "@/components/Chapter";
import { SplitText } from "@/components/SplitText";
import { WineBottle } from "@/components/WineBottle";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { ViewTransitionLink } from "@/components/ViewTransitionLink";

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const heroLines = dict.home.heroTitle.split("\n");
  const chapter = dict.meta.chapterLabel;

  return (
    <>
      {/* ───── HERO ───── */}
      <section
        id="pocetak"
        className="relative overflow-hidden bg-lilac-veil min-h-[88svh] flex items-center"
      >
        <HeroAtmosphere />
        <CornerOrnament className="absolute top-6 left-6 text-gold/60 z-10" size={120} />
        <CornerOrnament
          className="absolute top-6 right-6 text-gold/60 -scale-x-100 z-10"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-8 left-6 text-gold/60 -scale-y-100 z-10"
          size={120}
        />
        <CornerOrnament
          className="absolute bottom-8 right-6 text-gold/60 -scale-100 z-10"
          size={120}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10 py-24 lg:py-28 text-center fade-rise">
          <p className="eyebrow">{dict.home.eyebrow}</p>
          <h1 className="display-hero mt-8">
            {heroLines.map((line, i) => {
              const isLast = i === heroLines.length - 1;
              return (
                <SplitText
                  key={i}
                  as="span"
                  className={`block ${isLast ? "display-hero-italic" : ""}`}
                  text={line}
                  italicWrap={isLast}
                  delay={i * 220}
                  stagger={90}
                />
              );
            })}
          </h1>
          <Ornament className="text-gold mx-auto mt-12" width={240} />
          <p className="lead mt-12 max-w-2xl mx-auto">{dict.home.heroLead}</p>
          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`/${locale}#asortiman`} className="btn-solid">
              {dict.home.heroCtaPrimary}
            </Link>
            <Link href={`/${locale}#brend`} className="btn-ghost">
              {dict.home.heroCtaSecondary}
            </Link>
          </div>
          <a
            href="#osnivac"
            className="scroll-cue mt-20"
            aria-label={dict.home.scrollCue}
          >
            <span className="font-wordmark text-[0.7rem] tracking-[0.42em]">
              {dict.home.scrollCue}
            </span>
            <span aria-hidden="true" className="scroll-cue-line" />
          </a>
        </div>
      </section>

      {/* ───── MARQUEE ───── */}
      <Marquee items={dict.home.marquee} variant="light" speedSeconds={50} />

      {/* ───── I · O OSNIVAČU ───── */}
      <section
        id="osnivac"
        className="relative bg-cream py-28 lg:py-40 overflow-hidden"
      >
        <ChapterBackdrop n={1} className="-top-12 right-0" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center">
            <ChapterMark n={1} label={chapter} />
            <p className="eyebrow mt-6">{dict.founder.eyebrow}</p>
            <h2 className="display-section mt-3">
              <SplitText as="span" className="display-section-italic" text={dict.founder.title} italicWrap stagger={85} />
            </h2>
            <p className="lead mt-5 max-w-xl">{dict.founder.subtitle}</p>
            <Ornament className="text-gold mt-8" width={200} />
          </Reveal>

          <div className="mt-20 grid md:grid-cols-5 gap-12 lg:gap-20 items-start">
            <Reveal className="md:col-span-2" delay={120}>
              <div className="relative aspect-[4/5] bg-parchment border border-taupe/40 overflow-hidden shadow-md">
                <Image
                  src="/images/founder/tamara.svg"
                  alt={dict.founder.title}
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-gold/15 pointer-events-none" />
              </div>
              <p className="eyebrow mt-6 text-center md:text-left">
                {dict.founder.title}
              </p>
            </Reveal>

            <Reveal className="md:col-span-3 prose-body" delay={240}>
              {dict.founder.body.map((para, i) => (
                <p
                  key={i}
                  className={i === 0 ? "drop-cap text-justify" : "text-justify"}
                >
                  {para}
                </p>
              ))}
              <Ornament className="text-gold mt-8" width={180} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── DARK PULL QUOTE ───── */}
      <section className="relative bg-aubergine-grain py-28 lg:py-40 overflow-hidden">
        <CornerOrnament className="absolute top-8 left-8 text-gold-soft/40" size={100} />
        <CornerOrnament
          className="absolute top-8 right-8 text-gold-soft/40 -scale-x-100"
          size={100}
        />
        <CornerOrnament
          className="absolute bottom-8 left-8 text-gold-soft/40 -scale-y-100"
          size={100}
        />
        <CornerOrnament
          className="absolute bottom-8 right-8 text-gold-soft/40 -scale-100"
          size={100}
        />

        <Reveal className="relative mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <span
            aria-hidden="true"
            className="block font-serif italic text-gold-soft/70 text-7xl leading-none mb-4"
          >
            “
          </span>
          <p className="display-quote">{dict.home.quote}</p>
          <Ornament className="text-gold-soft mx-auto mt-10" width={180} />
          <p className="font-wordmark text-[0.78rem] tracking-[0.42em] text-gold-soft mt-6">
            {dict.home.quoteAuthor}
          </p>
        </Reveal>
      </section>

      {/* ───── II · O BRENDU ───── */}
      <section
        id="brend"
        className="relative bg-parchment-grain py-28 lg:py-40 overflow-hidden"
      >
        <ChapterBackdrop n={2} className="-top-12 left-0" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center">
            <ChapterMark n={2} label={chapter} />
            <p className="eyebrow mt-6">{dict.brand.eyebrow}</p>
            <h2 className="display-section mt-3">
              <SplitText as="span" className="display-section-italic" text={dict.brand.title} italicWrap stagger={85} />
            </h2>
            <p className="lead mt-5 max-w-xl">{dict.brand.subtitle}</p>
            <Ornament className="text-gold mt-8" width={200} />
          </Reveal>

          <Reveal className="mt-16 mx-auto prose-body" delay={120}>
            {dict.brand.body.map((para, i) => (
              <p
                key={i}
                className={i === 0 ? "drop-cap text-justify" : "text-justify"}
              >
                {para}
              </p>
            ))}
          </Reveal>

          <Reveal className="mt-24" delay={240}>
            <div className="flex justify-center mb-12">
              <span className="eyebrow">{dict.brand.valuesTitle}</span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
              {dict.brand.values.map((v, i) => (
                <li
                  key={i}
                  className="flex flex-col items-center text-center px-2"
                >
                  <span className="font-serif italic text-lilac-deep text-6xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block w-12 h-px bg-gold/60 my-6" />
                  <h3 className="font-serif text-2xl text-aubergine">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-aubergine/75 italic leading-relaxed">
                    {v.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───── III · ASORTIMAN ───── */}
      <section id="asortiman" className="relative overflow-hidden">
        <div className="bg-cream pt-28 lg:pt-36 pb-12 relative">
          <ChapterBackdrop n={3} className="-top-12 right-0" />
          <Reveal className="relative mx-auto max-w-5xl px-6 lg:px-10 flex flex-col items-center text-center">
            <ChapterMark n={3} label={chapter} />
            <p className="eyebrow mt-6">{dict.assortment.eyebrow}</p>
            <h2 className="display-section mt-3">
              <SplitText as="span" text={dict.assortment.title} stagger={80} />
            </h2>
            <p className="lead mt-5 max-w-2xl">{dict.assortment.subtitle}</p>
            <Ornament className="text-gold mt-8" width={200} />
          </Reveal>
        </div>

        {wines.map((wine, i) => (
          <WinePanel
            key={wine.slug}
            wine={wine}
            index={i + 1}
            locale={locale}
            dict={dict}
          />
        ))}
      </section>

      {/* ───── IV · DRUGI O NAMA ───── */}
      <section
        id="drugi-o-nama"
        className="relative bg-parchment-grain py-28 lg:py-40 overflow-hidden"
      >
        <ChapterBackdrop n={4} className="-top-12 left-0" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center">
            <ChapterMark n={4} label={chapter} />
            <p className="eyebrow mt-6">{dict.press.eyebrow}</p>
            <h2 className="display-section mt-3">
              <SplitText as="span" text={dict.press.title} stagger={80} />
            </h2>
            <p className="lead mt-5 max-w-2xl">{dict.press.subtitle}</p>
            <Ornament className="text-gold mt-8" width={200} />
          </Reveal>

          <ul className="mt-20 space-y-14">
            {press.map((item, i) => (
              <Reveal as="div" key={item.url} delay={i * 80}>
                <article className="border-l-2 border-lilac-deep/60 pl-6 md:pl-12">
                  <p className="eyebrow text-lilac-deep">
                    {item.outlet} · {item.date}
                  </p>
                  <h3 className="font-serif text-2xl md:text-[2.25rem] text-aubergine mt-3 leading-snug max-w-3xl">
                    {item.title[locale]}
                  </h3>
                  <p className="lead mt-4 max-w-3xl">
                    {item.excerpt[locale]}
                  </p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 font-wordmark text-[0.72rem] tracking-[0.42em] text-lilac-deep hover:text-aubergine transition-colors link-elegant"
                  >
                    {dict.press.readCta} →
                  </a>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── V · PARTNERI ───── */}
      <section
        id="partneri"
        className="relative bg-cream py-28 lg:py-40 overflow-hidden"
      >
        <ChapterBackdrop n={5} className="-top-12 right-0" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center">
            <ChapterMark n={5} label={chapter} />
            <p className="eyebrow mt-6">{dict.partners.eyebrow}</p>
            <h2 className="display-section mt-3">
              <SplitText as="span" text={dict.partners.title} stagger={80} />
            </h2>
            <p className="lead mt-5 max-w-2xl">{dict.partners.subtitle}</p>
            <Ornament className="text-gold mt-8" width={200} />
          </Reveal>

          <ul className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map((partner, i) => (
              <Reveal as="div" key={partner.name} delay={i * 100}>
                <li className="bg-parchment-grain border border-taupe/50 p-8 lg:p-10 h-full flex flex-col">
                  <span className="eyebrow text-lilac-deep">
                    {partner.type[locale]}
                  </span>
                  <h3 className="font-serif text-3xl text-aubergine mt-2">
                    {partner.name}
                  </h3>
                  <p className="mt-4 italic text-aubergine/75 leading-relaxed flex-1">
                    {partner.description[locale]}
                  </p>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 self-start font-wordmark text-[0.72rem] tracking-[0.42em] text-lilac-deep hover:text-aubergine transition-colors link-elegant"
                  >
                    {dict.partners.visitCta} →
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── VI · KONTAKT (dramatic dark close) ───── */}
      <section
        id="kontakt"
        className="relative bg-plum-grain py-28 lg:py-40 overflow-hidden text-cream-soft"
      >
        <ChapterBackdrop n={6} className="-top-12 left-0" tone="light" />
        <CornerOrnament className="absolute top-8 right-8 text-gold-soft/40 -scale-x-100" size={100} />
        <CornerOrnament className="absolute top-8 left-8 text-gold-soft/40" size={100} />
        <CornerOrnament className="absolute bottom-8 left-8 text-gold-soft/40 -scale-y-100" size={100} />
        <CornerOrnament className="absolute bottom-8 right-8 text-gold-soft/40 -scale-100" size={100} />

        <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal className="flex flex-col items-center text-center">
            <ChapterMark n={6} label={chapter} className="text-gold-soft" />
            <p className="eyebrow mt-6 text-gold-soft">{dict.contact.eyebrow}</p>
            <h2 className="display-section mt-3 text-cream-soft">
              <SplitText as="span" className="text-gold-soft italic" text={dict.contact.title} italicWrap stagger={85} />
            </h2>
            <p className="lead mt-5 max-w-xl text-cream-soft/85">
              {dict.contact.subtitle}
            </p>
            <Ornament className="text-gold-soft mt-8" width={200} />
          </Reveal>

          <Reveal className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8" delay={150}>
            <a
              href="https://www.instagram.com/vina.grozdana/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-aubergine/40 border border-gold-soft/30 p-8 lg:p-10 transition-colors hover:bg-aubergine/70"
            >
              <span className="eyebrow text-gold-soft">
                {dict.contact.instagramLabel}
              </span>
              <p className="mt-3 font-serif text-3xl text-cream-soft group-hover:text-gold-soft transition-colors">
                @vina.grozdana
              </p>
              <p className="mt-3 italic text-cream-soft/70">Instagram</p>
            </a>

            <div className="bg-aubergine/40 border border-gold-soft/30 p-8 lg:p-10">
              <span className="eyebrow text-gold-soft">
                {dict.contact.locationLabel}
              </span>
              <p className="mt-3 font-serif text-3xl text-cream-soft">
                {dict.contact.locationValue}
              </p>
              <p className="mt-3 italic text-cream-soft/70">Sedište</p>
            </div>
          </Reveal>

          <Reveal className="mt-12 text-center" delay={300}>
            <p className="lead text-cream-soft/80 max-w-xl mx-auto">
              {dict.home.contactInvite}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───── OUTRO MARQUEE ───── */}
      <Marquee items={dict.home.marquee} variant="dark" speedSeconds={70} />
    </>
  );
}

/* ───── Wine panel — a major editorial slab per wine ───── */

function WinePanel({
  wine,
  index,
  locale,
  dict,
}: {
  wine: Wine;
  index: number;
  locale: Locale;
  dict: ReturnType<typeof getDictionary>;
}) {
  const subNumerals = ["i", "ii", "iii"];
  const reverse = index % 2 === 0; // alternate layout
  // Each wine gets its own ambient palette
  const isDark = wine.slug === "nije-kraj";
  const wrapperBg = isDark
    ? "bg-aubergine-grain text-cream-soft wine-panel-dark"
    : wine.slug === "osveta"
    ? "bg-cream"
    : "bg-parchment-grain";
  const ornamentColor = isDark ? "text-gold-soft" : "text-gold";
  const titleColor = isDark ? "text-cream-soft" : "text-aubergine";
  const subColor = isDark ? "text-cream-soft/85" : "text-aubergine/80";
  const eyebrowColor = isDark ? "text-gold-soft" : "text-lilac-deep";
  const accentDot =
    wine.slug === "osveta"
      ? "bg-burgundy"
      : wine.slug === "grozdana"
      ? "bg-lilac"
      : "bg-gold-soft";
  const linkColor = isDark
    ? "text-gold-soft hover:text-cream-soft"
    : "text-lilac-deep hover:text-aubergine";

  return (
    <div className={`wine-panel ${wrapperBg} relative overflow-hidden`}>
      <div className="mx-auto max-w-6xl px-6 lg:px-10 py-24 lg:py-32">
        <div
          className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${
            reverse ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          <WineBottle
            src={wine.image}
            alt={wine.name[locale]}
            dark={isDark}
            sizes="(min-width: 768px) 45vw, 90vw"
            vtName={`wine-${wine.slug}`}
          />


          <Reveal delay={150}>
            <div className="flex items-center gap-3">
              <span className={`block w-2 h-2 rounded-full ${accentDot}`} />
              <span className={`font-wordmark text-[0.7rem] tracking-[0.42em] ${eyebrowColor}`}>
                {subNumerals[index - 1]}.
              </span>
              <span className={`eyebrow ${eyebrowColor}`}>
                {wine.kindLabel[locale]}
              </span>
            </div>
            <h3 className={`display-section mt-4 ${titleColor}`}>
              <SplitText
                as="span"
                className={isDark ? "text-gold-soft italic" : "text-lilac-deep italic"}
                text={wine.name[locale]}
                italicWrap
                stagger={90}
              />
            </h3>
            <p className={`lead mt-5 max-w-md ${subColor}`}>
              {wine.tagline[locale]}
            </p>
            <Ornament className={`${ornamentColor} mt-8`} width={180} />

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

            <div className="mt-8">
              <ViewTransitionLink
                href={`/${locale}/asortiman/${wine.slug}`}
                className={`font-wordmark text-[0.78rem] tracking-[0.42em] ${linkColor} border-b border-gold pb-1 transition-colors`}
              >
                {dict.assortment.learnMore} →
              </ViewTransitionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
