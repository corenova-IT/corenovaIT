import { heading, quoteForm } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

const AI_ITEMS = [
  "AI chatbots and virtual assistants for customer support and lead capture",
  "AI-powered product recommendations for Shopify and WooCommerce stores",
  "Content and copy generation tools embedded into CMS workflows",
  "AI-driven, natural-language product or content search",
  "Automated email and marketing personalization",
  "Voice and image recognition for custom applications",
  "Workflow automation connecting your site or app to internal tools",
  "Analytics and predictive insights dashboards",
];

export function GET() {
  return sitePage({
    path: "/ai",
    title: 'AI Integrations',
    description: 'Chatbots, voice agents, document search and automation added to the website or tools you already have.',
    main: `${heading("AI integrations", "Add intelligence<br><em>to any platform.</em>", "Every AI feature is scoped and tested before launch and added as a modular layer, so you are never locked into one vendor. Costs are disclosed upfront.")}
<section class="wrap"><ul class="ticks">${AI_ITEMS.map((i) => `<li class="rv">${i}</li>`).join("")}</ul></section>
${quoteForm()}`,
  });
}
