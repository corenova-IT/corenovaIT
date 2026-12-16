import { heading } from "@/lib/blocks";
import { between, home, sitePage } from "@/lib/site";

export const dynamic = "force-static";

// The rows are the ones on the home page; "Get a quote" opens the contact page with the service ticked
function rows() {
  return (between(home(), '<section class="wrap" id="services">', "</section>").match(/<article class="sv[\s\S]*?<\/article>/g) ?? [])
    .join("")
    .replace(/href="#quote" data-pick="([^"]*)"/g, (_, name: string) => `href="/contact?interest=${encodeURIComponent(name)}"`);
}

export function GET() {
  return sitePage({
    path: "/services",
    title: 'Services',
    description: 'Websites, web and mobile apps, AI, CRMs, SaaS, motion graphics, design and SEO from one team.',
    main: `${heading("Services", "Everything your business<br><em>needs, in one place.</em>", "Ten services, one team, one point of contact.")}
<section class="wrap rows">${rows()}</section>`,
  });
}
