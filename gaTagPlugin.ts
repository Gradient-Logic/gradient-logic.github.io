import type { Plugin } from "vite";
import { DEFAULT_GA_ID } from "./src/analytics/gaId";

/**
 * Adds the GA4 tag to the static HTML pages (offer pages, thanks page).
 * The homepage is skipped: React loads GA there through <Analytics />,
 * so tagging it here would count each view twice.
 * The thanks page also sends `generate_lead`, so form sends can be
 * marked as a key event in GA4.
 */
export function gaTagPlugin(): Plugin {
  let id = DEFAULT_GA_ID;

  return {
    name: "gradient-ga-tag",
    configResolved(config) {
      id = config.env.VITE_GA_ID || DEFAULT_GA_ID;
    },
    transformIndexHtml(html, ctx) {
      const pagePath = ctx.path ?? "";
      if (pagePath === "/index.html" || pagePath === "index.html") return html;
      if (!/^G-[A-Z0-9]+$/.test(id)) return html;

      const lead = pagePath.startsWith("/thanks/")
        ? "\n      gtag('event', 'generate_lead');"
        : "";

      const tag = `    <script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${id}');${lead}
    </script>
  </head>`;

      return html.replace("</head>", tag);
    },
  };
}
