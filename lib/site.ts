import { readFileSync } from "node:fs";
import path from "node:path";
import { AU_URL, alternates } from "@/lib/markets";

// Every page is built from the home page (public/home/index.html): its menu,
// footer, styles and script. Change them there and all pages follow.

export const SITE_URL = AU_URL;

// The company details search engines and AI assistants read, kept in the home page only
export const organization = (): Record<string, unknown> => {
  const json = between(home(), '<script type="application/ld+json">', "</script>", false).replace(/^<script[^>]*>/, "");
  return JSON.parse(json)["@graph"].find((n: { "@type": string }) => n["@type"] === "Organization");
};

export const home = () => readFileSync(path.join(process.cwd(), "public", "home", "index.html"), "utf8");

export function between(html: string, start: string, end: string, keepEnd = true): string {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw new Error(`Home page section not found: ${start}`);
  return html.slice(a, keepEnd ? b + end.length : b);
}

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Links that point at a section of the home page, seen from another page
const ELSEWHERE: Record<string, string> = {
  "#top": "/",
  "#about": "/about",
  "#services": "/services",
  "#works": "/case-studies",
  "#process": "/process",
  "#white-label": "/partners",
  "#faq": "/faq",
  "#quote": "/contact",
  "#contact": "/contact",
};

function relink(html: string, hasForm: boolean): string {
  return html.replace(/href="(#[a-z0-9-]+)"/g, (all, hash: string) => {
    if (hash === "#quote" && hasForm) return all;
    if (hash.startsWith("#s-")) return `href="/services/${hash.slice(3)}"`;
    return ELSEWHERE[hash] ? `href="${ELSEWHERE[hash]}"` : all;
  });
}

// The same rule as components/GoogleAnalytics.tsx: only when a Measurement ID is set
export function withAnalytics(html: string): string {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !/^[A-Za-z0-9-]+$/.test(id)) return html;
  return html.replace(
    "</head>",
    `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>\n` +
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}')</script>\n</head>`
  );
}

export const htmlResponse = (html: string) =>
  new Response(withAnalytics(html), { headers: { "Content-Type": "text/html; charset=utf-8" } });

type Page = { path: string; title: string; description: string; main: string };

export function sitePage({ path: url, title, description, main }: Page): Response {
  const source = home();
  const hasForm = main.includes('id="form"');
  const fullTitle = `${title} | CoreNovaIT`;

  // Functions, not strings: in a replacement string the "$1" of "$1,500" would be read as a group
  const head = between(source, "<head>", "</head>")
    .replace(/<link rel="preload"[^>]*>\r?\n?/g, "") // the banner pictures are on the home page only
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(fullTitle)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, tag: string) => `${tag}${esc(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, tag: string) => `${tag}${SITE_URL}${url}`)
    .replace(/(?=<meta name="theme-color")/, () => alternates(url))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, tag: string) => `${tag}${esc(fullTitle)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, tag: string) => `${tag}${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, tag: string) => `${tag}${SITE_URL}${url}`)
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      () => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...organization() }).replace(/</g, "\\u003c")}</script>`
    )
    .replace(/(<link rel="stylesheet" href="\/home\/home\.css[^>]*>)/, `$1\n<link rel="stylesheet" href="/home/pages.css?v=12">`);

  const menu = relink(between(source, '<svg width="0"', "</nav>"), hasForm).replace(
    new RegExp(`<a href="${url}">`, "g"),
    `<a href="${url}" aria-current="page">`
  );
  const footer = relink(between(source, '<footer class="cta"', "</footer>"), hasForm);
  const script = between(source, '<script src="/home/home.js', "</script>");

  return htmlResponse(
    `<!DOCTYPE html>\n<html lang="en">\n${head}\n<body id="top" class="inner">\n${menu}\n<main>\n${main}\n</main>\n${footer}\n${script}\n</body>\n</html>\n`
  );
}
