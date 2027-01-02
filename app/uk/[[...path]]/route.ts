import { UK_PATHS, ukResponse } from "@/lib/uk";

// Every page of corenovait.com. Visitors never see "/uk": next.config.mjs adds it.
export const dynamic = "force-static";

export function generateStaticParams() {
  return UK_PATHS.map((p) => ({ path: p.split("/").filter(Boolean) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  return ukResponse(`/${((await params).path ?? []).join("/")}`);
}
