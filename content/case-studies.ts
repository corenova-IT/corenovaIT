// The work shown on /case-studies. To add a project, put its picture in
// public/work/ (or reuse one below) and add an entry to the top of this list.

export const CATEGORIES = ["Websites", "Apps & AI", "Design & Motion"] as const;

export type CaseStudy = {
  title: string;
  category: (typeof CATEGORIES)[number];
  tags: string[];
  image: string;
  alt: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Vista Social",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/vista-social.jpg",
    alt: "Vista Social",
  },
  {
    title: "ZenMarket",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/zenmarket.jpg",
    alt: "ZenMarket",
  },
  {
    title: "TedOps AI",
    category: "Design & Motion",
    tags: ["Motion graphics"],
    image: "/work/tedops.jpg",
    alt: "TedOps AI",
  },
  {
    title: "SpeedNetRDC",
    category: "Apps & AI",
    tags: ["Web app", "Digital marketing", "IT management"],
    image: "/work/speednetrdc.jpg",
    alt: "SpeedNetRDC",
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
