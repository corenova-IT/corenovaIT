import { CASE_STUDIES, type CaseStudy } from "@/content/case-studies";
import { between, esc, home } from "@/lib/site";

// Pieces shared by the inner pages

export const heading = (tag: string, title: string, lead = "") => `
<section class="wrap ph-head">
  <p class="tag rv">[ ${tag} ]</p>
  <h1 class="ph-title rv">${title}</h1>
  ${lead ? `<p class="lead rv">${lead}</p>` : ""}
</section>`;

export const filters = (names: readonly string[]) => `
<div class="filters" role="group" aria-label="Filter">
  ${["All", ...names].map((n, i) => `<button type="button" data-filter="${esc(n)}" aria-pressed="${i === 0}">${esc(n)}</button>`).join("")}
</div>`;

const card = (c: CaseStudy) => `
<article class="case rv${c.shot ? ` shot ${c.shot}` : ""}" data-cat="${esc(c.category)}">
  <div class="case-pic"${c.shot === "app" ? ` style="background-image:url(${esc(c.image)})"` : ""}>
    <img loading="lazy" decoding="async" src="${esc(c.image)}" alt="${esc(c.alt)}">
    <p class="case-tags">${c.concept ? '<span class="concept">Concept design</span>' : ""}${c.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
  </div>
  <h2>${esc(c.title)}</h2>
  ${c.story ? `<a class="case-more" href="/case-studies#${c.story.id}">Read the story</a>` : ""}
</article>`;

export const stories = (items: CaseStudy[] = CASE_STUDIES) =>
  items
    .flatMap(({ title, story }) =>
      story
        ? [`<article class="story" id="${story.id}">
  <p class="tag">[ ${esc(title)} ]</p>
  <h2>${esc(story.headline)}</h2>
  <h3>The need</h3><p>${esc(story.need)}</p>
  <h3>What we did</h3><p>${esc(story.did)}</p>
  <h3>The result</h3><p>${esc(story.result)}</p>
  <p><a href="${esc(story.site)}" target="_blank" rel="noopener">Visit ${esc(title)}</a></p>
</article>`]
        : []
    )
    .join("");

export const cases = (items: CaseStudy[] = CASE_STUDIES) => `<div class="cases">${items.map(card).join("")}</div>`;

// The quote form and the testimonial are the ones on the home page,
// without the home page's section numbers ("[ 08 — Contact ]" becomes "[ Contact ]")
const section = (start: string) => between(home(), start, "</section>").replace(/\[ \d+ — /g, "[ ");
export const quoteForm = () => section('<section class="wrap quote" id="quote">');
export const testimonial = () => section('<section class="wrap test two" id="testimonials">');
