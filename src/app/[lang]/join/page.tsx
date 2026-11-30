import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { breadcrumbs, graph, joinFaq } from "@/lib/structured-data";
import { langFrom, pageMetadata } from "@/lib/seo";
import { JoinContent } from "./join-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/join">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/join", {
    title: "Join Us",
    titleKey: "meta.join.title",
    descriptionKey: "meta.join.description",
    description:
      "How to join Nova Finance Club: who can apply, what each department looks for, the recruitment process and FAQs. Next recruitment: Spring 2027.",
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
