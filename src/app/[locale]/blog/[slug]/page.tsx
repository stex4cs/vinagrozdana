import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { posts, getPost } from "@/lib/content/posts";
import { Ornament } from "@/components/Ornament";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug })),
  );
}

export default async function PostPage({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const post = getPost(slug);
  if (!post) notFound();

  const dict = getDictionary(locale);

  const dateFormatter = new Intl.DateTimeFormat(
    locale === "sr" ? "sr-Latn-RS" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );

  return (
    <article className="bg-cream">
      <header className="bg-parchment-grain border-b border-taupe/40">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 pt-16 pb-12 text-center">
          <p className="eyebrow text-lilac-deep">
            {dict.blog.publishedOn} {dateFormatter.format(new Date(post.date))} ·{" "}
            {dict.blog.by} {post.author}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-aubergine mt-5 leading-[1.1]">
            {post.title[locale]}
          </h1>
          <Ornament className="text-gold mx-auto mt-8" width={180} />
        </div>
        <div className="mx-auto max-w-4xl px-6 lg:px-10 pb-12">
          <div className="relative aspect-[16/9] overflow-hidden border border-taupe/40 bg-parchment">
            <Image
              src={post.cover}
              alt={post.coverAlt[locale]}
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 lg:px-10 py-16 lg:py-20">
        <div className="space-y-6 text-lg md:text-xl leading-relaxed text-aubergine/85">
          {post.body[locale].map((para, i) => (
            <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
              {para}
            </p>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href={`/${locale}/${dict.routes.blog}`}
            className="font-wordmark text-[0.78rem] tracking-[0.32em] text-burgundy border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
          >
            ← {dict.blog.backCta}
          </Link>
        </div>
      </div>
    </article>
  );
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title[rawLocale],
    description: post.excerpt[rawLocale],
  };
}
