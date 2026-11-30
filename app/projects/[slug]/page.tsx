import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ExternalLink, Play, Youtube } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectVisual from "@/components/ProjectVisual";
import RetroWindow from "@/components/RetroWindow";
import AutoTubeArchitecture from "@/components/AutoTubeArchitecture";
import VideoDemonstrations from "@/components/VideoDemonstrations";
import { getEpochByteVideos } from "@/lib/youtube";

export const revalidate = 3600;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return {
    title: p?.title ?? "Project",
    description: p?.description,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: { title: p?.title, description: p?.description },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const epochByteFeed = project.channel ? await getEpochByteVideos() : null;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className="journal case-study">
      <div className="case-breadcrumb">
        <Link href="/#projects">The technology desk</Link>
        <span>/</span>
        <span>{project.title}</span>
      </div>
      <header className="case-heading">
        <span className="eyebrow">
          {project.category} · {project.year} · PROJECT NOTES
        </span>
        <h1>{project.title}</h1>
        <p className="serif-deck">{project.description}</p>
        <div className="tags">
          {project.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="case-links">
          {project.repositoryUrl && (
            <a
              className="button primary"
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub Repository
            </a>
          )}
          {project.channel && (
            <a
              className="button channel-button"
              href={project.channel.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube size={16} aria-hidden="true" /> YouTube Channel ·{" "}
              {project.channel.name}
            </a>
          )}
          {project.demoUrl && (
            <a
              className="button"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} />
              {project.id === "autotube"
                ? "Product information"
                : "Visit website"}
            </a>
          )}
          {project.videoUrl && (
            <a
              className="button"
              href={project.videoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Play size={16} /> Watch walkthrough
            </a>
          )}
        </div>
      </header>
      <RetroWindow title={`${project.slug}.exe — project overview`}>
        <ProjectVisual project={project} large />
      </RetroWindow>
      <div className="case-body">
        <article>
          <section>
            <span className="eyebrow">THE STARTING POINT</span>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <span className="eyebrow">FROM IDEA TO IMPLEMENTATION</span>
            <h2>The approach</h2>
            <p>{project.description}</p>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section>
            <span className="eyebrow">HOW IT FITS TOGETHER</span>
            <h2>System architecture</h2>
            <p className="fine-print">
              A simplified reading of the documented workflow.
            </p>
            {project.workflow ? (
              <AutoTubeArchitecture stages={project.workflow} />
            ) : (
              <ol className="architecture-flow">
                {project.architecture.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ol>
            )}
          </section>
          {project.channel && epochByteFeed && (
            <VideoDemonstrations
              channel={project.channel}
              initialVideos={epochByteFeed.videos}
              fetchedAt={epochByteFeed.fetchedAt}
              source={epochByteFeed.source}
            />
          )}
          <section>
            <span className="eyebrow">THE ENGINEERING NOTES</span>
            <h2>Challenges & boundaries</h2>
            <p>{project.challenges}</p>
            <h3>A decision that matters</h3>
            <p>{project.decision}</p>
          </section>
          <section>
            <span className="eyebrow">WHAT TO TAKE FORWARD</span>
            <h2>Engineering takeaway</h2>
            <p>{project.lesson}</p>
          </section>
        </article>
        <aside className="case-sidebar">
          <h3>In this file</h3>
          <p>
            {project.category}
            <br />
            Edition {project.year}
          </p>
          <h4>Source & confidence</h4>
          <p>{project.verificationStatus}.</p>
          <p>
            These notes summarize supplied requirements and public
            documentation. They do not claim independent performance testing of
            this project.
          </p>
          <h4>Stack</h4>
          <ul>
            {project.technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="case-next">
        <Link href="/#projects">Return to projects</Link>
        <Link href={`/projects/${next.slug}/`}>Next story: {next.title}</Link>
      </div>
      <footer className="footer">
        <Link href="/" className="footer-wordmark">
          sameer.exe
        </Link>
        <span>THE DEVELOPER’S JOURNAL · 2026</span>
      </footer>
    </main>
  );
}
