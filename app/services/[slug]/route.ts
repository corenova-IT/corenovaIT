import { POSTS } from "@/content/blog";
import { SERVICES } from "@/content/services";
import { servicePage } from "@/lib/pages/service";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? servicePage(s, POSTS) : new Response("Not found", { status: 404 });
}
