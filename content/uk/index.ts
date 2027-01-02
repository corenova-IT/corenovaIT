import { POSTS, type Post } from "@/content/blog";
import { SERVICES, type Service } from "@/content/services";

// What is different on corenovait.com, the UK and worldwide site. Anything not listed
// here is the same as on corenovait.com.au. lib/uk.ts builds the pages from it.

const au = (slug: string) => {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`No Australian article: ${slug}`);
  return post;
};

// An article that reads the same in both countries, with its own text file for the UK facts
const shared = (slug: string): Post => ({ ...au(slug), au: slug, file: `uk/posts/${slug}.md` });

// Articles on corenovait.com/blog, newest first. `au` joins an article to its Australian
// version, so Google shows each country the right one.
export const UK_POSTS: Post[] = [
  {
    slug: "shopify-fees-uk",
    au: "shopify-fees-australia",
    file: "uk/posts/shopify-fees-uk.md",
    title: "Shopify fees in the UK: what it really costs",
    seoTitle: "Shopify Fees UK 2027: Full Cost Guide",
    date: "2027-01-03",
    category: "Websites",
    summary: "Shopify costs £25 a month on Basic in the UK, plus 2% + 25p a sale. See every plan, fee and hidden cost, and when it's worth upgrading.",
    image: "/blog/shopify-fees-uk.jpg",
    alt: "Shopify plans in the UK per month: Basic £25, Grow £65, Advanced £344",
    ask: { title: "Planning a Shopify store?", text: "Tell us what you sell and how many orders you expect. We'll tell you which plan fits, which apps you can skip and what the build would cost.", interest: "Web development" },
  },
  shared("questions-before-hiring-web-developer"),
  shared("web-app-vs-website"),
];

const CHANGES: Record<string, Partial<Service>> = {
  "web-development": { posts: ["shopify-fees-uk", "questions-before-hiring-web-developer", "web-app-vs-website"] },
  "online-stores": { posts: ["shopify-fees-uk", "questions-before-hiring-web-developer"] },
  "custom-software": {
    name: "Bespoke software",
    title: "Bespoke Software Development UK",
    description: "Bespoke software for UK small businesses: internal tools, portals, system connections and automation. See typical UK costs and get a quote.",
    headline: ["Bespoke software", "built around your business."],
    lead: "Bespoke software does a job your off-the-shelf tools can't. We design and build internal tools, portals and system connections for small and growing businesses, one useful part at a time.",
    guide: "uk/services/custom-software.md",
  },
  crms: {
    title: "Bespoke CRM Development and CRM Setup",
    description: "One place for leads and customers: pipelines, follow-up automation and reports. We set up a ready-made CRM or build a bespoke one. Get a quote.",
  },
};

// Words in the shared service text that are different in the UK
const ukWords = (s: Service): Service =>
  JSON.parse(JSON.stringify(s).replaceAll("GST or VAT", "VAT").replaceAll("Xero, MYOB or Shopify", "Xero, Sage or Shopify"));

export const UK_SERVICES: Service[] = SERVICES.map((s) => ({ ...ukWords(s), ...CHANGES[s.slug] }));

// Title and search text of the other pages, where the UK site says something different
export const UK_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "CoreNovaIT | Web, App and Bespoke Software Agency UK",
    description: "UK digital agency for businesses: websites, web and mobile apps, bespoke software, AI, CRMs, motion graphics, design and SEO. White label for agencies too.",
  },
  "/partners": {
    title: "White Label Web Design and Development UK | CoreNovaIT",
    description: "White label web design, development, app and AI work for UK agencies, delivered under your brand, with an NDA and clear ownership terms.",
  },
  "/contact": {
    title: "Contact Us | CoreNovaIT",
    description: "Tell CoreNovaIT what you need: websites, apps, bespoke software, AI, design or SEO. Get a price in pounds.",
  },
};

// Pages that only make sense in Australia: on .com they lead to .com.au
export const AU_ONLY = [
  "/gst-calculator",
  "/payment-fee-calculator",
  ...POSTS.filter((p) => !UK_POSTS.some((u) => u.slug === p.slug)).map((p) => `/blog/${p.slug}`),
];
