import { AU_ONLY, UK_POSTS } from "@/content/uk";

// The two sites: corenovait.com.au for Australia, corenovait.com for the UK and everyone else

export const AU_URL = "https://corenovait.com.au";
export const UK_URL = "https://corenovait.com";

// Articles whose address differs between the two sites: Australian path -> UK path
const PAIRS = new Map(UK_POSTS.filter((p) => p.au).map((p) => [`/blog/${p.au}`, `/blog/${p.slug}`]));

// Tells Google which version belongs to which country. Takes the path on either site,
// and gives nothing for a page that exists in Australia only.
export function alternates(path: string): string {
  const auPath = [...PAIRS].find(([, uk]) => uk === path)?.[0] ?? path;
  const uk = PAIRS.get(auPath) ?? (AU_ONLY.includes(auPath) ? null : auPath);
  if (uk === null) return "";
  return [
    ["en-AU", AU_URL + auPath],
    ["en-GB", UK_URL + uk],
    ["x-default", UK_URL + uk],
  ]
    .map(([lang, url]) => `<link rel="alternate" hreflang="${lang}" href="${url}">\n`)
    .join("");
}
