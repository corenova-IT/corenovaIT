import { AU_ONLY, UK_META, UK_POSTS, UK_SERVICES } from "@/content/uk";
import { GET as about } from "@/app/about/route";
import { GET as ai } from "@/app/ai/route";
import { GET as caseStudies } from "@/app/case-studies/route";
import { GET as contact } from "@/app/contact/route";
import { GET as faq } from "@/app/faq/route";
import { GET as partners } from "@/app/partners/route";
import { GET as platforms } from "@/app/platforms/route";
import { GET as process } from "@/app/process/route";
import { GET as homePage } from "@/app/route";
import { GET as services } from "@/app/services/route";
import { AU_URL, UK_URL } from "@/lib/markets";
import { blogPage } from "@/lib/pages/blog";
import { postPage } from "@/lib/pages/post";
import { servicePage } from "@/lib/pages/service";
import { esc } from "@/lib/site";

// corenovait.com: the same pages as corenovait.com.au, turned into the UK version.
// next.config.mjs sends requests for corenovait.com to app/uk, which calls ukResponse.

const PAGES: Record<string, () => Response | Promise<Response>> = {
  "/": homePage,
  "/about": about,
  "/ai": ai,
  "/blog": () => blogPage(UK_POSTS),
  "/case-studies": caseStudies,
  "/contact": contact,
  "/faq": faq,
  "/partners": partners,
  "/platforms": platforms,
  "/process": process,
  "/services": services,
  ...Object.fromEntries(UK_SERVICES.map((s) => [`/services/${s.slug}`, () => servicePage(s, UK_POSTS)])),
  ...Object.fromEntries(UK_POSTS.map((p) => [`/blog/${p.slug}`, () => postPage(p, UK_POSTS)])),
};

export const UK_PATHS = [...Object.keys(PAGES), ...AU_ONLY, "/robots.txt", "/sitemap.xml"];

// Every page has these, so a missing one means the home page changed: stop the build
// rather than publish Australian details on the UK site.
function swap(html: string, from: string | RegExp, to: string, where: string): string {
  if (typeof from === "string" ? !html.includes(from) : html.search(from) < 0) throw new Error(`UK site: "${from}" not found on ${where}. Update lib/uk.ts.`);
  return html.replace(from, () => to);
}

const BUDGETS = [
  ["$2,000 – $5,000", "£1,000 – £2,500"],
  ["$5,000 – $10,000", "£2,500 – £5,000"],
  ["$10,000 +", "£5,000 +"],
];

function toUk(html: string, path: string): string {
  let out = html
    .replaceAll(`${AU_URL}/`, `${UK_URL}/`)
    .replace(/"areaServed": ?"AU"/g, '"areaServed":"GB"')
    .replace(/"areaServed": ?\["AU", ?"GB", ?"US", ?"CA"\]/g, '"areaServed":["GB","US","CA","AU"]');

  // The links above now all say .com, including the one to the Australian version
  out = out.replace(/(<link rel="alternate" hreflang="en-AU" href=")https:\/\/corenovait\.com\//, (_, tag: string) => `${tag}${AU_URL}/`);

  out = swap(out, '<html lang="en">', '<html lang="en-GB">', path);
  out = swap(out, '<a href="/gst-calculator">GST Calculator</a><a href="/payment-fee-calculator">Fee Calculator</a>', "", path);
  out = swap(out, '<a href="mailto:contact@corenovait.com.au">contact@corenovait.com.au</a>', "", path);
  out = swap(out, "<b>Custom software</b>", "<b>Bespoke software</b>", path);

  // UK offices first
  const [australia] = /<address><b>Australia<\/b>[\s\S]*?<\/address>\s*/.exec(out) ?? [""];
  out = swap(out, australia || "the Australian address", "", path);
  out = swap(out, /(?<=<address><b>Birmingham<\/b>[\s\S]*?<\/address>\s*)(?=<\/div>)/, australia, path);

  if (out.includes('name="budget"')) {
    for (const [from, to] of BUDGETS) {
      if (!out.includes(from)) throw new Error(`UK site: budget "${from}" not found on ${path}. Update lib/uk.ts.`);
      out = out.replaceAll(from, to);
    }
    out = swap(out, "e.g. $1,500 or $300 a month", "e.g. £800 or £150 a month", path);
  }

  if (path === "/about") out = swap(out, /<section class="wrap" id="australia">[\s\S]*?<\/section>/, "", path);
  if (path === "/partners") {
    out = swap(out, "You resell our work", "White label web design, development, apps and AI for UK agencies. You resell our work", path);
  }

  const meta = UK_META[path];
  if (meta) {
    const [title, description] = [esc(meta.title), esc(meta.description)];
    out = swap(out, /<title>[^<]*<\/title>/, `<title>${title}</title>`, path);
    out = swap(out, /(?<=<meta property="og:title" content=")[^"]*/, title, path);
    out = swap(out, /(?<=<meta name="description" content=")[^"]*/, description, path);
    out = swap(out, /(?<=<meta property="og:description" content=")[^"]*/, description, path);
  }
  return out;
}

const text = (body: string, type: string) => new Response(body, { headers: { "Content-Type": type } });

const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES)
    .map((p) => {
      const post = UK_POSTS.find((x) => p === `/blog/${x.slug}`);
      return `<url><loc>${UK_URL}${p === "/" ? "" : p}</loc>${post ? `<lastmod>${post.updated ?? post.date}</lastmod>` : ""}</url>`;
    })
    .join("\n")}\n</urlset>\n`;

export async function ukResponse(path: string): Promise<Response> {
  if (path === "/robots.txt") return text(`User-Agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${UK_URL}/sitemap.xml\n`, "text/plain; charset=utf-8");
  if (path === "/sitemap.xml") return text(sitemap(), "application/xml; charset=utf-8");
  if (AU_ONLY.includes(path)) return new Response(null, { status: 308, headers: { Location: AU_URL + path } });

  const page = PAGES[path];
  if (!page) return new Response("Not found", { status: 404 });
  return text(toUk(await (await page()).text(), path), "text/html; charset=utf-8");
}
