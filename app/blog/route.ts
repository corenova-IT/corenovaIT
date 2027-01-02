import { POSTS } from "@/content/blog";
import { blogPage } from "@/lib/pages/blog";

export const dynamic = "force-static";

export const GET = () => blogPage(POSTS);
