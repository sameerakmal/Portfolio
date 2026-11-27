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
export const aiSkills: {
  title: string;
  handsOn: string[];
  exploring: string[];
}[] = [
  {
    title: "Frameworks & Protocols",
    handsOn: ["LangGraph"],
    exploring: ["LangChain", "Model Context Protocol (MCP)"],
  },
  {
    title: "Agentic AI",
    handsOn: [
      "Multi-Agent Systems",
      "Tool Calling",
      "Human-in-the-Loop (HITL)",
      "State Persistence & Recovery",
    ],
    exploring: ["Agent Planning & Memory"],
  },
  {
    title: "Generative AI & LLMs",
    handsOn: [
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Structured Outputs",
      "Vision-Language Models",
    ],
    exploring: ["Context Engineering"],
  },
  {
    title: "Retrieval-Augmented Generation",
    handsOn: [],
    exploring: [
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings & Vector Search",
    ],
  },
  {
    title: "AI Reliability & Operations",
    handsOn: [
      "LLM & Agent Evaluation",
      "Guardrails & Output Validation",
      "Retries & Rate-Limit Handling",
    ],
    exploring: [],
  },
  {
    title: "AI Integrations",
    handsOn: [
      "Google Gemini API",
      "Groq API",
      "OpenRouter",
      "LiveKit Agents",
      "Speech-to-Text / TTS",
    ],
    exploring: [],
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
