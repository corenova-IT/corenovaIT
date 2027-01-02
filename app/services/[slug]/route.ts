import { POSTS } from "@/content/blog";
import { CASE_STUDIES } from "@/content/case-studies";
import { SERVICES, type Service } from "@/content/services";
import { cases, heading, quoteForm, stories } from "@/lib/blocks";
import { markdown } from "@/lib/markdown";
import { SITE_URL, between, esc, home, sitePage } from "@/lib/site";
import { readFileSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

const BUILD_STEPS: NonNullable<Service["steps"]> = [
  ["Discover", "We learn what the business needs and agree what to build."],
  ["Design", "You see the layout and the look, and approve them before we build."],
  ["Build", "We build in stages, so you can see progress as it happens."],
  ["Launch & support", "We put it live, hand it over and agree the support you need."],
];

// The video (or picture) of the same service on the home page
const film = (id: string) =>
  between(between(home(), `<article class="sv rv" id="${id}">`, "</article>"), '<div class="pic', "</div>");

const schema = (s: Service) => {
  const url = `${SITE_URL}/services/${s.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: s.description,
        url,
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "CoreNovaIT", url: `${SITE_URL}/` },
        areaServed: ["AU", "GB", "US", "CA"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
};

const work = (s: Service) => {
  const items = (s.work ?? []).flatMap((id) => CASE_STUDIES.filter((c) => c.story?.id === id));
  return items.length
    ? `<section class="wrap stories"><h2 class="h2">Work we have done</h2>${stories(items)}</section>`
    : "";
};

// Screens from the portfolio that belong to this service
const portfolio = (s: Service) => {
  const items = CASE_STUDIES.filter((c) => c.services?.includes(s.slug));
  return items.length
    ? `<section class="wrap portfolio" id="portfolio"><h2 class="h2">Our portfolio</h2>${cases(items)}
<p class="more"><a class="pill lime" href="/case-studies">See all our work <i class="ar"></i></a></p></section>`
    : "";
};

const guide = (s: Service) =>
  s.guide
    ? `<article class="wrap article">${markdown(readFileSync(path.join(process.cwd(), "content", "services", `${s.slug}.md`), "utf8"))}</article>`
    : "";

const reading = (s: Service) => {
  const items = (s.posts ?? []).flatMap((slug) => POSTS.filter((p) => p.slug === slug));
  return items.length
    ? `<section class="wrap"><h2 class="h2">Read before you decide</h2>
<div class="posts">${items
        .map((p) => `<a class="post-card" href="/blog/${esc(p.slug)}"><time datetime="${esc(p.date)}">${esc(p.category)}</time><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`)
        .join("")}</div></section>`
    : "";
};

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return new Response("Not found", { status: 404 });

  // The home page form, with this service already ticked
  const form = quoteForm().replace(`value="${esc(s.interest)}"`, `value="${esc(s.interest)}" checked`);

  return sitePage({
    path: `/services/${s.slug}`,
    title: s.title,
    description: s.description,
    main: `${schema(s)}
<div class="svc-head">${heading(`<a href="/services">Services</a> / ${esc(s.name)}`, `${esc(s.headline[0])} <em>${esc(s.headline[1])}</em>`, esc(s.lead))}
<p class="wrap"><a class="pill lime" href="#quote">Get a quote <i class="ar"></i></a></p></div>
<section class="wrap svc-film">${film(s.film)}</section>
${portfolio(s)}
<section class="wrap"><h2 class="h2">What we do</h2>
<ul class="ticks">${s.items.map(([n, t]) => `<li class="rv"><b>${esc(n)}</b><br>${esc(t)}</li>`).join("")}</ul></section>
<section class="wrap"><h2 class="h2">Is this you?</h2>
<ul class="ticks">${s.fit.map((t) => `<li class="rv">${esc(t)}</li>`).join("")}</ul></section>
<section class="wrap process"><h2 class="h2">How it works</h2>
<ol>${(s.steps ?? BUILD_STEPS).map(([n, t], i) => `<li class="rv" style="--d:${i}"><b>${i + 1}</b><h3>${esc(n)}</h3><p>${esc(t)}</p></li>`).join("")}</ol></section>
${guide(s)}
${work(s)}
<section class="wrap faq-list"><h2 class="h2">Common questions</h2>
<div class="qa">${s.faq.map(([q, a], i) => `<details class="rv" name="faq"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
${reading(s)}
${form}`,
  });
}
