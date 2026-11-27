"use client";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { sections } from "@/data/personal";
import { projects } from "@/data/projects";
export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const show = () => dialog.current?.showModal();
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", key);
    window.addEventListener("open-command", show);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("open-command", show);
    };
  }, []);
  const items = [
    ...sections.map(([id, title]) => ({
      title,
      href: `/#${id}`,
      type: "Section",
    })),
    ...projects.map((p) => ({
      title: p.title,
      href: `/projects/${p.slug}/`,
      type: "Case study",
    })),
  ].filter((x) => x.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <dialog
      ref={dialog}
      className="command-dialog"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="window-bar">
        <span>find_in_journal.exe</span>
        <button
          onClick={() => dialog.current?.close()}
          aria-label="Close search"
        >
          <X size={18} />
        </button>
      </div>
      <label className="search-field">
        <Search size={18} />
        <input
          aria-label="Search sections and projects"
          placeholder="Where would you like to go?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="command-results">
        {items.length ? (
          items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              onClick={() => dialog.current?.close()}
            >
              <span>{i.title}</span>
              <small>{i.type}</small>
            </a>
          ))
        ) : (
          <p>No matches. Try “projects” or “AI”.</p>
        )}
      </div>
      <p className="command-hint">
        Tab to navigate · Enter to open · Esc to close
      </p>
    </dialog>
  );
}
