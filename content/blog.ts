// Articles shown on /blog. To publish one, add an entry to the top of this list:
// it appears on /blog and gets its own page at /blog/<slug>.

export type Post = {
  slug: string; // used in the address, e.g. "choosing-a-website-platform"
  title: string;
  date: string; // YYYY-MM-DD
  category: string; // used by the filter buttons, e.g. "Technology"
  summary: string;
  body: string[]; // one string per paragraph
  image?: string; // e.g. "/blog/my-picture.jpg", placed in public/blog/
};

export const POSTS: Post[] = [];
