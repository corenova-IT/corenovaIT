import { heading, quoteForm } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

const STEPS = [
  { num: "01", title: "Discovery Call", desc: "Goals, audience, budget, timeline." },
  { num: "02", title: "Proposal & Scope of Work", desc: "Deliverables, milestones, pricing." },
  { num: "03", title: "Kickoff", desc: "Point of contact assigned, shared tools set up." },
  { num: "04", title: "Execution in Sprints", desc: "Visible progress, not one black-box delivery." },
  { num: "05", title: "Your Review Checkpoints", desc: "Feedback built into the process, not bolted on after." },
  { num: "06", title: "Delivery & Handover", desc: "Final files and access, documentation, training." },
  { num: "07", title: "Post-Launch Support", desc: "Bug fixes, maintenance, or a retainer option." },
];

export function GET() {
  return sitePage({
    path: "/process",
    title: 'Process',
    description: 'How a CoreNovaIT project runs, from the first call to support after launch.',
    main: `${heading("Process", "Every project,<br><em>one structure.</em>", "The same seven checkpoints on every project, so you always know where it stands.")}
<section class="wrap"><ol class="numbered">${STEPS.map((s) => `<li class="rv"><b>${s.num}</b><h2>${s.title}</h2><p>${s.desc}</p></li>`).join("")}</ol></section>
${quoteForm()}`,
  });
}
