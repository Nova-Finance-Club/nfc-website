import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { translate } from "@/lib/i18n";
import { langFrom, pageMetadata } from "@/lib/seo";
import { breadcrumbs, graph, alumniPage } from "@/lib/structured-data";
import { AlumniContent } from "./alumni-content";

const DESCRIPTION =
  "Nova Finance Club's past elected leadership, mandate by mandate.";

export async function generateMetadata({ params }: PageProps<"/[lang]/alumni">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/alumni", {
    title: "Alumni",
    titleKey: "meta.alumni.title",
    descriptionKey: "meta.alumni.description",
    description: DESCRIPTION,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/alumni">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          alumniPage(lang, translate(lang, "meta.alumni.title", "Alumni"), translate(lang, "meta.alumni.description", DESCRIPTION)),
          breadcrumbs(lang, [[lang === "pt" ? "Alumni" : "Alumni", "/alumni"]])
        )}
      />
      <AlumniContent />
    </PageTransition>
  );
}
