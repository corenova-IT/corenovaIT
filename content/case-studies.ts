// The work shown on /case-studies. To add a project, put its picture in
// public/work/ (or reuse one below) and add an entry below the first four, which
// are also shown on /about.

export const CATEGORIES = ["Websites", "Apps & AI", "Design & Motion"] as const;

export type CaseStudy = {
  title: string;
  category: (typeof CATEGORIES)[number];
  tags: string[];
  image: string;
  alt: string;
  /** A full screen design: "site" is a tall web page, "app" is a whole dashboard */
  shot?: "site" | "app";
  /** A sample design, not client work: shown with a "Concept design" label */
  concept?: boolean;
  /** Service pages (slugs) that show it too */
  services?: string[];
  /** Written up further down /case-studies. Publish only what the client work really was. */
  story?: { id: string; headline: string; need: string; did: string; result: string; site: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Vista Social",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/vista-social.jpg",
    alt: "Vista Social",
    story: {
      id: "vista-social",
      headline: "Product videos that teach new features",
      need: "More than 30,000 brands and agencies use Vista Social to publish content, manage social inboxes and track performance. The team needed a way to teach users new features as they rolled out.",
      did: "We turned recorded demos into Office Hours episodes, using motion graphics and targeted zooms to make workflows such as Ask Vista’s AI agents, reporting and inbox tools easier to follow.",
      result: "Vista Social has a repeatable format for explaining new features as the platform grows. We are still working with them.",
      site: "https://vistasocial.com",
    },
  },
  {
    title: "ZenMarket",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/zenmarket.jpg",
    alt: "ZenMarket",
    story: {
      id: "zenmarket",
      headline: "Short videos that answer “which size should I choose?”",
      need: "ZenGroup runs ZenMarket, a service for shopping from Japan with 3 million registered users worldwide. Its shoppers needed to know which size to choose before ordering clothes from Japan.",
      did: "We turned clothing sizing guidance into short Stories and Reels in two social formats, breaking the information into steps shoppers could follow on a phone.",
      result: "The team liked how clearly the videos explained sizing, and now has a resource to share with shoppers before they buy. We are still working with them.",
      site: "https://zenmarket.jp/en/",
    },
  },
  {
    title: "TedOps AI",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/tedops.jpg",
    alt: "TedOps AI",
    story: {
      id: "tedops-ai",
      headline: "Promos, an explainer and how-to videos for software",
      need: "TedOps AI needed to explain its software to people at different stages, from first look to daily use.",
      did: "We created promos to introduce the product, an explainer to show how it works, and how-to videos for tasks such as creating a shift. For the tutorials we assembled separate screen recordings, synced each step to the voiceover and highlighted the controls to click.",
      result: "TedOps AI has a consistent format for marketing and onboarding, and we keep producing videos as new workflows come up.",
      site: "https://tedopsai.com",
    },
  },
  {
    title: "SpeedNetRDC",
    category: "Apps & AI",
    tags: ["Web app", "Digital marketing", "IT management"],
    image: "/work/speednetrdc.jpg",
    alt: "SpeedNetRDC",
    story: {
      id: "speednetrdc",
      headline: "An eSIM business growing on a small budget",
      need: "SpeedNetRDC sells eSIMs. They had a big goal and a small budget, and needed to get the business running and growing.",
      did: "We built their web app, added a payment gateway and connected their eSIM provider, so eSIMs, data and balance can be tracked in real time. We also handle their digital marketing and SEO.",
      result: "Sales grew from the first month. We are still working with them.",
      site: "https://speednetrdc.com",
    },
  },
  {
    title: "Clairfield",
    category: "Websites",
    tags: ["Website", "Consulting"],
    image: "/work/clairfield.webp",
    alt: "Clairfield consulting website design with a large photo banner and lime accents",
    shot: "site",
    concept: true,
    services: ["web-development"],
  },
  {
    title: "Soundrift",
    category: "Websites",
    tags: ["Online store", "Electronics"],
    image: "/work/soundrift.webp",
    alt: "Soundrift online store design for headphones and gadgets",
    shot: "site",
    concept: true,
    services: ["web-development", "online-stores"],
  },
  {
    title: "Form & Circuit",
    category: "Websites",
    tags: ["Online store", "Laptops"],
    image: "/work/form-and-circuit.webp",
    alt: "Form & Circuit laptop store design in dark green and cream",
    shot: "site",
    concept: true,
    services: ["web-development", "online-stores"],
  },
  {
    title: "Nexor",
    category: "Websites",
    tags: ["Online store", "Smartwatches"],
    image: "/work/nexor.webp",
    alt: "Nexor smartwatch store design in black, white and green",
    shot: "site",
    concept: true,
    services: ["web-development", "online-stores"],
  },
  {
    title: "DataRidge",
    category: "Apps & AI",
    tags: ["SaaS", "Analytics"],
    image: "/work/dataridge.webp",
    alt: "DataRidge analytics dashboard with revenue, sales and customer figures",
    shot: "app",
    concept: true,
    services: ["saas"],
  },
  {
    title: "Finora",
    category: "Apps & AI",
    tags: ["SaaS", "Finance"],
    image: "/work/finora.webp",
    alt: "Finora finance dashboard with balance, cards and transactions",
    shot: "app",
    concept: true,
    services: ["saas"],
  },
  {
    title: "TaskFlow",
    category: "Apps & AI",
    tags: ["SaaS", "CRM & tasks"],
    image: "/work/taskflow.webp",
    alt: "TaskFlow dashboard with leads, tasks and a video call",
    shot: "app",
    concept: true,
    services: ["saas"],
  },
  {
    title: "HomeSphere",
    category: "Apps & AI",
    tags: ["App", "Smart home"],
    image: "/work/homesphere.webp",
    alt: "HomeSphere smart home dashboard with room and device controls",
    shot: "app",
    concept: true,
    services: ["saas"],
  },
  {
    title: "PlayHub",
    category: "Apps & AI",
    tags: ["App", "Gaming"],
    image: "/work/playhub.webp",
    alt: "PlayHub gaming dashboard with a game library and play time",
    shot: "app",
    concept: true,
    services: ["saas"],
  },
  {
    title: "Online Stores",
    category: "Websites",
    tags: ["Websites", "Shopify"],
    image: "/home/assets/ecommerce-storefront-mockup.jpg",
    alt: "Online store design mockup",
  },
  {
    title: "AI Support Assistant",
    category: "Apps & AI",
    tags: ["AI tools", "Chatbot"],
    image: "/home/assets/opt-ai.jpg",
    alt: "AI support assistant screen",
  },
  {
    title: "Agency Client Portal",
    category: "Apps & AI",
    tags: ["Apps", "Portal"],
    image: "/home/assets/opt-portal.jpg",
    alt: "Client portal screen",
  },
  {
    title: "Explainer Videos",
    category: "Design & Motion",
    tags: ["Motion", "Video"],
    image: "/home/assets/opt-explainer.jpg",
    alt: "Explainer video artwork",
  },
  {
    title: "Brand Identity",
    category: "Design & Motion",
    tags: ["Design", "Branding"],
    image: "/home/assets/opt-brand.jpg",
    alt: "Brand and motion refresh artwork",
  },
  {
    title: "Software Product Site",
    category: "Websites",
    tags: ["Websites", "Landing page"],
    image: "/home/assets/opt-saas-site.jpg",
    alt: "Software product website design",
  },
];
