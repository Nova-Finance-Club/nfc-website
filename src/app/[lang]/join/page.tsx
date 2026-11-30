import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { breadcrumbs, graph, joinFaq } from "@/lib/structured-data";
import { translate } from "@/lib/i18n";
import { langFrom, pageMetadata } from "@/lib/seo";
import { recruitment } from "@/lib/site-data";
import { JoinContent } from "./join-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/join">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/join", {
    title: "Join Us",
    titleKey: "meta.join.title",
    descriptionKey: "meta.join.description",
    description:
      "Join the student finance club of NOVA FCT, NOVA University Lisbon: who can apply, what each department looks for, recruitment and FAQs. Next: {season} {year}.",
    vars: {
      season: translate(lang, `season.${recruitment.season.toLowerCase()}`, recruitment.season),
      year: recruitment.year,
    },
  });
}

export default async function Page({ params }: PageProps<"/[lang]/join">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd data={graph(joinFaq(lang), breadcrumbs(lang, [[lang === "pt" ? "Inscreve-te" : "Join Us", "/join"]]))} />
      <JoinContent />
    </PageTransition>
  );
}
