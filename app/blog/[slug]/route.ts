import { POSTS } from "@/content/blog";
import { heading } from "@/lib/blocks";
import { esc, sitePage } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return new Response("Not found", { status: 404 });

  return sitePage({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.summary,
    main: `${heading(esc(post.date), esc(post.title))}
<article class="wrap article">
  ${post.image ? `<img src="${esc(post.image)}" alt="">` : ""}
  ${post.body.map((p) => `<p>${esc(p)}</p>`).join("")}
  <p class="more"><a class="pill lime" href="/blog">All articles <i class="ar"></i></a></p>
</article>`,
  });
}
