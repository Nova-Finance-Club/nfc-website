import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { aboutPage, breadcrumbs, graph, organization } from "@/lib/structured-data";
import { langFrom, pageMetadata } from "@/lib/seo";
import { memberDegrees, siteConfig } from "@/lib/site-data";
import { AboutContent } from "./about-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  const distinctBackgrounds = new Set(Object.values(memberDegrees).map((d) => d.name)).size;
  return pageMetadata(lang, "/about", {
    title: "About Us",
    titleKey: "meta.about.title",
    descriptionKey: "meta.about.description",
    description:
      "How Nova Finance Club started, what it's for, and who its members are: {memberCount} students from {distinctBackgrounds} degree programmes at NOVA FCT.",
    vars: { memberCount: siteConfig.memberCount, distinctBackgrounds },
  });
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(aboutPage(lang), organization(lang), breadcrumbs(lang, [[lang === "pt" ? "Sobre Nós" : "About", "/about"]]))}
      />
      <AboutContent />
    </PageTransition>
  );
}
