import Link from "next/link";
import {
  Github,
  Linkedin,
  FileText,
  Code2,
  MapPin,
  Mail,
  Terminal,
  GraduationCap,
  BookOpen,
  Sparkles,
  Network,
} from "lucide-react";
import AnimatedMascot from "@/components/AnimatedMascot";
import NewspaperPage from "@/components/NewspaperPage";
import ProjectCard from "@/components/ProjectCard";
import AgentWorkflowDiagram from "@/components/AgentWorkflowDiagram";
import CopyEmail from "@/components/CopyEmail";
import DecryptedText from "@/components/DecryptedText";
import PageTurnTransition from "@/components/PageTurnTransition";
import { personal, skills, aiSkills } from "@/data/personal";
import { projects } from "@/data/projects";
export default function Home() {
  return (
    <main id="main" className="journal">
      <section id="home" className="front-page" aria-labelledby="hero-heading">
        <div className="publication-meta">
          <span>CODE IN MOTION. IDEAS IN INK.</span>
          <span>BENGALURU, INDIA · EST. 2023</span>
        </div>
        <div className="publication-subtitle">
          <span>THE DEVELOPER’S MANGA</span>
          <span>CODE · CURIOSITY · CREATIVE CHAOS</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-label">
              <span className="tiny-square" /> AGENTIC AI · GENERATIVE AI ·
              FULL-STACK DEVELOPMENT
            </div>
            <h1 id="hero-heading">
              Hello.
              <br />
              I’m Sameer<span className="headline-period">.</span>
            </h1>
            <p className="hero-deck">
              I build software.
              <br />
              <em>And make it intelligent.</em>
            </p>
            <p className="hero-intro">
              A Data Science & AI student at IIT Guwahati, connecting thoughtful
              interfaces with intelligent systems and autonomous workflows.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore projects
              </a>
              <a
                className="button"
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={16} /> View résumé
              </a>
            </div>
            <div className="hero-socials">
              <a href={personal.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href={personal.leetcode} target="_blank" rel="noreferrer">
                <Code2 size={16} /> LeetCode
              </a>
            </div>
          </div>
          <div className="hero-illustration">
            <div className="illustration-label">
              <span>INKY / PARTNER IN CODE</span>
              <span>✳</span>
            </div>
            <AnimatedMascot />
            <div className="mascot-terminal">
              <Terminal size={15} />
              <DecryptedText
                text="curiosity.run()"
                speed={40}
                maxIterations={8}
              />
              <span className="terminal-caret" />
            </div>
            <p className="illustration-footnote">
              Powered by curiosity. Occasionally by coffee.
            </p>
          </div>
        </div>
        <div className="quick-links">
          <span className="quick-label">PICK A CHAPTER</span>
          <a href="#projects">Selected work</a>
          <a href="#about">The human</a>
          <a href="#ai-lab">Inside the AI lab</a>
          <a href="#contact">Say hello</a>
        </div>
        <div className="front-teasers">
          <div>
            <span className="eyebrow">THE OPENING ARC</span>
            <Link href="/projects/autotube-ai/">
              An idea. A workflow. A video.
            </Link>
            <p>Inside AutoTube’s evidence-driven agentic workflows.</p>
          </div>
          <div>
            <span className="eyebrow">HUMAN CONNECTIONS</span>
            <Link href="/projects/roomiematch/">
              Good code. Better roommates.
            </Link>
            <p>Compatibility beyond the monthly rent.</p>
          </div>
          <div>
            <span className="eyebrow">FROM THE CLASSROOM</span>
            <Link href="/projects/ai-classroom-assistant/">
              A whiteboard, reimagined.
            </Link>
            <p>Turning classroom captures into study material.</p>
          </div>
        </div>
      </section>
      <PageTurnTransition label="The next chapter: meet the builder." />
      <NewspaperPage
        id="about"
        kicker="BEHIND THE PANELS"
        title="The human behind the code."
        turn
      >
        <div className="about-layout">
          <div className="portrait-placeholder">
            <AnimatedMascot mood="reading" small />
            <span className="eyebrow">PORTRAIT TO FOLLOW</span>
            <p>For now, my digital stand-in.</p>
          </div>
          <div className="about-copy">
            <p className="drop-cap">
              I’m Sameer, a builder who likes to follow an idea all the way
              through—from a first sketch to a working interface, an API, and
              the systems behind it.
            </p>
            <p>
              I’m studying Data Science and Artificial Intelligence at IIT
              Guwahati. My projects explore full-stack products, real-time
              communication, computer vision, generative AI, and agentic
              workflows.
            </p>
            <blockquote>
              A good interface is only the beginning. Understanding the whole
              system is what makes it work.
            </blockquote>
            <p>
              That curiosity takes me from roommate matching and voice rooms to
              geospatial dashboards and classroom tools. I care about the
              details between a promising prototype and a product people can
              actually use.
            </p>
          </div>
          <aside className="at-glance">
            <h3>At a glance</h3>
            <dl>
              <dt>BASED IN</dt>
              <dd>
                <MapPin size={14} /> Bengaluru, India
              </dd>
              <dt>STUDYING</dt>
              <dd>
                Data Science & AI
                <br />
                IIT Guwahati
              </dd>
              <dt>FOCUS</dt>
              <dd>
                Full-stack · GenAI
                <br />
                Agentic workflows
              </dd>
              <dt>OFF THE MAIN THREAD</dt>
              <dd>
                Problem solving.
                <br />
                Always learning.
              </dd>
            </dl>
            <a href={personal.resume} target="_blank" rel="noreferrer">
              The full story: résumé
            </a>
          </aside>
        </div>
      </NewspaperPage>
      <NewspaperPage
        id="projects"
        kicker="SELECTED WORK / BUILT WITH INTENT"
        title="The technology desk."
        turn
      >
        <div className="section-intro">
          <p>
            A selection of things I’ve built, problems I’ve explored,
            <br className="desktop-break" /> and the decisions that made the
            difference.
          </p>
          <a href="#workshop" className="text-link">
            More from the workshop
          </a>
        </div>
        <div className="projects-grid">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <ProjectCard project={p} key={p.id} lead={i === 0} />
            ))}
        </div>
      </NewspaperPage>
      <NewspaperPage
        id="workshop"
        kicker="SMALLER EXPERIMENTS. SAME CURIOSITY."
        title="More from the workshop."
      >
        <div className="workshop-grid">
          {projects
            .filter((p) => !p.featured)
            .map((p) => (
              <article key={p.id}>
                <div className="workshop-top">
                  <span className="eyebrow">{p.category}</span>
                  <span className="file-icon">
                    <FileText size={28} />
                  </span>
                </div>
                <h3>
                  <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
                </h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.technologies.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link href={`/projects/${p.slug}/`} className="text-link">
                  Open project
                </Link>
              </article>
            ))}
        </div>
      </NewspaperPage>
      <NewspaperPage
        id="ai-lab"
        kicker="EXPERIMENTS IN APPLIED INTELLIGENCE"
        title="Teaching software to think."
        turn
      >
        <div className="lab-intro">
          <p className="serif-deck">
            Useful AI doesn’t end at a prompt.
            <br />
            It connects intent to action.
          </p>
          <p>
            I’m exploring how models, tools, and feedback loops fit into
            complete software systems. Inspect the workflow below to see the
            pattern behind an agent.
          </p>
        </div>
        <AgentWorkflowDiagram />
        <div className="lab-notes">
          <div>
            <h3>
              <Sparkles size={18} /> Built & explored
            </h3>
            <p>
              LangGraph research and production workflows in AutoTube, LiveKit
              voice agents, structured LLM outputs, critic-driven revisions and
              durable recovery.
            </p>
          </div>
          <div>
            <h3>
              <BookOpen size={18} /> On the reading desk
            </h3>
            <p>
              LangChain, Model Context Protocol (MCP), retrieval-augmented
              generation and long-term agent memory. Current learning interests.
            </p>
          </div>
        </div>
      </NewspaperPage>
      <NewspaperPage
        id="skills"
        kicker="THE TOOLS ARE ONLY PART OF THE STORY"
        title="Inside the toolbox."
      >
        <p className="section-description">
          Agentic AI, generative AI and full-stack development, grounded in
          projects and continued learning.
        </p>
        <div className="skills-grid">
          <div className="skill-group ai-skill-group">
            <div className="skill-title">
              <Network size={32} aria-hidden="true" />
              <h3>Agentic AI & Generative AI</h3>
              <AgentNetwork />
            </div>
            <p className="ai-skills-note">
              Project experience in AutoTube, RoxStar AI and AI Classroom
              Assistant. “Exploring” marks study interests; project experience
              does not imply expert-level proficiency.
            </p>
            <div className="ai-skill-categories">
              {aiSkills.map((category) => (
                <div className="ai-skill-category" key={category.title}>
                  <h4>{category.title}</h4>
                  {category.handsOn.length > 0 && (
                    <>
                      <p className="skill-status">PROJECT EXPERIENCE</p>
                      <ul>
                        {category.handsOn.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {category.exploring.length > 0 && (
                    <>
                      <p className="skill-status">EXPLORING / LEARNING</p>
                      <ul className="exploring-skills">
                        {category.exploring.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
          {skills.map((s, i) => (
            <div className="skill-group" key={s.title}>
              <div className="skill-title">
                <FolderIcon index={i} />
                <h3>{s.title}</h3>
              </div>
              <div className="skill-items">
                {s.items.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="fine-print">
          LangGraph, validation, evaluations and recovery are implemented in
          AutoTube; multi-agent voice coordination is implemented in RoxStar AI.
          LangChain, MCP and RAG remain learning interests.
        </p>
      </NewspaperPage>
      <NewspaperPage
        id="education"
        kicker="FOUNDATIONS & CONTINUED LEARNING"
        title="Still a student. Always a builder."
        turn
      >
        <div className="education-grid">
          <div className="education-main">
            <span className="education-date">2023 — PRESENT</span>
            <h3>
              Indian Institute of Technology,
              <br />
              Guwahati
            </h3>
            <p className="degree">
              B.Sc. (Hons) in Data Science
              <br />
              and Artificial Intelligence
            </p>
            <p>
              Bringing a foundation in data and algorithms to hands-on work in
              interfaces, APIs, real-time systems, and AI.
            </p>
            <a
              href={personal.resume}
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              View academic profile in résumé
            </a>
          </div>
          <aside className="practice-note">
            <GraduationCap size={34} />
            <span className="practice-number">
              700<span>+</span>
            </span>
            <h3>Problems. Patterns. Practice.</h3>
            <p>
              Algorithmic and data structure problems solved, as stated in the
              supplied profile. A habit of breaking difficult problems into
              smaller ones.
            </p>
            <a href={personal.leetcode} target="_blank" rel="noreferrer">
              Visit LeetCode profile
            </a>
          </aside>
        </div>
      </NewspaperPage>
      <NewspaperPage
        id="contact"
        kicker="LET’S BUILD THE NEXT CHAPTER"
        title="Have something interesting to build?"
        className="contact-section"
      >
        <div className="contact-grid">
          <div>
            <p className="serif-deck">
              A thoughtful product. A difficult problem.
              <br />
              An idea that won’t leave you alone.
            </p>
            <p>I’d like to hear about it.</p>
            <a className="email-link" href={`mailto:${personal.email}`}>
              {personal.email}
            </a>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${personal.email}`}>
                <Mail size={17} /> Write a letter
              </a>
              <CopyEmail />
            </div>
            <div className="contact-socials">
              <a href={personal.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={personal.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            </div>
          </div>
          <div className="contact-mascot">
            <AnimatedMascot mood="envelope" />
          </div>
        </div>
      </NewspaperPage>
      <footer className="footer">
        <div>
          <Link href="/#home" className="footer-wordmark">
            sameer.exe
          </Link>
          <p>Drawn in ink. Built in code.</p>
        </div>
        <div className="footer-right">
          <a href="#home">Back to the opening panel</a>
          <span>© 2026 SYED SAMEER AKMAL</span>
          <span>TO BE CONTINUED.</span>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: personal.name,
            description:
              "Data Science and AI student building full-stack and AI projects",
            sameAs: [personal.github, personal.linkedin, personal.leetcode],
            email: personal.email,
          }),
        }}
      />
    </main>
  );
}
function FolderIcon({ index }: { index: number }) {
  return (
    <span className="folder-tab" aria-hidden="true">
      {["{ }", "</>", ">_", "✳", "⌗", "▶", "⌘"][index]}
    </span>
  );
}

function AgentNetwork() {
  return (
    <svg className="agent-network" viewBox="0 0 160 54" aria-hidden="true">
      <path
        d="M12 27H58L102 10H148M58 27L102 44H148M102 10V44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 5"
      />
      {[
        [12, 27],
        [58, 27],
        [102, 10],
        [102, 44],
        [148, 10],
        [148, 44],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="currentColor" />
      ))}
    </svg>
  );
}
