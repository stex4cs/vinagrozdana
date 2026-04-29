import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { Ornament } from "@/components/Ornament";

type Params = Promise<{ locale: string }>;

export default async function ContactPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
        <SectionHeading
          eyebrow={dict.contact.eyebrow}
          title={dict.contact.title}
          subtitle={dict.contact.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
          <div className="bg-parchment-grain border border-taupe/50 p-8">
            <p className="eyebrow text-lilac-deep">
              {dict.contact.instagramLabel}
            </p>
            <a
              href="https://www.instagram.com/vina.grozdana/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-serif text-2xl text-aubergine hover:text-lilac-deep transition-colors"
            >
              @vina.grozdana
            </a>
            <p className="mt-3 italic text-aubergine/70">Instagram</p>
          </div>

          <div className="bg-parchment-grain border border-taupe/50 p-8">
            <p className="eyebrow text-lilac-deep">
              {dict.contact.locationLabel}
            </p>
            <p className="mt-2 font-serif text-2xl text-aubergine">
              {dict.contact.locationValue}
            </p>
            <p className="mt-3 italic text-aubergine/70">Vinarija</p>
          </div>
        </div>

        <Ornament className="text-gold mx-auto mt-16" width={180} />
        <p className="mt-8 italic text-aubergine/70 max-w-xl mx-auto">
          {dict.contact.formNote}
        </p>
      </div>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = getDictionary(rawLocale);
  return {
    title: dict.contact.title,
    description: dict.contact.subtitle,
  };
}
