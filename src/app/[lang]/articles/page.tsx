import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { articles } from "@/lib/site-data";
import { articleList, breadcrumbs, graph } from "@/lib/structured-data";
import { langFrom, pageMetadata } from "@/lib/seo";
import { ArticlesContent } from "./articles-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/articles">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/articles", {
    title: "Articles",
    titleKey: "meta.articles.title",
    descriptionKey: "meta.articles.description",
    description:
      "Articles and market analysis published by Nova Finance Club members.",
  });
}

export default async function Page({ params }: PageProps<"/[lang]/articles">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          articleList(lang, "/articles", lang === "pt" ? "Artigos" : "Articles", articles),
          breadcrumbs(lang, [[lang === "pt" ? "Artigos" : "Articles", "/articles"]])
        )}
      />
      <ArticlesContent />
    </PageTransition>
  );
}
