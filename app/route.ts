import { alternates } from "@/lib/markets";
import { home, htmlResponse } from "@/lib/site";

// The home page is served as is from public/home/
export const dynamic = "force-static";

export function GET() {
  return htmlResponse(home().replace(/(?=<meta name="theme-color")/, () => alternates("/")));
}
