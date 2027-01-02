import { SITE_URL, esc } from "@/lib/site";

// Shared parts of the free calculator pages

type Faq = [string, string][];

export const toolSchema = (name: string, path: string, description: string, faq: Faq) => {
  const url = `${SITE_URL}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        description,
        url,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        inLanguage: "en-AU",
        offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "CoreNovaIT", url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
};

export const toolFaq = (faq: Faq) => `
<section class="wrap faq-list"><h2 class="h2">Common questions</h2>
<div class="qa">${faq.map(([q, a], i) => `<details class="rv" name="faq"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>`;
