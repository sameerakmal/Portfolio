"use client";

import { useEffect, useState } from "react";
import { Calendar, ExternalLink, Play, Youtube } from "lucide-react";
import type { Project } from "@/data/projects";
import {
  EPOCHBYTE_REVALIDATE_SECONDS,
  formatVideoPublishedDate,
  type EpochByteFeedResult,
  type EpochByteVideo,
} from "@/lib/youtube";
import RetroWindow from "./RetroWindow";

const FALLBACK_POSTER_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360"><rect width="480" height="360" fill="#18181b"/><rect x="24" y="24" width="432" height="312" fill="none" stroke="#f4f4f5" stroke-width="3"/><text x="240" y="172" fill="#f4f4f5" font-family="monospace" font-size="22" font-weight="700" text-anchor="middle">EPOCHBYTE</text><text x="240" y="204" fill="#a1a1aa" font-family="monospace" font-size="13" text-anchor="middle">AUTOTUBE VIDEO PREVIEW</text></svg>',
  );

function VideoCardBody({
  video,
  channelName,
  isLoaded,
  onLoadEmbed,
  headingTag,
}: {
  video: EpochByteVideo;
  channelName: string;
  isLoaded: boolean;
  onLoadEmbed: (youtubeId: string) => void;
  headingTag: "h3" | "p";
}) {
  const [failedThumb, setFailedThumb] = useState(false);
  const formattedDate = formatVideoPublishedDate(video.publishedAt);
  const posterSrc = failedThumb
    ? video.youtubeId === "f6Ww_i5OU10"
      ? "/projects/epochbyte-moon.jpg"
      : FALLBACK_POSTER_SVG
    : video.thumbnail;

  return (
    <>
      <div className="retro-video">
        {isLoaded ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={`${channelName}: ${video.title}`}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-poster"
            onClick={() => onLoadEmbed(video.youtubeId)}
            aria-label={`Load video preview: ${video.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={posterSrc}
              alt={`Thumbnail for ${video.title}`}
              width={480}
              height={360}
              loading="lazy"
              onError={() => setFailedThumb(true)}
            />
            <span>
              <Play size={18} aria-hidden="true" /> Load video preview
            </span>
          </button>
        )}
      </div>
      <div className="video-description">
        {formattedDate && (
          <time className="video-date" dateTime={video.publishedAt}>
            <Calendar size={13} aria-hidden="true" /> {formattedDate}
          </time>
        )}
        {headingTag === "h3" ? (
          <h3>{video.title}</h3>
        ) : (
          <p className="video-card-title">{video.title}</p>
        )}
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="video-watch-link"
        >
          Watch on YouTube <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}

export default function VideoDemonstrations({
  channel,
  initialVideos,
  fetchedAt,
  source = "rss",
  variant = "full",
}: {
  channel: NonNullable<Project["channel"]>;
  initialVideos: EpochByteVideo[];
  fetchedAt?: string;
  source?: EpochByteFeedResult["source"];
  variant?: "full" | "compact";
}) {
  const [refreshedVideos, setRefreshedVideos] = useState<EpochByteVideo[] | null>(
    null,
  );
  const [loaded, setLoaded] = useState<string[]>([]);
  const videos = refreshedVideos ?? initialVideos;

  useEffect(() => {
    const parsedTime = fetchedAt ? Date.parse(fetchedAt) : Number.NaN;
    const isStale =
      source !== "rss" ||
      Number.isNaN(parsedTime) ||
      Date.now() - parsedTime >= EPOCHBYTE_REVALIDATE_SECONDS * 1000;

    if (!isStale) return;

    const controller = new AbortController();
    fetch("/api/epochbyte-videos/", { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<EpochByteFeedResult>) : null))
      .then((data) => {
        if (data && Array.isArray(data.videos)) {
          if (data.videos.length > 0 || data.source === "rss") {
            setRefreshedVideos(data.videos);
          }
        }
      })
      .catch(() => {
        // Retain initial verified videos when the live feed is unreachable.
      });

    return () => controller.abort();
  }, [fetchedAt, source]);

  const handleLoadEmbed = (youtubeId: string) => {
    setLoaded((current) =>
      current.includes(youtubeId) ? current : [...current, youtubeId],
    );
  };

  if (variant === "compact") {
    return (
      <div
        className="lead-project-videos"
        aria-label="Latest EpochByte YouTube uploads"
      >
        <div className="lead-videos-header">
          <div>
            <span className="eyebrow">EPOCHBYTE · LATEST UPLOADS</span>
            <p className="lead-videos-subtitle">
              Automatically synced from the {channel.name} YouTube channel.
            </p>
          </div>
          <a
            className="button button-small channel-button"
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Youtube size={16} aria-hidden="true" /> View All Videos
          </a>
        </div>
        {videos.length > 0 ? (
          <div className="lead-videos-grid">
            {videos.map((video) => (
              <article className="lead-video-card" key={video.youtubeId}>
                <VideoCardBody
                  video={video}
                  channelName={channel.name}
                  isLoaded={loaded.includes(video.youtubeId)}
                  onLoadEmbed={handleLoadEmbed}
                  headingTag="p"
                />
              </article>
            ))}
          </div>
        ) : (
          <p className="lead-videos-subtitle">
            No public uploads are currently available. Visit the channel to check for updates.
          </p>
        )}
      </div>
    );
  }

  return (
    <section
      className="autotube-action"
      aria-labelledby="autotube-action-heading"
    >
      <span className="eyebrow">FROM EVIDENCE TO SCREEN</span>
      <h2 id="autotube-action-heading">AutoTube in Action</h2>
      <p>
        {channel.name} is the practical showcase for AutoTube’s output. Each
        upload runs through topic research, evidence checks, critic-reviewed
        scripting, visual planning, local narration, and human-approved release.
      </p>
      <p>
        The latest public uploads are fetched automatically from the channel’s
        RSS feed, ordered newest first, with unavailable or private entries
        filtered out.
      </p>
      {videos.length > 0 ? (
        <div className="video-demonstrations">
          {videos.map((video, index) => (
            <RetroWindow
              key={video.youtubeId}
              title={`${channel.name} / #0${index + 1}`}
            >
              <VideoCardBody
                video={video}
                channelName={channel.name}
                isLoaded={loaded.includes(video.youtubeId)}
                onLoadEmbed={handleLoadEmbed}
                headingTag="h3"
              />
            </RetroWindow>
          ))}
        </div>
      ) : (
        <p className="fine-print">
          No public videos are currently available in the feed. Visit the channel
          directly to browse uploads.
        </p>
      )}
      <a
        className="button channel-button"
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Youtube size={18} aria-hidden="true" /> View All Videos
      </a>
      <p className="fine-print">
        Previews connect to YouTube only when loaded. Playback starts with the
        player controls; no autoplay.
      </p>
    </section>
  );
}
