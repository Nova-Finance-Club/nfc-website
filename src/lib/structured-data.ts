// schema.org structured data (JSON-LD) for search engines. Nothing here is
// rendered: each page drops its graph into a <script type="application/ld+json">
// through <JsonLd/>. Every fact comes from site-data.ts or translations-pt.ts,
// i.e. from what the page itself shows — search engines ignore (or penalise)
// markup that says more than the page does.
//
// One Organization node, with a stable @id, carries the club's identity
// (names, place, parent faculty, topics, departments, profiles); other pages
// refer to it by @id instead of repeating it.

import { localizePath, translate, type Language } from "@/lib/i18n";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/seo";
import {
  alumniTerms,
  departments,
  governanceUnits,
  joinFaqs,
  memberLinkedIn,
  missionStatement,
  recruitment,
  siteConfig,
  articlePdf,
  type Article,
  type Department,
} from "@/lib/site-data";

type Node = Record<string, unknown>;

export const ORGANIZATION_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");

const inLanguage = (lang: Language) => (lang === "pt" ? "pt-PT" : "en");
const pageUrl = (lang: Language, path: string) => absoluteUrl(localizePath(lang, path));

// Where the club is: NOVA FCT's Caparica campus (Almada, Lisbon metropolitan area).
const campusAddress = {
  "@type": "PostalAddress",
  streetAddress: "Campus de Caparica",
  postalCode: "2829-516",
  addressLocality: "Caparica, Almada",
  addressRegion: "Setúbal",
  addressCountry: "PT",
};

const faculty = {
  "@type": "CollegeOrUniversity",
  "@id": "https://www.fct.unl.pt/#organization",
  name: siteConfig.institutionFullName,
  alternateName: [
    siteConfig.institution,
    "FCT NOVA",
    "Faculdade de Ciências e Tecnologia da Universidade NOVA de Lisboa",
  ],
  url: "https://www.fct.unl.pt/",
  address: campusAddress,
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "Universidade NOVA de Lisboa",
    alternateName: ["NOVA University Lisbon", "UNL"],
    url: "https://www.unl.pt/",
  },
};

// The ways people search for the club, in both languages.
const alternateNames = [
  siteConfig.shortName,
  `${siteConfig.name} ${siteConfig.institution}`,
  `${siteConfig.shortName} ${siteConfig.institution}`,
  `${siteConfig.institution} Finance Club`,
  `Clube de Finanças da ${siteConfig.institution}`,
  `Núcleo de Finanças da ${siteConfig.institution}`,
];

const topics = [
  "Finance",
  "Financial literacy",
  "Investment",
  "Portfolio management",
  "Capital markets",
  "Quantitative finance",
  "Algorithmic trading",
  "Personal finance",
  "Monetary policy",
  "Finanças",
  "Literacia financeira",
  "Investimento",
  "Mercados financeiros",
  "Finanças quantitativas",
  "Finanças pessoais",
];

const keywords = {
  en: "finance club, student finance club Lisbon, NOVA FCT, investment club, virtual investment fund, quantitative finance, financial literacy, Caparica, Almada, Lisbon",
  pt: "clube de finanças, núcleo de finanças, clube de investimento, NOVA FCT, Universidade NOVA de Lisboa, fundo de investimento virtual, finanças quantitativas, literacia financeira, Caparica, Almada, Lisboa",
};

function person(name: string): Node {
  const profile = memberLinkedIn[name];
  return { "@type": "Person", name, ...(profile ? { sameAs: [profile] } : {}) };
}

/** A short reference to the club, for publisher/parent fields on other pages. */
function organizationRef(): Node {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/nfc-mark-navy.png"),
  };
}

function departmentId(slug: string) {
  return absoluteUrl(`/departments/${slug}#organization`);
}

