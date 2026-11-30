export const EPOCHBYTE_CHANNEL_ID = "UCYLdAOSTXvjj22zrpT6sWxA";
export const EPOCHBYTE_CHANNEL_URL = "https://www.youtube.com/@EpochByte-c8l";
export const EPOCHBYTE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${EPOCHBYTE_CHANNEL_ID}`;
export const EPOCHBYTE_REVALIDATE_SECONDS = 3600;
export const MAX_EPOCHBYTE_VIDEOS = 3;
const MAX_FALLBACK_RETENTION_MS = 24 * 60 * 60 * 1000;

export type EpochByteVideo = {
  youtubeId: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  watchUrl: string;
};

export type EpochByteFeedResult = {
  videos: EpochByteVideo[];
  source: "rss" | "cache" | "fallback";
  fetchedAt: string;
};

/**
 * Previously verified public videos from EpochByte (@EpochByte-c8l) retained
 * as a last-resort fallback if YouTube RSS is unreachable before any live fetch succeeds.
 * Re-validated via oEmbed before being served so privated/deleted items are excluded.
 */
export const VERIFIED_FALLBACK_VIDEOS: EpochByteVideo[] = [
  {
    youtubeId: "atWippxp5XE",
    title: "Webb Unveils Hidden Dust in Cassiopeia A Supernova!",
    publishedAt: "2026-11-29T19:01:49+00:00",
    thumbnail: "https://i2.ytimg.com/vi/atWippxp5XE/hqdefault.jpg",
    watchUrl: "https://www.youtube.com/shorts/atWippxp5XE",
  },
  {
    youtubeId: "1iJGe6BXj7k",
    title: "Voyager 1 Crosses the One-Light-Day Milestone!",
    publishedAt: "2026-11-28T08:18:11+00:00",
    thumbnail: "https://i2.ytimg.com/vi/1iJGe6BXj7k/hqdefault.jpg",
    watchUrl: "https://www.youtube.com/shorts/1iJGe6BXj7k",
  },
  {
    youtubeId: "f6Ww_i5OU10",
    title: "Why the Moon Changes Shape 🌙",
    publishedAt: "2026-11-27T06:20:29+00:00",
    thumbnail: "https://i3.ytimg.com/vi/f6Ww_i5OU10/hqdefault.jpg",
    watchUrl: "https://www.youtube.com/shorts/f6Ww_i5OU10",
  },
];

type RetainedCache = {
  videos: EpochByteVideo[];
  fetchedAt: string;
  cachedAtMs: number;
};

// Best-effort per-instance retention for transient RSS outages; cross-instance
// hourly caching is handled by Next.js Data Cache and Vercel ISR (revalidate = 3600).
let lastVerifiedCache: RetainedCache | null = null;

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const UNAVAILABLE_TITLE_RE =
  /^\s*(\[(private|deleted)\s+video\]|(private|deleted)\s+video)\s*$/i;

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .trim();
}

function extractTag(block: string, tagName: string): string | null {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(
    new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)</${escaped}>`, "i"),
  );
  return match ? decodeXmlEntities(match[1]) : null;
}

function extractAttr(
  block: string,
  tagName: string,
  attrName: string,
  requiredAttr?: [string, string],
): string | null {
  const escapedTag = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tagMatches = block.matchAll(
    new RegExp(`<${escapedTag}\\s+([^>]*?)/?>`, "gi"),
  );
  for (const match of tagMatches) {
    const attrs = match[1];
    if (requiredAttr) {
      const [reqKey, reqVal] = requiredAttr;
      const reqMatch = attrs.match(
        new RegExp(`${reqKey}=["']([^"']+)["']`, "i"),
      );
      if (!reqMatch || reqMatch[1].toLowerCase() !== reqVal.toLowerCase()) {
        continue;
      }
    }
    const attrMatch = attrs.match(
      new RegExp(`${attrName}=["']([^"']+)["']`, "i"),
    );
    if (attrMatch) return decodeXmlEntities(attrMatch[1]);
  }
  return null;
}

export function isPublicVideoTitle(title: string | null | undefined): boolean {
  if (!title) return false;
  const normalized = title.trim();
  if (!normalized) return false;
  return !UNAVAILABLE_TITLE_RE.test(normalized);
}

/**
 * Parse a YouTube channel Atom RSS feed into normalized public video entries,
 * sorted newest first. Private, deleted, or malformed entries are discarded.
 */
