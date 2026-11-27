export const personal = {
  name: "Syed Sameer Akmal",
  email: "sameer2akhmal@gmail.com",
  location: "Bengaluru, India",
  github: "https://github.com/sameerakmal",
  linkedin: "https://www.linkedin.com/in/sameerakmal/",
  leetcode: "https://leetcode.com/u/sameerakmal",
  resume:
    "https://drive.google.com/file/d/1F91Dg3uIs8X8oQpIAwaiPMMeo983TQFi/view?usp=drivesdk",
};
export const sections = [
  ["home", "Front page"],
  ["about", "About"],
  ["projects", "Projects"],
  ["workshop", "Workshop"],
  ["ai-lab", "AI Lab"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;
export type SkillCategory = { title: string; items: string[] };
export const aiSkills: SkillCategory[] = [
  {
    title: "Frameworks & Protocols",
    items: [
      "LangGraph",
      "LangChain",
      "Model Context Protocol (MCP)",
      "LiveKit Agents",
    ],
  },
  {
    title: "Agentic & LLM Systems",
    items: [
      "Multi-Agent Systems",
      "Tool Calling",
      "Structured Outputs",
      "Human-in-the-Loop (HITL)",
      "RAG & Vector Search",
    ],
  },
  {
    title: "Reliability & APIs",
    items: [
      "LLM Evaluation & Guardrails",
      "Google Gemini API",
      "Groq API",
      "OpenRouter",
      "Speech-to-Text / TTS",
    ],
  },
];
export const skills: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    title: "Frontend Development",
    items: [
      "React",
      "Next.js",
      "HTML & CSS",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
      "TanStack Query",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
      "WebSockets",
      "Pydantic",
      "SQLAlchemy",
    ],
  },
  {
    title: "AI/ML & Computer Vision",
    items: ["OpenCV", "PaddleOCR", "MediaPipe", "Pillow"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "PostGIS", "SQLite", "Alembic"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Docker",
      "Vercel",
      "Render",
      "Azure",
      "Cloudflare Workers AI",
      "CI/CD",
    ],
  },
  {
    title: "Developer Tools",
    items: ["Git & GitHub", "Postman", "FFmpeg", "FFprobe", "uv"],
  },
];
