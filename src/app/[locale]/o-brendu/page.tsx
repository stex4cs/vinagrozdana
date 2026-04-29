import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { Ornament } from "@/components/Ornament";

type Params = Promise<{ locale: string }>;

export default async function BrandPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <article>
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <SectionHeading
            eyebrow={dict.brand.eyebrow}
            title={dict.brand.title}
            subtitle={dict.brand.subtitle}
          />
          <div className="mt-14 space-y-6 text-lg md:text-xl leading-relaxed text-aubergine/85">
            {dict.brand.body.map((para, i) => (
              <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-parchment-grain border-y border-taupe/40 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center">
            <span className="eyebrow">{dict.brand.eyebrow}</span>
            <h2 className="font-serif text-3xl md:text-4xl text-aubergine mt-3">
              {dict.brand.valuesTitle}
            </h2>
            <Ornament className="text-gold mt-6" width={180} />
          </div>
          <ul className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {dict.brand.values.map((v, i) => (
              <li
                key={i}
                className="flex flex-col items-center text-center px-2"
              >
                <span className="font-wordmark text-[0.78rem] tracking-[0.32em] text-burgundy">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-aubergine mt-3">
                  {v.title}
                </h3>
                <p className="mt-3 text-aubergine/75 italic leading-relaxed">
                  {v.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = getDictionary(rawLocale);
  return {
    title: `${dict.brand.title} — ${dict.brand.eyebrow}`,
    description: dict.brand.subtitle,
  };
}
