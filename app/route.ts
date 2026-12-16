import { readFile } from "node:fs/promises";
import path from "node:path";

// The home page is a self-contained page (public/home/) with its own design, so it
// is served as is instead of going through the layout the other pages share.
export const dynamic = "force-static";

export async function GET() {
  let html = await readFile(path.join(process.cwd(), "public", "home", "index.html"), "utf8");

  // Same rule as components/GoogleAnalytics.tsx: only when a Measurement ID is set
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (gaId && /^[A-Za-z0-9-]+$/.test(gaId)) {
    html = html.replace(
      "</head>",
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>\n` +
        `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}')</script>\n</head>`
    );
  }

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
