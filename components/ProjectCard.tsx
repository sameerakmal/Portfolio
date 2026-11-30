import Link from "next/link";
import { Github, ExternalLink, Youtube } from "lucide-react";
import type { Project } from "@/data/projects";
import type { EpochByteFeedResult } from "@/lib/youtube";
import RetroWindow from "./RetroWindow";
import ProjectVisual from "./ProjectVisual";
import VideoDemonstrations from "./VideoDemonstrations";

export default function ProjectCard({
  project,
  lead = false,
  videoFeed,
}: {
  project: Project;
  lead?: boolean;
  videoFeed?: EpochByteFeedResult;
}) {
  return (
    <article className={`project-card ${lead ? "lead-project" : ""}`}>
      <RetroWindow title={`${project.slug}.exe`}>
        <div>
          <ProjectVisual project={project} />
        </div>
        <div className="project-card-content">
          <div className="project-meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3>
            <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
          </h3>
          <p>{project.description}</p>
          <div className="tags">
            {project.technologies.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.channel ? (
            <div className="project-actions autotube-actions">
              <Link
                className="button button-small"
                href={`/projects/${project.slug}/`}
              >
                View Project
              </Link>
              {project.repositoryUrl && (
                <a
                  className="button button-small"
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} aria-hidden="true" /> GitHub Repository
                </a>
              )}
              <a
                className="button button-small"
                href={project.channel.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={16} aria-hidden="true" /> YouTube Channel
                <span className="sr-only">: {project.channel.name}</span>
              </a>
            </div>
          ) : (
            <div className="project-actions">
              <Link
                className="button button-small"
                href={`/projects/${project.slug}/`}
              >
                Read case study
              </Link>
              <div>
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} source code`}
                  >
                    <Github size={18} />
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live website`}
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
        {project.channel && videoFeed && (
          <VideoDemonstrations
            channel={project.channel}
            initialVideos={videoFeed.videos}
            fetchedAt={videoFeed.fetchedAt}
            source={videoFeed.source}
            variant="compact"
          />
        )}
      </RetroWindow>
    </article>
  );
}