/** The club itself, in full. */
export function organization(lang: Language): Node {
  const logo = { "@type": "ImageObject", url: absoluteUrl("/brand/nfc-mark-navy.png") };
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    alternateName: alternateNames,
    url: absoluteUrl("/"),
    logo,
    image: logo,
    description: translate(lang, "site.missionStatement", missionStatement, {
      foundedYear: siteConfig.foundedYear,
      name: siteConfig.name,
      institutionFullName: translate(lang, "institution.full", siteConfig.institutionFullName),
    }),
    slogan: siteConfig.slogan,
    foundingDate: String(siteConfig.foundedYear),
    email: siteConfig.email,
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "general enquiries",
      availableLanguage: ["English", "Portuguese"],
    },
    address: campusAddress,
    location: {
      "@type": "Place",
      name: `${siteConfig.institution} — Campus de Caparica`,
      address: campusAddress,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Lisbon metropolitan area", alternateName: "Área Metropolitana de Lisboa" },
      { "@type": "Country", name: "Portugal" },
    ],
    parentOrganization: faculty,
    knowsAbout: topics,
    knowsLanguage: ["en", "pt-PT"],
    keywords: keywords[lang],
    subOrganization: departments.map((d) => ({
      "@type": "Organization",
      "@id": departmentId(d.slug),
      name: `${siteConfig.name} — ${d.name}`,
      url: pageUrl(lang, `/departments/${d.slug}`),
    })),
    sameAs: [siteConfig.instagram, siteConfig.linkedin, siteConfig.github],
  };
}

/** The site: its name in search results (instead of "Vercel") and its languages. */
export function website(lang: Language): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: alternateNames,
    url: absoluteUrl("/"),
    inLanguage: ["en", "pt-PT"],
    publisher: { "@id": ORGANIZATION_ID },
    description: translate(lang, "meta.site.description", SITE_DESCRIPTION),
  };
}

/** Home > … > current page. `trail` is [label, english path] pairs, last one = current page. */
export function breadcrumbs(lang: Language, trail: [string, string][]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[lang === "pt" ? "Início" : "Home", "/"] as [string, string], ...trail].map(
      ([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(lang, path) })
    ),
  };
}

/** The About page, about the club. */
export function aboutPage(lang: Language): Node {
  return {
    "@type": "AboutPage",
    url: pageUrl(lang, "/about"),
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
  };
}

// Series an article belongs to, from its slug ("markets-overview-4").
const SERIES: Record<string, string> = {
  "markets-overview": "Markets Overview",
  "bce-novidades": "BCE: What's New?",
};

/** One published piece. */
export function article(a: Article, lang: Language): Node {
  const url = pageUrl(lang, `/articles/${a.slug}`);
  const dept = a.department ? departments.find((d) => d.slug === a.department) : undefined;
  const series = SERIES[a.slug.replace(/-\d+$/, "")];
  // The language of the piece itself: PDFs say so, Sway presentations are in
  // Portuguese, image posts come in the page's language.
  const pdf = articlePdf(a, lang);
  const workLanguage = pdf?.language ? (pdf.language === "pt" ? "pt-PT" : "en") : a.url ? "pt-PT" : inLanguage(lang);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    name: a.title,
    ...(a.summary ? { description: translate(lang, `article.${a.slug}.summary`, a.summary) } : {}),
    image: [absoluteUrl(a.post?.[lang] ?? a.image)],
    datePublished: a.date,
    inLanguage: workLanguage,
    url,
    mainEntityOfPage: url,
    author: a.authors?.length ? a.authors.map(person) : organizationRef(),
    publisher: organizationRef(),
    ...(dept ? { articleSection: dept.name, sourceOrganization: { "@id": departmentId(dept.slug) } } : {}),
    ...(series ? { isPartOf: { "@type": "CreativeWorkSeries", name: series, publisher: { "@id": ORGANIZATION_ID } } } : {}),
    ...(pdf
      ? { associatedMedia: { "@type": "MediaObject", contentUrl: absoluteUrl(pdf.src), encodingFormat: "application/pdf" } }
      : {}),
    ...(a.url ? { sameAs: a.url } : {}),
    isAccessibleForFree: true,
    keywords: keywords[lang],
  };
}

/** A list of articles (the Articles page and the Archive). */
export function articleList(lang: Language, path: string, name: string, list: Article[]): Node {
  return {
    "@type": "CollectionPage",
    url: pageUrl(lang, path),
    name,
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: pageUrl(lang, `/articles/${a.slug}`),
        name: a.title,
      })),
    },
  };
}

