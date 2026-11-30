import {
  EPOCHBYTE_REVALIDATE_SECONDS,
  getEpochByteVideos,
} from "@/lib/youtube";

export const revalidate = 3600;

export async function GET() {
  const feed = await getEpochByteVideos();
  const cacheControl =
    feed.source === "rss"
      ? `public, s-maxage=${EPOCHBYTE_REVALIDATE_SECONDS}, stale-while-revalidate=${EPOCHBYTE_REVALIDATE_SECONDS}`
      : "public, s-maxage=60, stale-while-revalidate=300";

  return Response.json(feed, {
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
