import { POSTS, bodyOf, niceDate, type Post } from "@/content/blog";
import { heading } from "@/lib/blocks";
import { contents, markdown, readingMinutes } from "@/lib/markdown";
import { SITE_URL, esc, sitePage } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

// Same category first, then the newest of the rest
const related = (post: Post) =>
  POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

const schema = (post: Post) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const org = { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "CoreNovaIT", url: `${SITE_URL}/` };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        image: `${SITE_URL}${post.image}`,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: "Umair", worksFor: org },
        publisher: org,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
};

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return new Response("Not found", { status: 404 });
  const md = bodyOf(post);

  return sitePage({
    path: `/blog/${post.slug}`,
    title: post.seoTitle ?? post.title,
    description: post.summary,
    main: `${schema(post)}
<div class="post-head">${heading(`<a href="/blog">Blog</a> / ${esc(post.category)}`, esc(post.title), esc(post.summary))}</div>
<article class="wrap article">
  <p class="byline">By Umair, CoreNovaIT <span>·</span> <time datetime="${esc(post.updated ?? post.date)}">${post.updated ? "Updated " : ""}${niceDate(post.updated ?? post.date)}</time> <span>·</span> ${readingMinutes(md)} min read</p>
  <img src="${esc(post.image)}" alt="${esc(post.alt)}" width="1200" height="675">
  ${post.credit ? `<p class="credit">Photo: <a href="${esc(post.credit.url)}" target="_blank" rel="noopener">${esc(post.credit.name)}</a>, Unsplash</p>` : ""}
  <nav class="toc" aria-label="In this article"><details open><summary>In this article</summary><ul>${contents(md).map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ul></details><script>if(innerWidth<701)document.querySelector(".toc details").open=false</script></nav>
  ${markdown(md)}
  <section class="why">
    <h2>Good work may cost less than you think</h2>
    <p>We talk with you first and take the time to understand your business. Then we put together a careful quote you can manage. We want you to start that business, grow it and keep believing in it. Whatever is in our hands, we're here to help.</p>
  </section>
  <aside class="ask">
    <h2>${esc(post.ask.title)}</h2>
    <p>${esc(post.ask.text)}</p>
    <a class="pill lime" href="/contact?interest=${encodeURIComponent(post.ask.interest)}">Get a quote <i class="ar"></i></a>
  </aside>
</article>
<section class="wrap"><h2 class="h2">Read next</h2>
<div class="posts">${related(post)
      .map((p) => `<a class="post-card" href="/blog/${esc(p.slug)}"><time datetime="${esc(p.date)}">${esc(p.category)}</time><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`)
      .join("")}</div></section>`,
  });
}