/** A department as part of the club, with its coordinator and members. */
export function department(d: Department, lang: Language): Node {
  const others = d.members.filter((m) => m !== d.coordinator);
  return {
    "@type": "Organization",
    "@id": departmentId(d.slug),
    name: `${siteConfig.name} — ${d.name}`,
    alternateName: translate(lang, `dept.${d.slug}.short`, d.name.replace(/ Department$/, "")),
    url: pageUrl(lang, `/departments/${d.slug}`),
    description: translate(lang, `dept.${d.slug}.summary`, d.summary),
    parentOrganization: { "@id": ORGANIZATION_ID },
    ...(d.repo ? { sameAs: [d.repo] } : {}),
    member: [
      { "@type": "OrganizationRole", roleName: "Coordinator", member: person(d.coordinator) },
      ...others.map((name) => ({ "@type": "OrganizationRole", roleName: "Member", member: person(name) })),
    ],
  };
}

/** The Join page's FAQ, with exactly the questions and answers it shows. */
export function joinFaq(lang: Language): Node {
  const vars = {
    institution: translate(lang, "institution.short", siteConfig.institution),
    hours: recruitment.weeklyHours,
    season: translate(lang, `season.${recruitment.season.toLowerCase()}`, recruitment.season),
    year: recruitment.year,
  };
  return {
    "@type": "FAQPage",
    url: pageUrl(lang, "/join"),
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: joinFaqs.map((f, i) => ({
      "@type": "Question",
      name: translate(lang, `join.faq.${i}.q`, f.q, vars),
      acceptedAnswer: { "@type": "Answer", text: translate(lang, `join.faq.${i}.a`, f.a, vars) },
    })),
  };
}

/** A plain page of the site, about the club. */
export function webPage(lang: Language, path: string, name: string, description: string, extra: Node = {}): Node {
  return {
    "@type": "WebPage",
    url: pageUrl(lang, path),
    name,
    description,
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...extra,
  };
}

/** The Departments page: governance bodies and departments, each with its own page. */
export function unitList(lang: Language, name: string, description: string): Node {
  const units = [...governanceUnits, ...departments];
  return {
    ...webPage(lang, "/departments", name, description),
    "@type": "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: units.length,
      itemListElement: units.map((u, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: u.name,
        url: pageUrl(lang, `/departments/${u.slug}`),
      })),
    },
  };
}

/** The NFC Fund page. A simulated portfolio, so deliberately not an InvestmentFund. */
export function fundPage(lang: Language, name: string, description: string): Node {
  const investment = departments.find((d) => d.slug === "investment");
  return webPage(lang, "/fund", name, description, {
    ...(investment ? { author: { "@id": departmentId(investment.slug) } } : {}),
    keywords: lang === "pt" ? "fundo de investimento virtual, portefólio simulado, S&P 500" : "virtual investment fund, simulated portfolio, S&P 500",
  });
}

/** The Partners page, written for companies. */
export function partnersPage(lang: Language, name: string, description: string): Node {
  return webPage(lang, "/partners", name, description, {
    audience: { "@type": "BusinessAudience", name: lang === "pt" ? "Empresas" : "Companies" },
  });
}

/** Past elected leadership, term by term, as roles in the club (year-only dates, as the page shows). */
export function alumniPage(lang: Language, name: string, description: string): Node {
  const roles = alumniTerms.flatMap((term) =>
    term.groups.flatMap((g) => {
      // People sit either directly in a group (Board) or in its subgroups (General Council).
      const seats = [
        ...(g.people ?? []).map((p) => ({ p, body: g.title })),
        ...(g.subgroups ?? []).flatMap((sg) => sg.people.map((p) => ({ p, body: sg.title }))),
      ];
      return seats.map(({ p, body }) => ({
        "@type": "OrganizationRole",
        // Coordinators' "role" is their department ("Investments").
        roleName: g.title === "Coordinators" ? `Coordinator, ${p.role}` : `${body}: ${p.role}`,
        startDate: String(term.year),
        description: `${term.season} ${term.year}`,
        member: person(p.name),
      }));
    })
  );
  return webPage(lang, "/alumni", name, description, {
    mainEntity: { "@type": "Organization", "@id": ORGANIZATION_ID, name: siteConfig.name, member: roles },
  });
}

/** Wraps nodes in one @graph document. */
export function graph(...nodes: Node[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
