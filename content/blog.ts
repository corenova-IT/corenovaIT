import { readFileSync } from "node:fs";
import path from "node:path";

// Articles shown on /blog, newest first. To publish one, add an entry here and put
// its text in content/posts/<slug>.md (lib/markdown.ts lists what the text can use).
// It then appears on /blog, at /blog/<slug> and in the sitemap.

export type Post = {
  slug: string; // used in the address, e.g. "stripe-fees-australia"
  title: string;
  seoTitle?: string; // shorter title for Google, when the main one is long
  date: string; // YYYY-MM-DD
  updated?: string; // set this when the facts are checked again
  category: string; // used by the filter buttons
  summary: string; // under the title, on the cards and in Google (about 155 characters)
  image: string;
  alt: string;
  credit?: { name: string; url: string }; // for stock photos
  file?: string; // text file inside content/, when it is not posts/<slug>.md
  au?: string; // on a UK article: the slug of the same article on corenovait.com.au
  ask: { title: string; text: string; interest: string }; // interest: a tick box on the enquiry form
};

const pic = (name: string) => `/home/assets/${name}.jpg`;

export const POSTS: Post[] = [
  {
    slug: "shopify-fees-australia",
    title: "Shopify fees in Australia: what it really costs",
    seoTitle: "Shopify Fees Australia 2027: Full Cost Guide",
    date: "2027-01-03",
    category: "Websites",
    summary: "Shopify costs $56 a month on Basic in Australia, plus 1.7% + 30c a sale. See every plan, fee and hidden cost, and when it's worth upgrading.",
    image: "/blog/shopify-fees.jpg",
    alt: "Shopify plans in Australia per month: Basic $56, Grow $149, Advanced $575",
    ask: { title: "Planning a Shopify store?", text: "Tell us what you sell and how many orders you expect. We'll tell you which plan fits, which apps you can skip and what the build would cost.", interest: "Web development" },
  },
  {
    slug: "seo-cost-australia",
    title: "How much does SEO cost in Australia?",
    seoTitle: "SEO Cost Australia 2027: Prices Per Month",
    date: "2027-01-02",
    category: "SEO & marketing",
    summary: "SEO costs most small Australian businesses $1,500 to $3,000 a month. See what each price buys, when it pays for itself and what to ask first.",
    image: "/blog/seo-cost.jpg",
    alt: "SEO prices per month in Australia: local from $499, small business $1,500 to $3,000, competitive $3,000 to $6,000",
    ask: { title: "Got an SEO quote?", text: "Send it to us with your website address. We'll tell you what it covers, what it leaves out and whether we would do it differently.", interest: "SEO & marketing" },
  },
  {
    slug: "google-ads-cost-australia",
    title: "How much do Google Ads cost in Australia?",
    seoTitle: "Google Ads Cost Australia 2027: Clicks, Fees, GST",
    date: "2027-01-01",
    category: "SEO & marketing",
    summary: "What Google Ads cost a small Australian business in 2027: click prices by industry, management fees, GST, and how to work out your own number.",
    image: "/blog/google-ads-cost.jpg",
    alt: "A $10 click becomes a $100 enquiry and then a $333 customer",
    ask: { title: "Will ads pay for you?", text: "Tell us what you sell, where, and what a customer is worth. We'll work through the numbers with you before you spend anything.", interest: "SEO & marketing" },
  },
  {
    slug: "seo-or-google-ads-small-business",
    title: "SEO or Google Ads: which should a small business pay for first?",
    seoTitle: "SEO or Google Ads for Small Business? Costs Compared",
    date: "2026-12-30",
    category: "SEO & marketing",
    summary: "SEO or Google Ads? Compare Australian costs, speed and risk, work out if ads can pay for you, and see how to use both without waste.",
    image: "/blog/seo-or-google-ads.jpg",
    alt: "SEO shown as a slowly rising line, and ads as a line that jumps up and drops when you stop paying",
    ask: { title: "Not sure where to spend?", text: "Tell us what you sell and what a customer is worth. We'll say which one we would start with, and why.", interest: "SEO & marketing" },
  },
  {
    slug: "web-developer-disappeared",
    title: "Your web developer has disappeared: how to get your website back",
    seoTitle: "Web Developer Disappeared? Get Your Website Back",
    date: "2026-12-29",
    category: "Websites",
    summary: "Web developer not answering? Secure your domain, hosting and files in the right order, with the Australian steps for .au names.",
    image: "/blog/developer-disappeared.jpg",
    alt: "Empty office chair in front of an orange tiled wall",
    credit: { name: "Florian Schmetz", url: "https://unsplash.com/photos/black-leather-rolling-chair-beside-orange-wall-2ARQfzpg--E" },
    ask: { title: "Stuck without a developer?", text: "Tell us what you can and can't log in to. We'll look at the site and say honestly whether to repair it or rebuild it.", interest: "Web development" },
  },
  {
    slug: "freelancer-agency-or-offshore-developer",
    title: "Freelancer, agency or offshore team: which should build your website?",
    seoTitle: "Freelancer vs Agency vs Offshore Web Developer",
    date: "2026-12-28",
    category: "Websites",
    summary: "Freelancer, local agency or offshore team? Compare rates, risks and best uses, and see how to hire an overseas web developer safely.",
    image: "/blog/freelancer-agency-offshore.jpg",
    alt: "Man on a video call with a colleague at his desk",
    credit: { name: "LinkedIn Sales Solutions", url: "https://unsplash.com/photos/man-in-blue-and-white-plaid-dress-shirt-using-macbook-pro-6ie6OjshvWg" },
    ask: { title: "Want to compare us?", text: "Send us the same brief you send the others. We'll tell you what is included, what isn't, and who would do the work.", interest: "Web development" },
  },
  {
    slug: "questions-before-hiring-web-developer",
    title: "What to ask before hiring a web developer: 15 questions",
    seoTitle: "15 Questions to Ask Before Hiring a Web Developer",
    date: "2026-12-27",
    category: "Websites",
    summary: "Fifteen questions to send every web developer before you sign, with good answers, warning signs and how to check what you are told.",
    image: "/blog/hiring-web-developer.jpg",
    alt: "Business owner taking notes while talking to a developer across a desk",
    credit: { name: "Amy Hirschi", url: "https://unsplash.com/photos/woman-in-teal-t-shirt-sitting-beside-woman-in-suit-jacket-JaoVGh5aJ3E" },
    ask: { title: "Put these questions to us", text: "Send us your list and what you need. We'll answer each one in writing, along with a price and a timeline.", interest: "Web development" },
  },
  {
    slug: "stripe-fees-australia",
    title: "Stripe fees in Australia: what you really pay",
    seoTitle: "Stripe Fees Australia 2026: Rates and Examples",
    date: "2026-12-25",
    category: "Payments",
    summary: "Stripe charges 1.65% + 30c on Australian cards. See every fee, what it costs on real sales, and how to pay less.",
    image: "/blog/stripe-fees.jpg",
    alt: "Stripe logo above the Visa, Mastercard, Apple Pay and Google Pay logos",
    ask: { title: "Need Stripe on your website?", text: "We connect payment systems to custom websites, stores and apps, and test the refunds and failures as well as the sales.", interest: "Custom-built websites" },
  },
  {
    slug: "payment-gateway-australia",
    title: "Payment gateways in Australia: how to choose",
    seoTitle: "Best Payment Gateway Australia: Fees Compared",
    date: "2026-12-25",
    category: "Payments",
    summary: "Stripe, Square, PayPal and Shopify Payments compared for Australian businesses, with real fees, examples and the questions to ask.",
    image: "/blog/payment-gateways.jpg",
    alt: "Stripe, Square, PayPal and Shopify logos",
    ask: { title: "Taking payments online?", text: "Tell us how you sell. We'll suggest a gateway that fits, connect it and test it from checkout to refund.", interest: "Web development" },
  },
  {
    slug: "square-fees-australia-vs-stripe",
    title: "Square fees in Australia, and how Square compares with Stripe",
    seoTitle: "Square Fees Australia vs Stripe: Which Costs Less?",
    date: "2026-12-25",
    category: "Payments",
    summary: "Square charges 1.6% in person and 2.2% online in Australia. See when it beats Stripe, when it doesn't, and what each is good at.",
    image: "/blog/square-stripe.jpg",
    alt: "Square and Stripe logos side by side",
    ask: { title: "Shop counter and website?", text: "We build Square websites and custom checkouts, and can help you keep stock and sales matched across both.", interest: "Web development" },
  },
  {
    slug: "website-cost-australia",
    title: "How much does a website cost in Australia?",
    seoTitle: "How Much Does a Website Cost in Australia? (2026)",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "Websites",
    summary: "Typical Australian website prices for small business sites, online stores and custom builds, what moves the price, and how to compare quotes.",
    image: pic("custom-web"),
    alt: "Custom-built website by CoreNovaIT",
    ask: { title: "Want a real number?", text: "Send us what you need and your budget range. We'll come back with a price and a timeline, and you own everything at the end.", interest: "Web development" },
  },
  {
    slug: "app-development-cost-australia",
    title: "How much does it cost to build an app in Australia?",
    seoTitle: "App Development Cost in Australia (2026 Guide)",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "Apps & software",
    summary: "What simple, mid-range and complex apps cost in Australia, what you are paying for, and five ways to bring the price down.",
    image: pic("mobile-apps"),
    alt: "Mobile app screens by CoreNovaIT",
    ask: { title: "Have an app in mind?", text: "Tell us the one job it has to do. We'll help you plan a first version for iPhone and Android and put a price on it.", interest: "Mobile apps" },
  },
  {
    slug: "shopify-vs-wix-australia",
    title: "Shopify or Wix: which is better for an Australian business?",
    seoTitle: "Shopify vs Wix Australia: Which Should You Choose?",
    date: "2026-12-25",
    category: "Websites",
    summary: "Shopify or Wix? Australian prices, card fees, strengths and limits compared, with a simple rule for choosing the right one.",
    image: "/blog/shopify-wix.jpg",
    alt: "Shopify and Wix logos side by side",
    ask: { title: "Not sure which to pick?", text: "We build on both. Tell us what you sell and we'll recommend the one that suits you, not the one that suits us.", interest: "Web development" },
  },
  {
    slug: "shopify-vs-woocommerce-australia",
    title: "Shopify or WooCommerce: what each one really costs you",
    seoTitle: "Shopify vs WooCommerce Australia: Costs Compared",
    date: "2026-12-25",
    category: "Websites",
    summary: "Shopify is easier to run and WooCommerce gives more control. Compare the costs, fees and upkeep before you choose your store platform.",
    image: "/blog/shopify-woocommerce.jpg",
    alt: "Shopify and WooCommerce logos side by side",
    ask: { title: "Starting or moving a store?", text: "We build Shopify and WooCommerce stores, and move products, customers and redirects between them.", interest: "Web development" },
  },
  {
    slug: "custom-crm-vs-off-the-shelf",
    title: "Custom CRM or ready-made: when is it worth building your own?",
    seoTitle: "Custom CRM vs Off-the-Shelf: When to Build",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "Apps & software",
    summary: "Most small businesses should buy a CRM first. Five signs you have outgrown it, how to do the numbers, and the cheaper middle option.",
    image: pic("crm"),
    alt: "CRM pipeline by CoreNovaIT",
    ask: { title: "Outgrown your CRM?", text: "Show us how you work today. We can set up, connect or build a CRM, and we'll say so if you don't need a new one.", interest: "CRMs" },
  },
  {
    slug: "web-app-vs-website",
    title: "Web app or website: what is the difference, and which do you need?",
    seoTitle: "Web App vs Website: Which Do You Need?",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "Apps & software",
    summary: "A website informs, a web app lets people do things. Four questions that tell you which one you need, and the best order to build in.",
    image: pic("web-apps"),
    alt: "Web app dashboard by CoreNovaIT",
    ask: { title: "Ready to plan it?", text: "Tell us the task you want to take off your team's hands. We'll suggest the simplest thing that does it.", interest: "Web apps" },
  },
  {
    slug: "ai-receptionist-small-business",
    title: "AI receptionists for small business: what they do, and when they pay off",
    seoTitle: "AI Receptionist for Small Business: Worth It?",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "AI",
    summary: "What an AI receptionist costs in Australia, what it can and can't do, how to work out if it pays for itself, and how to start safely.",
    image: "/blog/ai-receptionist.jpg",
    alt: "Business owner taking a phone call while working at a laptop",
    credit: { name: "Vitaly Gariev", url: "https://unsplash.com/photos/fashion-designer-on-the-phone-working-on-a-laptop-kk4J92iaSBk" },
    ask: { title: "Missing calls?", text: "We set up AI voice agents and chat assistants with your answers, your calendar and a clear way through to a person.", interest: "AI services" },
  },
  {
    slug: "essential-eight-replacement-small-business",
    title: "The Essential Eight is being replaced: what small businesses should do",
    seoTitle: "Essential Eight Replacement: Small Business Guide",
    date: "2026-12-25",
    category: "IT & security",
    summary: "ASD Essentials is taking over from the Essential Eight. What is changing, whether it applies to you, and the four steps to take first.",
    image: "/blog/it-security.jpg",
    alt: "Combination padlock on a computer keyboard",
    credit: { name: "Sasun Bughdaryan", url: "https://unsplash.com/photos/a-padlock-rests-on-a-computer-keyboard-QP7RBa5r8HM" },
    ask: { title: "Worried about your website?", text: "We can review and rebuild ageing websites and web apps, and agree the support you need after launch.", interest: "Web development" },
  },
  {
    slug: "seo-for-small-business-australia",
    title: "SEO for small business: a plain guide and a 90-day plan",
    seoTitle: "SEO for Small Business Australia: 90-Day Plan",
    date: "2026-12-25",
    updated: "2026-12-27",
    category: "SEO & marketing",
    summary: "The four jobs that make up SEO, how long it takes, what to stop doing, and a 90-day plan an Australian small business can follow.",
    image: "/blog/small-business.jpg",
    alt: "Customer being served at the counter of a small shop",
    credit: { name: "Christiann Koepke", url: "https://unsplash.com/photos/woman-paying-at-shop-counter-dQyS2pMYtok" },
    ask: { title: "Want help with it?", text: "We handle SEO, local SEO, ads and tracking, so you can see which visits turn into enquiries.", interest: "SEO & marketing" },
  },
];

export const bodyOf = (p: Post) => readFileSync(path.join(process.cwd(), "content", p.file ?? `posts/${p.slug}.md`), "utf8");

export const niceDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
