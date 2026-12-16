import { heading, quoteForm } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

const FAQS = [
  {
    q: "Do you offer white label for agencies?",
    a: "Yes. For agencies, staging URLs, invoices, emails, and footers all stay white-label — our name never appears in a client-facing deliverable.",
  },
  {
    q: "Which platforms do you actually build on?",
    a: "Shopify, Wix, Squarespace, WordPress, WooCommerce, and fully custom development — each with its own documented workflow, from discovery through post-launch.",
  },
  {
    q: "How does AI get added to an existing site?",
    a: "As a modular layer on top of whatever platform you're already on — chatbots, recommendations, search, or automation — scoped, tested, and disclosed before launch, with no vendor lock-in.",
  },
  {
    q: "What happens after launch?",
    a: "A bug-fix window on every project, plus an optional maintenance or SLA-based support retainer, so nothing is stranded once the site goes live.",
  },
  {
    q: "Who owns the code and designs when it's done?",
    a: "You do. IP and ownership terms are agreed upfront and everything is fully transferable — no lock-in to us as the developer.",
  },
];

export function GET() {
  return sitePage({
    path: "/faq",
    title: 'FAQ',
    description: 'Common questions about working with CoreNovaIT.',
    main: `${heading("FAQ", "Common<br><em>questions.</em>")}
<section class="wrap faq-list"><div class="qa">${FAQS.map((f, i) => `<details class="rv" name="faq"${i === 0 ? " open" : ""}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}</div></section>
${quoteForm()}`,
  });
}
