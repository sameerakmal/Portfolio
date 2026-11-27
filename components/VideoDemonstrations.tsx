"use client";
import Image from "next/image";
import { useState } from "react";
import { Play, Youtube } from "lucide-react";
import type { Project } from "@/data/projects";
import RetroWindow from "./RetroWindow";

export default function VideoDemonstrations({
  channel,
  videos,
}: {
  channel: NonNullable<Project["channel"]>;
  videos: NonNullable<Project["demonstrations"]>;
}) {
  const [loaded, setLoaded] = useState<string[]>([]);
  return (
    <section
      className="autotube-action"
      aria-labelledby="autotube-action-heading"
    >
      <span className="eyebrow">FROM EVIDENCE TO SCREEN</span>
      <h2 id="autotube-action-heading">AutoTube in Action</h2>
      <p>
        EpochByte is the practical showcase for AutoTube’s output. The workflow
        selects a researched topic, critiques a cited script, plans visuals,
        synthesizes narration and captions, and renders a Short for review and
        authorized publication.
      </p>
      <p>
        This public Short is recorded in the repository’s release log and
        verified on {channel.name}. It demonstrates a reviewed release; daily
        unattended channel operation is not claimed.
      </p>
      <div className="video-demonstrations">
        {videos.map((video) => (
          <RetroWindow
            key={video.youtubeId}
            title={`${channel.name} / verified Short`}
          >
            <div className="retro-video">
              {loaded.includes(video.youtubeId) ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={`${channel.name}: ${video.title}`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  className="video-poster"
                  onClick={() =>
                    setLoaded((current) => [...current, video.youtubeId])
                  }
                  aria-label={`Load video preview: ${video.title}`}
                >
                  <Image
                    src={video.thumbnail}
                    alt={`YouTube thumbnail for ${video.title}`}
                    width={480}
                    height={360}
                    sizes="(max-width: 600px) 100vw, 400px"
                  />
                  <span>
                    <Play size={24} aria-hidden="true" /> Load video preview
                  </span>
                </button>
              )}
            </div>
            <div className="video-description">
              <h3>{video.title}</h3>
              <a
                href={`https://www.youtube.com/shorts/${video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch Short on YouTube
              </a>
              <a
                href={video.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Repository release record
              </a>
            </div>
          </RetroWindow>
        ))}
      </div>
      <a
        className="button channel-button"
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Youtube size={18} aria-hidden="true" /> Visit YouTube Channel
      </a>
      <p className="fine-print">
        Previews connect to YouTube only when loaded. Playback starts with the
        player controls; no autoplay.
      </p>
    </section>
  );
}
