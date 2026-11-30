import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { translate } from "@/lib/i18n";
import { langFrom, pageMetadata } from "@/lib/seo";
import { breadcrumbs, graph, unitList } from "@/lib/structured-data";
import { DepartmentsContent } from "./departments-content";

const DESCRIPTION =
  "Nova Finance Club's governance and its four departments: Investments, Quantitative Trading, Personal Finance, and Events & External Relations.";

export async function generateMetadata({ params }: PageProps<"/[lang]/departments">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/departments", {
    title: "Departments",
    titleKey: "meta.departments.title",
    descriptionKey: "meta.departments.description",
    description: DESCRIPTION,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/departments">) {
  const lang = langFrom((await params).lang);
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          unitList(lang, translate(lang, "meta.departments.title", "Departments"), translate(lang, "meta.departments.description", DESCRIPTION)),
          breadcrumbs(lang, [[lang === "pt" ? "Departamentos" : "Departments", "/departments"]])
        )}
      />
      <DepartmentsContent />
    </PageTransition>
  );
}
