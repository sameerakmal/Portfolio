export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  year: number;
  featured: boolean;
  repositoryUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  screenshot?: string;
  channel?: { name: string; url: string };
  demonstrations?: {
    youtubeId: string;
    title: string;
    thumbnail: string;
    sourceUrl: string;
  }[];
  workflow?: { name: string; responsibility: string }[];
  features: string[];
  challenges: string;
  architecture: string[];
  verificationStatus: string;
  problem: string;
  decision: string;
  lesson: string;
};
const repo = (name: string) => `https://github.com/sameerakmal/${name}`;
export const projects: Project[] = [
  {
    id: "autotube",
    slug: "autotube-ai",
    title: "AutoTube AI",
    category: "Agentic AI & Autonomous Workflows",
    year: 2026,
    featured: true,
    repositoryUrl: repo("AutoTube"),
    channel: {
      name: "EpochByte",
      url: "https://www.youtube.com/@EpochByte-c8l",
    },
    demonstrations: [
      {
        youtubeId: "f6Ww_i5OU10",
        title: "Why the Moon Changes Shape",
        thumbnail: "/projects/epochbyte-moon.jpg",
        sourceUrl:
          "https://github.com/sameerakmal/AutoTube/blob/main/PROJECT_STATUS.md",
      },
    ],
    description:
      "An evidence-to-video agentic workspace. LangGraph coordinates topic research, script critique, visual planning and production, with resumable state and human-controlled YouTube publishing.",
    technologies: [
      "LangGraph",
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Pydantic",
      "SQLAlchemy",
      "SQLite",
      "Alembic",
      "Groq API",
      "Google Gemini API",
      "Cloudflare Workers AI",
      "Kokoro ONNX",
      "FFmpeg",
      "YouTube Data & Analytics APIs",
      "Vite",
      "TanStack Query",
      "Recharts",
    ],
    features: [
      "Autonomous topic proposals and selection from approved NASA feeds, with snapshot-backed evidence checks",
      "Citation-backed scripts and segment-level critic feedback that routes work to rewriting or further research",
      "Visual Director shot planning, Cloudflare image generation and local Pillow fallbacks; optional stock-media selection",
      "Local Kokoro narration, synchronized subtitles, FFmpeg rendering and audio/video validation",
      "SQLite LangGraph checkpoints, bounded retries, provider cooldowns and Groq/Gemini fallback",
      "Durable API request reservations, image-generation quota ledgers and resumable workflow recovery",
      "React dashboard for pipeline routes, errors, QA, video library, approvals, analytics and editorial strategy",
      "Opt-in daily scheduling and YouTube publishing with revision-bound approval, resumable uploads and duplicate protection",
    ],
    problem:
      "An educational Short needs traceable evidence, coherent narration and visuals, validated media, and explicit publication control. A fixed sequence cannot adapt when evidence is weak, a critic rejects a claim, or a provider fails.",
    architecture: [
      "Research & topic selection",
      "Evidence verification",
      "Script & critic",
      "Visual Director",
      "Narration & captions",
      "Render & QA",
      "Approval & publishing",
    ],
    workflow: [
      {
        name: "Research",
        responsibility:
          "Propose and rank topics from approved NASA feeds. Verify model-proposed quotes against saved source snapshots; expand research when evidence is insufficient.",
      },
      {
        name: "Script & critic",
        responsibility:
          "Draft cited narration and assess each segment. Conditional LangGraph edges send unsupported claims to rewriting and contradictions back to evidence collection, within a revision cap.",
      },
      {
        name: "Visual Director",
        responsibility:
          "Turn the reviewed script into timed shot prompts, motion and transitions. Generate Cloudflare images, reuse cached assets or fill missing shots with local illustrations.",
      },
      {
        name: "Voice & captions",
        responsibility:
          "Synthesize local Kokoro narration and derive timed caption cues. Small duration mismatches can be retimed; larger mismatches can trigger a script revision.",
      },
      {
        name: "Render & QA",
        responsibility:
          "FFmpeg encodes the vertical Short. FFprobe, decode, black-frame and audio checks validate the artifact; recoverable failures route to a bounded retry.",
      },
      {
        name: "Review & release",
        responsibility:
          "Pause at a persisted approval interrupt. Bind consent to the current revision and MP4 hash, then separately authorize a resumable YouTube transfer. Reconcile uncertain uploads before retrying.",
      },
    ],
    challenges:
      "This is a local, single-channel workspace. Scheduling and upload switches are disabled in the documented workspace. Scheduled public publishing is implemented with safety checks and exact-artifact approval; the channel is not verified as operating unattended. Models return structured JSON; application code invokes tools, rather than provider-native function execution. Audience impact is unmeasured.",
    decision:
      "Separate model-driven editorial choices from deterministic controls. LangGraph checkpoints preserve workflow decisions, while SQL journals own quotas, revision approvals and remote upload receipts. Analytics-derived strategy proposals require operator approval.",
    lesson:
      "Reliable agentic engineering needs bounded decisions and durable side-effect records. Research can revise itself; publishing still needs an inspectable artifact, explicit consent and recovery that avoids duplicate uploads.",
    verificationStatus:
      "Public README, graph source, services, dashboard, dependencies and regression tests reviewed; public EpochByte Short independently checked",
  },
  {
    id: "roomie",
    slug: "roomiematch",
    title: "RoomieMatch",
    category: "Full-stack",
    year: 2026,
    featured: true,
    repositoryUrl: repo("RoomieMatch"),
    demoUrl: "https://roomeematch.vercel.app/",
    screenshot: "/projects/roomiematch.png",
    description:
      "Better roommates start with compatible routines. Lifestyle matching meets secure, real-time conversations.",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.IO"],
    features: [
      "Lifestyle compatibility with human-readable explanations",
      "Cookie-based authentication and protected profiles",
      "Connection requests and mutual acceptance",
      "Real-time chat, typing indicators, and read receipts",
    ],
    problem:
      "A shared budget does not mean a shared lifestyle. Roommate discovery needs to consider schedules, cleanliness, guests, and communication.",
    architecture: [
      "React client",
      "Express API",
      "Compatibility engine",
      "MongoDB",
      "Socket.IO rooms",
    ],
    challenges:
      "A disconnected or cancelled relationship must revoke access to its chat room. Authentication needs to cover both HTTP requests and Socket.IO handshakes.",
    decision:
      "Use verified HttpOnly session cookies, accepted-connection room membership, and immediate room revocation. Match explanations expose the factors behind compatibility.",
    lesson:
      "Real-time features need the same authorization rules as a REST API. Room membership is a permission boundary, not just a transport detail.",
    verificationStatus: "README and repository reviewed",
  },
  {
    id: "classroom",
    slug: "ai-classroom-assistant",
    title: "AI Classroom Assistant",
    category: "Computer vision",
    year: 2026,
    featured: true,
    repositoryUrl: repo("AIClassroomAssistant"),
    description:
      "Turn a board full of ideas into something you can study. Computer vision, OCR, and AI work together.",
    technologies: ["React", "FastAPI", "OpenCV", "PaddleOCR", "Vision-LLMs"],
    features: [
      "Board detection and perspective correction",
      "OCR and lecture reconstruction",
      "Summaries, flashcards, and quiz generation",
      "MongoDB with a SQLite development fallback",
    ],
    problem:
      "Photographs of a classroom board are skewed, fragmented, and difficult to search. Students need structured material they can review after class.",
    architecture: [
      "Board images",
      "OpenCV correction",
      "PaddleOCR",
      "Lecture reconstruction",
      "Study materials",
    ],
    challenges:
      "The detection module supports YOLO weights but the current pipeline initializes without them and uses the OpenCV fallback. Low-quality images remain an important limitation.",
    decision:
      "Separate image correction, OCR, reconstruction, and generation into distinct stages. Persist processing status so the interface can explain ongoing work.",
    lesson:
      "Vision systems need observable stages and honest fallbacks. A configurable model path should not be presented as a trained model already in production.",
    verificationStatus: "Processing pipeline and database source reviewed",
  },
  {
    id: "darukaa",
    slug: "darukaa-earth",
    title: "Darukaa.Earth",
    category: "Geospatial",
    year: 2026,
    featured: true,
    repositoryUrl: repo("Darukaa.Earth"),
    demoUrl: "https://darukaa-earth-sameerakmal.vercel.app/",
    screenshot: "/projects/darukaa-earth.png",
    description:
      "A map-first workspace for conservation sites, spatial boundaries, and environmental time-series data.",
    technologies: ["React", "FastAPI", "PostGIS", "Mapbox GL", "Highcharts"],
    features: [
      "Project and conservation site management",
      "GeoJSON polygon drawing",
      "Carbon and biodiversity time-series charts",
      "JWT authentication and spatial persistence",
    ],
    problem:
      "Conservation data needs a geographic context. Site boundaries, project metadata, and historic measurements should live in one inspectable workspace.",
    architecture: [
      "Mapbox client",
      "FastAPI",
      "Geometry validation",
      "PostgreSQL / PostGIS",
      "Analytics",
    ],
    challenges:
      "Geometry must stay consistent from browser GeoJSON to validated polygons and database spatial reference SRID 4326. Public repository deployment metadata and README URLs differ.",
    decision:
      "Validate geometry with Shapely and persist native PostGIS polygons rather than opaque coordinate strings. Production configuration rejects silent database fallbacks.",
    lesson:
      "Spatial data is domain data. Validation, reference systems, and production database checks belong in the architecture from the beginning.",
    verificationStatus: "README reviewed; frontend captured",
  },
  {
    id: "roxstar-ai",
    slug: "roxstar-ai",
    title: "RoxStar AI",
    category: "Voice agents",
    year: 2026,
    featured: true,
    repositoryUrl: repo("Roxstar-AI"),
    description:
      "Two conversational AI participants, one shared voice room. Built for interruptions and multilingual conversation.",
    technologies: [
      "LiveKit",
      "Python",
      "Groq Whisper",
      "OpenRouter",
      "Edge TTS",
    ],
    features: [
      "Hindi, English, and Hinglish voice interactions",
      "Two independent AI workers with shared room context",
      "Event-driven routing and orchestration",
      "VAD-based interruption and failure handling",
    ],
    problem:
      "A multi-person voice room needs agents that understand whose turn it is, share context, and stop speaking when a person interrupts.",
    architecture: [
      "LiveKit audio",
      "Whisper transcription",
      "Context & routing",
      "OpenRouter LLM",
      "Edge TTS",
    ],
    challenges:
      "Independent agents can race, duplicate responses, or speak over a human. STT, LLM, and TTS services each introduce separate failure modes.",
    decision:
      "Coordinate workers with DataChannel events and deterministic routing. Use VAD to cancel playout and provide explicit fallbacks for service failures.",
    lesson:
      "Conversational quality depends on turn coordination and failure recovery as much as on the language model itself.",
    verificationStatus: "Architecture README reviewed",
  },
  {
    id: "interview",
    slug: "interviewiq",
    title: "InterviewIQ",
    category: "GenAI",
    year: 2026,
    featured: true,
    repositoryUrl: repo("InterviewIQ"),
    demoUrl: "https://interview-iq-sameerakmal.vercel.app/",
    screenshot: "/projects/interviewiq-website.png",
    description:
      "A practice space for mock interviews, speech transcription, and AI-assisted reflection.",
    technologies: ["React", "Speech transcription", "MediaPipe", "LLM APIs"],
    features: [
      "Interview setup and practice screens",
      "Transcription and feedback workflows",
      "Analysis and review dashboard",
      "Experimental gaze and blink signals",
    ],
    problem:
      "Interview preparation benefits from practice and reflection. Recording an answer is only useful when a learner can review it in context.",
    architecture: [
      "Practice setup",
      "Interview session",
      "Transcription",
      "Feedback",
      "Review dashboard",
    ],
    challenges:
      "Gaze and blink signals are experimental and are not validated indicators of ability, honesty, or hiring suitability. Feature descriptions beyond screen flow are supplied by the PRD.",
    decision:
      "Present this as a learning and reflection tool. Behavioural observations must not become suitability scores or hiring claims.",
    lesson:
      "AI feedback needs clear boundaries. Experimental signals should be described as experimental, and users should retain judgment over the feedback.",
    verificationStatus: "Screen flow reviewed; feature details from PRD",
  },
  {
    id: "roxstar",
    slug: "roxstar-voice-studio",
    title: "RoxStar Voice Studio",
    category: "Mobile & real-time",
    year: 2026,
    featured: false,
    repositoryUrl: repo("Roxstar"),
    videoUrl: "https://www.youtube.com/watch?v=RzGGtZv7tRA",
    description:
      "A native Android audio studio, real-time rooms, and a server-authoritative multiplayer spin wheel.",
    technologies: ["Kotlin", "Compose", "C++ Oboe", "Socket.IO", "MongoDB"],
    features: [
      "Native recording with DSP effects",
      "Persistent local audio drafts",
      "Live rooms and shared draft metadata",
      "Atomic multiplayer spin state transitions",
    ],
    problem:
      "Live audio and multiplayer state have different timing requirements but need a coherent user experience.",
    architecture: [
      "Android / Compose",
      "Oboe DSP",
      "Express / Socket.IO",
      "MongoDB",
      "Azure containers",
    ],
    challenges:
      "Audio callbacks cannot block or allocate freely. Multiplayer winners must remain authoritative under concurrent requests.",
    decision:
      "Use a lock-free audio ring buffer and server-side compare-and-swap transitions for game state.",
    lesson:
      "Different timing domains call for different concurrency tools: low-latency native processing and atomic database state transitions.",
    verificationStatus: "Technical README reviewed",
  },
  {
    id: "med",
    slug: "meddeutsch",
    title: "MedDeutsch",
    category: "Frontend",
    year: 2026,
    featured: false,
    repositoryUrl: repo("MedDeutsch"),
    demoUrl: "https://med-deutsch-sameerakmal.vercel.app/",
    screenshot: "/projects/meddeutsch.png",
    description:
      "Medical German vocabulary, flashcards, and review for A1/A2 learners in nursing.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "localStorage"],
    features: [
      "Clinical vocabulary and flashcards",
      "Quizzes and mistake review",
      "Browser-local learning progress",
    ],
    problem:
      "Beginning learners need focused clinical vocabulary and a simple route back to the words they get wrong.",
    architecture: [
      "Vocabulary data",
      "React interface",
      "Quiz logic",
      "Browser storage",
    ],
    challenges:
      "Local persistence is device-specific and does not synchronize learning across browsers.",
    decision:
      "Keep learning content in German and instructions in English; save progress locally without requiring an account.",
    lesson:
      "Clear language boundaries and a focused review loop can make a small learning tool useful.",
    verificationStatus: "README reviewed",
  },
  {
    id: "decision",
    slug: "decisionlab",
    title: "DecisionLab",
    category: "Frontend",
    year: 2026,
    featured: false,
    repositoryUrl: repo("DecisionLab"),
    demoUrl: "https://decision-lab-ruddy.vercel.app/",
    screenshot: "/projects/decisionlab.png",
    description:
      "Give a difficult choice some structure. Compare options, organize evidence, and record a conclusion.",
    technologies: ["React", "TypeScript", "Drag & drop", "localStorage"],
    features: [
      "Create decisions and compare options",
      "Evaluation points with confidence and importance",
      "Drag points between positive, unsure, and negative",
      "Local persistence",
    ],
    problem:
      "A list of pros and cons is difficult to inspect when confidence and importance are mixed together.",
    architecture: [
      "Decision dashboard",
      "Options",
      "Evaluation board",
      "Conclusion",
      "Local storage",
    ],
    challenges:
      "Points need stable order when moved between columns, and persisted decisions must remain recoverable.",
    decision:
      "Keep classification, confidence, and importance separate. Support editing and explicit conclusions.",
    lesson:
      "Decision support should make reasoning visible rather than produce an unexplained winner.",
    verificationStatus: "Routes and evaluation board source reviewed",
  },
];
export const archiveProjects: Project[] = [
  ...projects,
  ...[
    [
      "hangman",
      "Hangman",
      "Frontend",
      "Web-Development-Projects",
      "https://hangman-sameerakmal.vercel.app/",
      "A word-guessing game with hints, SVG feedback, and a win/loss interface.",
    ],
    [
      "quiz",
      "Basic Quiz",
      "Frontend",
      "Web-Development-Projects",
      "https://basicquiz-sameerakmal.vercel.app/",
      "A multiple-choice quiz with a final score.",
    ],
    [
      "calculator",
      "Calculator",
      "Frontend",
      "Web-Development-Projects",
      "https://calculatorsa.vercel.app/",
      "A responsive calculator for essential arithmetic.",
    ],
    [
      "clock",
      "Digital Clock",
      "Frontend",
      "Web-Development-Projects",
      "https://digital-clock-24.vercel.app/",
      "A real-time, 24-hour digital clock.",
    ],
    [
      "ssurfers",
      "SSurfers",
      "Frontend",
      "Web-Development-Projects",
      "https://ssurfers-bs.vercel.app/",
      "A Bootstrap site exploring responsive grids, modals, and layout.",
    ],
    [
      "shopsy",
      "Shopsy Clone",
      "Frontend",
      "ShopsyClone",
      "https://shopsy-clone.vercel.app/",
      "An early storefront interface and web development exercise.",
    ],
  ].map(([id, title, category, repository, demoUrl, description]) => ({
    id,
    slug: id,
    title,
    category,
    repositoryUrl: repo(repository),
    demoUrl,
    description,
    year: 2024,
    featured: false,
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [],
    architecture: [],
    challenges: "",
    problem: "",
    decision: "",
    lesson: "",
    verificationStatus:
      "Repository README reviewed; historical learning project",
  })),
];
