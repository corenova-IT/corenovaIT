import type { Post } from "@/content/blog";
import { filters, heading, quoteForm } from "@/lib/blocks";
import { esc, sitePage } from "@/lib/site";

const list = (posts: Post[]) => {
  if (posts.length === 0) return `<p class="lead rv">Our first articles are on the way.</p>`;
  return `${filters([...new Set(posts.map((p) => p.category))])}
<div class="posts post-list">${posts.map(
    (p) => `<a class="post-card rv" data-cat="${esc(p.category)}" href="/blog/${esc(p.slug)}">
  <img loading="lazy" decoding="async" src="${esc(p.image)}" alt="" width="600" height="338">
  <time datetime="${esc(p.date)}">${esc(p.category)}</time><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></a>`
  ).join("")}</div>`;
};

export function blogPage(posts: Post[]): Response {
  return sitePage({
    path: "/blog",
    title: "Blog: Websites, Payments, Apps, AI and SEO",
    description: "Plain-English guides to websites, online stores, payments, apps, CRMs, AI, IT and SEO: what things cost, how they compare and what to ask.",
    main: `${heading("Blog", "Ideas and<br><em>updates.</em>")}
<section class="wrap">${list(posts)}</section>
${quoteForm()}`,
  });
}
