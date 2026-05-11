import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { posts, getPost } from "@/lib/content/posts";
import { Ornament } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { JsonLd } from "@/components/JsonLd";
import { articleLd, breadcrumbLd, SITE_URL } from "@/lib/seo";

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
    <article className="bg-cream overflow-hidden">
      <JsonLd
        data={[
          articleLd(post, locale),
          breadcrumbLd([
            { name: "Vina Grozdana", url: `${SITE_URL}/${locale}` },
            { name: dict.blog.title, url: `${SITE_URL}/${locale}/blog` },
            {
              name: post.title[locale],
              url: `${SITE_URL}/${locale}/blog/${post.slug}`,
            },
          ]),
        ]}
      />
      <header className="bg-parchment-grain border-b border-taupe/40">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 pt-20 pb-12 text-center">
          <Reveal>
            <p className="eyebrow text-lilac-deep">
              {dict.blog.publishedOn} {dateFormatter.format(new Date(post.date))} ·{" "}
              {dict.blog.by} {post.author}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-aubergine mt-5 leading-[1.1]">
              <SplitText as="span" text={post.title[locale]} stagger={80} />
            </h1>
            <Ornament className="text-gold mx-auto mt-10" width={180} />
          </Reveal>
        </div>
        <div className="mx-auto max-w-4xl px-6 lg:px-10 pb-16">
          <Reveal delay={140}>
            <div
              className="relative aspect-[16/9] overflow-hidden border border-taupe/40 bg-parchment"
              style={{ viewTransitionName: `post-${post.slug}` }}
            >
              <Image
                src={post.cover}
                alt={post.coverAlt[locale]}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/15 pointer-events-none" />
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 lg:px-10 py-20 lg:py-24">
        <Reveal className="prose-body" delay={120}>
          {post.body[locale].map((para, i) => (
            <p key={i} className={i === 0 ? "drop-cap text-justify" : "text-justify"}>
              {para}
            </p>
          ))}
          <Ornament className="text-gold mx-auto mt-12 block" width={180} />
        </Reveal>

        <Reveal className="mt-16 flex justify-center" delay={250}>
          <Link
            href={`/${locale}/${dict.routes.blog}`}
            className="font-wordmark text-[0.78rem] tracking-[0.36em] text-lilac-deep border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-colors"
          >
            ← {dict.blog.backCta}
          </Link>
        </Reveal>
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
