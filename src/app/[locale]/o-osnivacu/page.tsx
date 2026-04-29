import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { Ornament } from "@/components/Ornament";

type Params = Promise<{ locale: string }>;

export default async function FounderPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <article className="bg-cream">
      <div className="mx-auto max-w-5xl px-6 lg:px-10 py-20 lg:py-28">
        <SectionHeading
          eyebrow={dict.founder.eyebrow}
          title={dict.founder.title}
          subtitle={dict.founder.subtitle}
        />

        <div className="mt-16 grid md:grid-cols-5 gap-10 lg:gap-16 items-start">
          <div className="md:col-span-2">
            <div className="relative aspect-[4/5] bg-parchment border border-taupe/40 overflow-hidden shadow-sm">
              <Image
                src="/images/founder/tamara.svg"
                alt="Tamara Stojimirov"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/15 pointer-events-none" />
            </div>
            <p className="eyebrow mt-6 text-center md:text-left">
              Tamara Stojimirov
            </p>
          </div>

          <div className="md:col-span-3 space-y-6 text-lg md:text-xl leading-relaxed text-aubergine/85">
            {dict.founder.body.map((para, i) => (
              <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
                {para}
              </p>
            ))}
            <Ornament className="text-gold mt-4" width={180} />
          </div>
        </div>
      </div>
    </article>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = getDictionary(rawLocale);
  return {
    title: `${dict.founder.title} — ${dict.founder.eyebrow}`,
    description: dict.founder.subtitle,
  };
}
