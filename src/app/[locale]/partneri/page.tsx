import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { partners } from "@/lib/content/partners";

type Params = Promise<{ locale: string }>;

export default async function PartnersPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={dict.partners.eyebrow}
          title={dict.partners.title}
          subtitle={dict.partners.subtitle}
        />

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {partners.map((partner) => (
            <li
              key={partner.name}
              className="bg-parchment-grain border border-taupe/50 p-8 lg:p-10 flex flex-col"
            >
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
                className="mt-6 self-start font-wordmark text-[0.72rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
              >
                {dict.partners.visitCta} →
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
    title: dict.partners.title,
    description: dict.partners.subtitle,
  };
}
