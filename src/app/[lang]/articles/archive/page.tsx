import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { archivedArticles } from "@/lib/site-data";
import { articleList, breadcrumbs, graph } from "@/lib/structured-data";
import { langFrom, pageMetadata } from "@/lib/seo";
import { ArchiveContent } from "./archive-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/articles/archive">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/articles/archive", {
    title: "Archive",
    titleKey: "meta.archive.title",
    descriptionKey: "meta.archive.description",
    description: "Earlier Rubrica NFC articles published by Nova Finance Club.",
  });
}

export default async function Page({ params }: PageProps<"/[lang]/articles/archive">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          articleList(lang, "/articles/archive", lang === "pt" ? "Arquivo" : "Archive", archivedArticles),
          breadcrumbs(lang, [
            [lang === "pt" ? "Artigos" : "Articles", "/articles"],
            [lang === "pt" ? "Arquivo" : "Archive", "/articles/archive"],
          ])
        )}
      />
      <ArchiveContent />
    </PageTransition>
  );
}
