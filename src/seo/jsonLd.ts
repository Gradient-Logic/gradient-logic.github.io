import { SITE, copy } from "../content";

const ORG_ID = "https://gradient-logic.com/#organization";
const WEBSITE_ID = "https://gradient-logic.com/#website";
const PERSON_ID = "https://gradient-logic.com/#pavlos-polydoras";

/** JSON-LD graph for index.html (static; do not also inject client-side). */
export function buildJsonLdGraph() {
  const t = copy.en;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        url: "https://gradient-logic.com/",
        description: t.hero.sub,
        email: SITE.email,
        logo: {
          "@type": "ImageObject",
          url: "https://gradient-logic.com/apple-touch-icon.png",
          width: 180,
          height: 180,
        },
        image: "https://gradient-logic.com/og.png",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Athens",
          addressCountry: "GR",
        },
        areaServed: "Worldwide",
        knowsAbout: [
          "Enterprise AI strategy",
          "AI agents",
          "Retrieval-augmented generation (RAG)",
          "Model Context Protocol (MCP)",
          "LLM evaluation",
          "AI for manufacturing and engineering",
          "AI for retail and showrooms",
          "AI for wholesale and B2B commerce",
        ],
        founder: { "@id": PERSON_ID },
        sameAs: [SITE.linkedin, SITE.github],
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Pavlos Polydoras",
        worksFor: { "@id": ORG_ID },
        sameAs: [SITE.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.name,
        url: "https://gradient-logic.com/",
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
        description: t.hero.sub,
      },
      {
        "@type": "SoftwareApplication",
        name: "StoreMate AI",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: t.storemate.sub,
        url: "https://gradient-logic.com/#storemate",
        provider: { "@id": ORG_ID },
      },
    ],
  };
}