export function parseYouTubeRssXml(xml: string): EpochByteVideo[] {
  const entries = xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi);
  const parsed: EpochByteVideo[] = [];
  const seenIds = new Set<string>();

  for (const match of entries) {
    const entry = match[1];
    const youtubeId = extractTag(entry, "yt:videoId");
    if (!youtubeId || !VIDEO_ID_RE.test(youtubeId) || seenIds.has(youtubeId)) {
      continue;
    }

    const title = extractTag(entry, "title") || extractTag(entry, "media:title");
    if (!isPublicVideoTitle(title) || !title) {
      continue;
    }

    const publishedAt = extractTag(entry, "published");
    if (!publishedAt || Number.isNaN(Date.parse(publishedAt))) {
      continue;
    }

    const thumbnail =
      extractAttr(entry, "media:thumbnail", "url") ||
      `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

    const watchUrl =
      extractAttr(entry, "link", "href", ["rel", "alternate"]) ||
      `https://www.youtube.com/watch?v=${youtubeId}`;

    seenIds.add(youtubeId);
    parsed.push({
      youtubeId,
      title,
      publishedAt,
      thumbnail,
      watchUrl,
    });
  }

  return parsed.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

export async function isVideoAvailablePublicly(
  videoId: string,
): Promise<boolean> {
  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
  try {
    const res = await fetch(oembedUrl, {
      next: {
        revalidate: EPOCHBYTE_REVALIDATE_SECONDS,
        tags: ["epochbyte-videos"],
      },
      headers: {
        "User-Agent": "sameer-portfolio-feed/1.0 (+https://syedsameerakmal.vercel.app)",
      },
      signal: AbortSignal.timeout(3500),
    });
    if (res.status === 401 || res.status === 403 || res.status === 404) {
      return false;
    }
    return true;
  } catch {
    // Keep candidate if oEmbed transiently times out or cannot be reached.
    return true;
  }
}

export async function filterAvailableVideos(
  candidates: EpochByteVideo[],
): Promise<EpochByteVideo[]> {
  const topCandidates = candidates.slice(0, MAX_EPOCHBYTE_VIDEOS + 3);
  const checks = await Promise.all(
    topCandidates.map(async (video) => ({
      video,
      available: await isVideoAvailablePublicly(video.youtubeId),
    })),
  );
  return checks
    .filter((item) => item.available)
    .map((item) => item.video)
    .slice(0, MAX_EPOCHBYTE_VIDEOS);
}

export async function getEpochByteVideos(): Promise<EpochByteFeedResult> {
  const now = Date.now();

  try {
    const response = await fetch(EPOCHBYTE_RSS_URL, {
      next: {
        revalidate: EPOCHBYTE_REVALIDATE_SECONDS,
        tags: ["epochbyte-videos"],
      },
      headers: {
        Accept: "application/atom+xml, application/xml, text/xml",
        "User-Agent": "sameer-portfolio-feed/1.0 (+https://syedsameerakmal.vercel.app)",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`YouTube RSS returned HTTP ${response.status}`);
    }

    const xml = await response.text();
    const isValidAtomFeed = /<feed\b/i.test(xml);
    if (!isValidAtomFeed) {
      throw new Error("YouTube RSS response did not contain a valid Atom feed");
    }

    const parsed = parseYouTubeRssXml(xml);
    const verified = await filterAvailableVideos(parsed);
    const fetchedAt = new Date().toISOString();

    // If the live feed succeeded with 0 public videos, do not retain stale
    // fallback entries that may have become private or deleted.
    if (verified.length === 0) {
      lastVerifiedCache = null;
      return {
        videos: [],
        source: "rss",
        fetchedAt,
      };
    }

    lastVerifiedCache = {
      videos: verified,
      fetchedAt,
      cachedAtMs: now,
    };

    return {
      videos: verified,
      source: "rss",
      fetchedAt,
    };
  } catch {
    // Feed unavailable: check bounded retained cache first, then verified fallback,
    // re-verifying availability so privated/deleted videos are stripped immediately.
  }

  if (
    lastVerifiedCache &&
    now - lastVerifiedCache.cachedAtMs < MAX_FALLBACK_RETENTION_MS
  ) {
    const stillAvailable = await filterAvailableVideos(lastVerifiedCache.videos);
    if (stillAvailable.length > 0) {
      lastVerifiedCache = {
        ...lastVerifiedCache,
        videos: stillAvailable,
      };
      return {
        videos: stillAvailable,
        source: "cache",
        fetchedAt: lastVerifiedCache.fetchedAt,
      };
    }
    lastVerifiedCache = null;
  }

  const verifiedFallback = await filterAvailableVideos(VERIFIED_FALLBACK_VIDEOS);
  return {
    videos: verifiedFallback,
    source: "fallback",
    fetchedAt:
      verifiedFallback[0]?.publishedAt ?? new Date(now).toISOString(),
  };
}

export function formatVideoPublishedDate(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(timestamp));
}
