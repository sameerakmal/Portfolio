import Image from "next/image";
import type { Project } from "@/data/projects";
import { Bot, FileText, Film, AudioLines, ScanLine } from "lucide-react";
export default function ProjectVisual({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  if (project.screenshot)
    return (
      <div className={`project-screenshot ${large ? "large" : ""}`}>
        <Image
          src={project.screenshot}
          alt={`${project.title} actual public application screenshot`}
          width={1280}
          height={800}
          sizes={
            large
              ? "(max-width: 768px) 100vw, 1100px"
              : "(max-width: 768px) 100vw, 550px"
          }
        />
        <span className="image-caption">PUBLIC APP CAPTURE</span>
      </div>
    );
  const Icon =
    project.id === "classroom"
      ? ScanLine
      : project.id === "roxstar-ai"
        ? AudioLines
        : Bot;
  return (
    <div
      className={`project-schematic ${large ? "large" : ""} ${project.id === "autotube" ? "autotube-schematic" : ""}`}
    >
      <div className="schematic-canvas">
        <div className="schematic-node">
          <FileText size={24} />
          <span>
            {project.id === "classroom"
              ? "board.jpg"
              : project.id === "autotube"
                ? "NASA feeds"
                : "input.md"}
          </span>
        </div>
        <span className="connection-line" />
        <div className="schematic-core">
          <Icon size={44} />
        </div>
        <span className="connection-line" />
        <div className="schematic-node">
          <Film size={24} />
          <span>
            {project.id === "classroom"
              ? "study notes"
              : project.id === "autotube"
                ? "reviewed Short"
                : "output"}
          </span>
        </div>
      </div>
      <span className="image-caption">
        {project.id === "autotube"
          ? "LANGGRAPH · RESEARCH / CRITIC / PRODUCTION / REVIEW"
          : "WORKFLOW ILLUSTRATION · NOT AN APP SCREENSHOT"}
      </span>
    </div>
  );
}
