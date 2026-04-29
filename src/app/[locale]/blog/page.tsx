import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { posts } from "@/lib/content/posts";
import { SectionHeading } from "@/components/SectionHeading";

type Params = Promise<{ locale: string }>;

export default async function BlogPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const dateFormatter = new Intl.DateTimeFormat(
    locale === "sr" ? "sr-Latn-RS" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={dict.blog.eyebrow}
          title={dict.blog.title}
          subtitle={dict.blog.subtitle}
        />

        <ul className="mt-16 space-y-14">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/${locale}/${dict.routes.blog}/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 items-center"
              >
                <div className="relative aspect-[4/3] md:col-span-2 overflow-hidden border border-taupe/40 bg-parchment">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt[locale]}
                    fill
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="md:col-span-3">
                  <p className="eyebrow text-lilac-deep">
                    {dateFormatter.format(new Date(post.date))} · {post.author}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-aubergine mt-3 leading-tight group-hover:text-lilac-deep transition-colors">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-4 italic text-aubergine/75 text-lg leading-relaxed">
                    {post.excerpt[locale]}
                  </p>
                  <span className="mt-5 inline-block font-wordmark text-[0.72rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 group-hover:text-aubergine group-hover:border-aubergine transition-colors">
                    {dict.blog.readCta} →
                  </span>
                </div>
              </Link>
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
    title: dict.blog.title,
    description: dict.blog.subtitle,
  };
}
