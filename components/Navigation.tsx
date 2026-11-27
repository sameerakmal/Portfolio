"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Command, Menu, X, Monitor } from "lucide-react";
import { sections } from "@/data/personal";
import ThemeToggle from "./ThemeToggle";
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    let queued = false;
    const update = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - innerHeight;
        setProgress(height > 0 ? scrollY / height : 0);
        queued = false;
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <header className="topbar">
      <div className="menu-inner">
        <Link href="/#home" className="nav-brand" aria-label="sameer.exe home">
          <Monitor size={21} />
          <span>sameer.exe</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "nav-links is-open" : "nav-links"}
        >
          {sections
            .filter(([id]) => id !== "workshop")
            .map(([id, label]) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
        </nav>
        <div className="nav-right">
          <span className="page-count">
            {String(sections.findIndex(([id]) => id === active) + 1).padStart(
              2,
              "0",
            )}{" "}
            / {String(sections.length).padStart(2, "0")}
          </span>
          <ThemeToggle />
          <button
            className="command-key"
            aria-label="Open search command palette"
            onClick={() => window.dispatchEvent(new Event("open-command"))}
          >
            <Command size={13} /> K
          </button>
          <button
            className="mobile-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div
        className="reading-progress"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
