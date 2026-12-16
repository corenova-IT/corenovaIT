import { heading, quoteForm } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

const PLATFORMS = [
  {
    tag: "E-commerce",
    name: "Shopify",
    blurb: "Store architecture, theme development, and app integrations, built for real product catalogs.",
    points: [
      "Theme customization or custom Liquid development",
      "Payment, shipping, reviews & email app integrations",
      "Product upload with variants and inventory",
      "Live test transaction before go-live",
    ],
  },
  {
    tag: "Guided build",
    name: "Wix",
    blurb: "Template or fully custom design, built in the Wix Editor with the apps your business needs.",
    points: [
      "Wireframe and layout approval upfront",
      "Booking, forms & e-commerce app integrations",
      "SEO basics: meta tags, alt text, sitemap",
      "Plain-language content-editing guide on handover",
    ],
  },
  {
    tag: "Guided build",
    name: "Squarespace",
    blurb: "Template selection by industry, with custom CSS where the design needs it.",
    points: [
      "Structure and page-hierarchy planning",
      "Booking, email marketing & analytics integrations",
      "Native features disclosed vs. custom code",
      "Short training video for content management",
    ],
  },
  {
    tag: "Custom CMS",
    name: "WordPress",
    blurb: "Custom-built or premium-theme sites, always staged before they touch production.",
    points: [
      "Staging environment — never built on live",
      "Vetted, fully documented plugin selection",
      "Security setup: SSL, firewall, backups, hardening",
      "Cross-browser and cross-device QA",
    ],
  },
  {
    tag: "E-commerce",
    name: "WooCommerce",
    blurb: "Store architecture and checkout built around your tax and shipping needs.",
    points: [
      "Tax rules, shipping zones & payment gateways",
      "Product upload with variants, stock & SKUs",
      "End-to-end cart and checkout testing",
      "Order-flow monitoring through the first week",
    ],
  },
  {
    tag: "Full build",
    name: "Custom Development",
    blurb: "Bespoke architecture for requirements no platform template can meet.",
    points: [
      "Technical architecture: stack, hosting, database",
      "Sprint-based development with visible progress",
      "API and integration development, documented",
      "Codebase docs and architecture diagram on handover",
    ],
  },
];

export function GET() {
  return sitePage({
    path: "/platforms",
    title: 'Platforms',
    description: 'Shopify, Wix, Squarespace, WordPress, WooCommerce and fully custom development.',
    main: `${heading("Platforms", "Built on whatever<br><em>your business runs on.</em>", "Each platform has its own workflow, from discovery to after launch.")}
<section class="wrap tiles">${PLATFORMS.map((p) => `<article class="tile rv"><p class="tag">[ ${p.tag} ]</p><h2>${p.name}</h2><p>${p.blurb}</p><ul>${p.points.map((x) => `<li>${x}</li>`).join("")}</ul></article>`).join("")}</section>
${quoteForm()}`,
  });
}
