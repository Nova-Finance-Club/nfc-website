import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { translate } from "@/lib/i18n";
import { langFrom, pageMetadata } from "@/lib/seo";
import { breadcrumbs, graph, partnersPage } from "@/lib/structured-data";
import { PartnersContent } from "./partners-content";

const DESCRIPTION =
  "Work with Nova Finance Club: reach NOVA FCT students in mathematics, engineering and data through events, challenges, recruiting and visibility.";

export async function generateMetadata({ params }: PageProps<"/[lang]/partners">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/partners", {
    title: "Partner with us",
    titleKey: "meta.partners.title",
    descriptionKey: "meta.partners.description",
    description: DESCRIPTION,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/partners">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          partnersPage(lang, translate(lang, "meta.partners.title", "Partner with us"), translate(lang, "meta.partners.description", DESCRIPTION)),
          breadcrumbs(lang, [[lang === "pt" ? "Parcerias" : "Partner with us", "/partners"]])
        )}
      />
      <PartnersContent />
    </PageTransition>
  );
}
