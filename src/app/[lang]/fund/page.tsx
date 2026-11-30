import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { getFundPerformance } from "@/lib/fund-performance";
import { translate } from "@/lib/i18n";
import { langFrom, pageMetadata } from "@/lib/seo";
import { breadcrumbs, graph, fundPage } from "@/lib/structured-data";
import { FundContent } from "./fund-content";

// Re-read the fund's performance snapshot every 5 minutes at most (keep in step
// with FUND_PERFORMANCE_REVALIDATE; route config must be a literal).
export const revalidate = 300;

const DESCRIPTION =
  "The NFC Fund: the Investments Department's simulated portfolio, benchmarked against the S&P 500 and reported quarterly.";

export async function generateMetadata({ params }: PageProps<"/[lang]/fund">): Promise<Metadata> {
  const lang = langFrom((await params).lang);
  return pageMetadata(lang, "/fund", {
    title: "NFC Fund",
    descriptionKey: "meta.fund.description",
    description: DESCRIPTION,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/fund">) {
  const lang = langFrom((await params).lang);
  const performance = await getFundPerformance();
  return (
    <PageTransition>
      <JsonLd
        data={graph(
          fundPage(lang, "NFC Fund", translate(lang, "meta.fund.description", DESCRIPTION)),
          breadcrumbs(lang, [[lang === "pt" ? "NFC Fund" : "NFC Fund", "/fund"]])
        )}
      />
      <FundContent performance={performance} />
    </PageTransition>
  );
}
