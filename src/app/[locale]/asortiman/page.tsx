import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { wines } from "@/lib/content/wines";
import { SectionHeading } from "@/components/SectionHeading";
import { WineCard } from "@/components/WineCard";

type Params = Promise<{ locale: string }>;

export default async function AssortmentPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={dict.assortment.eyebrow}
          title={dict.assortment.title}
          subtitle={dict.assortment.subtitle}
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
      </div>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = getDictionary(rawLocale);
  return {
    title: dict.assortment.title,
    description: dict.assortment.subtitle,
  };
}
