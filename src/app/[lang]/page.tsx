import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { getFundPerformance } from "@/lib/fund-performance";
import { langFrom, pageMetadata } from "@/lib/seo";
import { graph, organization, website } from "@/lib/structured-data";
import { HomeContent } from "./home-content";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/", {
    descriptionKey: "meta.site.description",
    description:
      "Nova Finance Club (NFC) is the student-run finance club of NOVA School of Science and Technology (NOVA FCT): a virtual investment fund, quantitative finance projects, market analysis and events.",
  });
}

// The fund panel reads the same performance snapshot as /fund; keep in step
// with FUND_PERFORMANCE_REVALIDATE (route config must be a literal).
export const revalidate = 300;

export default async function Page({ params }: PageProps<"/[lang]">) {
  const lang = langFrom((await params).lang);
  const performance = await getFundPerformance();
  return (
    <PageTransition>
      {/* WebSite gives Google the site's name for results (not "Vercel", from vercel.app);
          Organization the club's identity, place, faculty, topics and profiles. */}
      <JsonLd data={graph(website(lang), organization(lang))} />
      <HomeContent performance={performance} />
    </PageTransition>
  );
}
