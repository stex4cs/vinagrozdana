import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { press } from "@/lib/content/press";

type Params = Promise<{ locale: string }>;

export default async function PressPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={dict.press.eyebrow}
          title={dict.press.title}
          subtitle={dict.press.subtitle}
        />

        <ul className="mt-16 space-y-12">
          {press.map((item) => (
            <li
              key={item.url}
              className="border-l-2 border-gold/60 pl-6 md:pl-10 py-2"
            >
              <p className="eyebrow text-lilac-deep">
                {item.outlet} · {item.date}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-aubergine mt-2 leading-snug">
                {item.title[locale]}
              </h3>
              <p className="mt-3 italic text-aubergine/75 leading-relaxed">
                {item.excerpt[locale]}
              </p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-wordmark text-[0.72rem] tracking-[0.36em] text-lilac-deep hover:text-aubergine transition-colors"
              >
                {dict.press.readCta} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = getDictionary(rawLocale);
  return {
    title: dict.press.title,
    description: dict.press.subtitle,
  };
}
