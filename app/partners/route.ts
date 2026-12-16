import { heading, quoteForm, testimonial } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

const TRUST_ITEMS = [
  { title: "White-label readiness", desc: "our branding never appears in emails, invoices, staging URLs, or footers." },
  { title: "Non-compete assurance", desc: "written confirmation we won't approach your end-clients directly." },
  { title: "Communication that reflects well on you", desc: "professional, fast, no jargon to translate." },
  { title: "Scalability", desc: "one project or ten at once, no drop in quality." },
  { title: "Reporting you can forward as-is", desc: "clean updates you can send straight to your client." },
  { title: "Clear IP and ownership terms", desc: "all code, designs, and assets are fully transferable." },
  { title: "Consistent quality across platforms", desc: "not just one specialty." },
  { title: "Backup and redundancy", desc: "a team behind the work, not a single point of failure." },
  { title: "Agency-friendly pricing", desc: "partner rates, an NDA, and a clear escalation path." },
  { title: "Fast turnaround without sacrificing QA", desc: "your reputation depends on our delivery." },
];

const PROOF_ITEMS = [
  "Staging link access throughout every build, on every platform.",
  "App and plugin lists disclosed upfront — no hidden paid dependencies.",
  "Theme and plugin edits documented, so you're never locked into one developer.",
  "Security checklists and architecture diagrams shared as written documents.",
  "Every AI feature scoped and tested before launch, with data use disclosed in writing.",
];

export function GET() {
  return sitePage({
    path: "/partners",
    title: 'White Label for Agencies',
    description: 'White-label website, app, design and AI work for agencies, delivered under your brand.',
    main: `${heading("White label for agencies", "Your brand.<br><em>Our build team.</em>", "You resell our work under your own name, so we built our process around what you need to check first.")}
<section class="wrap"><ul class="ticks">${TRUST_ITEMS.map((t) => `<li class="rv"><strong>${t.title}</strong>: ${t.desc}</li>`).join("")}</ul></section>
<section class="wrap"><h2 class="h2 rv">Proof, not <em>promises.</em></h2><ul class="ticks">${PROOF_ITEMS.map((i) => `<li class="rv">${i}</li>`).join("")}</ul></section>
${testimonial()}
${quoteForm()}`,
  });
}
