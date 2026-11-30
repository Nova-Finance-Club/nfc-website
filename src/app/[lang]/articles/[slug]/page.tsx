import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { absoluteUrl, langFrom, pageMetadata } from "@/lib/seo";
import { everyArticle } from "@/lib/site-data";
import { article as articleLd, breadcrumbs, graph } from "@/lib/structured-data";
import { ArticleContent } from "./article-content";

type Props = PageProps<"/[lang]/articles/[slug]">;

export function generateStaticParams() {
  return everyArticle.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  const lang = langFrom(raw);
  const article = everyArticle.find((a) => a.slug === slug);
  if (!article) return {};
  const title = article.title;
  const base = pageMetadata(lang, `/articles/${slug}`, {
    title,
    descriptionKey: `article.${slug}.summary`,
    description: article.summary ?? title,
  });
  // The article's own cover is a better share image than the site default.
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.date,
      images: [{ url: absoluteUrl(article.post?.[lang] ?? article.image) }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { lang: raw, slug } = await params;
  const lang = langFrom(raw);
  const article = everyArticle.find((a) => a.slug === slug);
  if (!article) notFound();
  const listing: [string, string] = article.archived
    ? [lang === "pt" ? "Arquivo" : "Archive", "/articles/archive"]
    : [lang === "pt" ? "Artigos" : "Articles", "/articles"];

  return (
    <PageTransition>
      <JsonLd
        data={graph(articleLd(article, lang), breadcrumbs(lang, [listing, [article.title, `/articles/${slug}`]]))}
      />
      <ArticleContent article={article} />
    </PageTransition>
  );
}
