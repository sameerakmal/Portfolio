"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  LayoutGrid,
  List,
  Folder,
  FileCode2,
  ChevronDown,
} from "lucide-react";
import { archiveProjects, projects } from "@/data/projects";
import RetroWindow from "./RetroWindow";
export default function ProjectArchive() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [year, setYear] = useState("All years");
  const [grid, setGrid] = useState(false);
  const categories = [
    "All categories",
    ...new Set(archiveProjects.map((p) => p.category)),
  ];
  const results = useMemo(
    () =>
      archiveProjects.filter(
        (p) =>
          `${p.title} ${p.description} ${p.technologies.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (category === "All categories" || p.category === category) &&
          (year === "All years" || String(p.year) === year),
      ),
    [query, category, year],
  );
  return (
    <RetroWindow title="Macintosh HD / sameer / archives">
      <div className="archive-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search archive"
            placeholder="Search projects, tools, ideas…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="select-wrap">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="select-wrap">
          <select
            aria-label="Filter by year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            {[
              "All years",
              ...new Set(archiveProjects.map((p) => String(p.year))),
            ].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <div className="view-buttons">
          <button
            aria-label="List view"
            aria-pressed={!grid}
            onClick={() => setGrid(false)}
          >
            <List size={19} />
          </button>
          <button
            aria-label="Grid view"
            aria-pressed={grid}
            onClick={() => setGrid(true)}
          >
            <LayoutGrid size={19} />
          </button>
        </div>
      </div>
      <div className={`archive-files ${grid ? "grid" : ""}`}>
        {results.length ? (
          results.map((p) => (
            <details className="archive-file" key={p.id}>
              <summary>
                <FileCode2 size={22} />
                <span className="file-name">
                  {p.title}
                  <small>{p.category}</small>
                </span>
                <span className="file-year">{p.year}</span>
                <ChevronDown size={16} />
              </summary>
              <div className="file-detail">
                <p>{p.description}</p>
                <div className="tags">
                  {p.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p className="verification-note">{p.verificationStatus}</p>
                <div className="archive-links">
                  {projects.some((x) => x.id === p.id) && (
                    <Link href={`/projects/${p.slug}/`}>Read case study</Link>
                  )}
                  {p.repositoryUrl && (
                    <a href={p.repositoryUrl} target="_blank" rel="noreferrer">
                      Repository
                    </a>
                  )}
                  {p.channel && (
                    <a
                      href={p.channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      YouTube · {p.channel.name}
                    </a>
                  )}
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noreferrer">
                      Visit site
                    </a>
                  )}
                </div>
              </div>
            </details>
          ))
        ) : (
          <div className="archive-empty">
            <Folder size={40} />
            <h3>This folder is empty.</h3>
            <p>No projects match your search.</p>
            <button
              className="button"
              onClick={() => {
                setQuery("");
                setYear("All years");
                setCategory("All categories");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
      <div className="archive-status" aria-live="polite">
        <span>{results.length} items · public work only</span>
        <span>Curated, not exhaustive</span>
      </div>
    </RetroWindow>
  );
}
