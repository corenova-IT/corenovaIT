import { CATEGORIES } from "@/content/case-studies";
import { cases, filters, heading, stories } from "@/lib/blocks";
import { sitePage } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return sitePage({
    path: "/case-studies",
    title: 'Case Studies',
    description: 'Websites, apps, AI tools, design and video work by CoreNovaIT.',
    main: `${heading("Case studies", "Work that moves<br><em>businesses forward.</em>")}
<section class="wrap">
  ${filters(CATEGORIES)}
  ${cases()}
</section>
<section class="wrap stories">${stories()}</section>`,
  });
}
