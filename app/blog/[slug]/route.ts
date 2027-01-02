import { POSTS } from "@/content/blog";
import { postPage } from "@/lib/pages/post";

export const dynamic = "force-static";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return post ? postPage(post, POSTS) : new Response("Not found", { status: 404 });
}
