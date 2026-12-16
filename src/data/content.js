export const profile = {
  name: "Mohamed Kassim Sinan",
  shortName: "Sinan",
  initials: "MS",
  photo: "/profile.jpg",
  title: "Full Stack Developer",
  tagline:
    "I build fast, reliable products end-to-end — from database schema to pixel-perfect UI.",
  location: "Available for remote & on-site work",
  email: "mohamed.kassim.sinan@gmail.com",
  resumeUrl: "#",
  social: {
    github: "https://github.com/Sinan-codes",
    linkedin: "https://www.linkedin.com/in/sinan-mohamed-548737347/",
  },
};

export const about = {
  paragraphs: [
    "I'm a full stack developer who enjoys owning a product from idea to production — designing the data model, building the API, and shipping an interface people actually enjoy using.",
    "I care about clean architecture, fast feedback loops, and details that make software feel effortless. Comfortable moving between frontend polish and backend systems work, and I like picking up whatever a project actually needs.",
    "Outside of client work, I'm usually deep in a side project, reading about system design, or tinkering with new tools in the JavaScript and Python ecosystems.",
  ],
  stats: [
    { label: "Years building software", value: "5+" },
    { label: "Projects shipped", value: "20+" },
    { label: "Technologies", value: "15+" },
  ],
};

export const skills = [
  {
    group: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Redux"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Python", "REST & GraphQL"],
  },
  {
    group: "Data & Infra",
    items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"],
  },
  {
    group: "Tooling",
    items: ["Git", "CI/CD"],
  },
];

export const marqueeSkills = [
  "React",
  "FastAPI",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Python",
  "GraphQL",
  "Tailwind CSS",
];

export const projects = [
  {
    title: "Cortex",
    description:
      "Full-stack RAG app — upload documents and chat with them, with cited answers grounded in your own content.",
    tags: ["FastAPI", "PostgreSQL", "React"],
    color: "from-blue-500 to-cyan-500",
    image: "/projects/cortex.png",
    href: "https://cortex-jgp9.onrender.com",
    repo: "https://github.com/Sinan-codes/cortex",
    featured: true,
  },
  {
    title: "BoardCollab",
    description:
      "BoardCollab helps multiple people draw on the same canvas over a WebSocket connection. Create a room, share the 6-character code, and everyone sees strokes, cursors, and chat messages appear instantly — no page refresh, no polling.",
    tags: ["FastAPI", "React", "WebSocket", "Konva.js"],
    color: "from-cyan-500 to-teal-500",
    image: "/projects/boardcollab.png",
    href: "https://boardcollab.onrender.com",
    repo: "https://github.com/Sinan-codes/board_collab",
    featured: true,
  },
];

export const experience = [
  {
    role: "AI Engineer Intern",
    company: "Infomatics Corp",
    period: "Nov 2026 — Present",
    description:
      "Building an AI-powered resume screening tool that evaluates candidate profiles against job requirements and generates ATS scores to help recruiters shortlist faster.",
    highlights: [
      "Developing the scoring pipeline that parses resumes and matches skills, experience, and keywords against job descriptions.",
      "Using LLMs to produce ATS compatibility scores along with clear, explainable feedback for each profile.",
      "Working across the stack to integrate the screening engine into a recruiter-facing workflow.",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science",
    institution: "Middle East College",
    period: "2022 — 2026",
    description:
      "Graduated with a foundation in software engineering, data structures, and systems design.",
  },
];

// Knowledge base for the "Fit Check" job-description matcher.
// `where` explains where the skill was actually used — shown to recruiters.
export const fitSkills = [
  { name: "React", aliases: ["react", "react.js", "reactjs"], where: "Cortex, BoardCollab" },
  { name: "TypeScript", aliases: ["typescript"], where: "Frontend work" },
  { name: "JavaScript", aliases: ["javascript", "js", "es6", "ecmascript"], where: "Every frontend I ship" },
  { name: "HTML & CSS", aliases: ["html", "html5", "css", "css3", "responsive"], where: "Every frontend I ship" },
  { name: "Tailwind CSS", aliases: ["tailwind", "tailwindcss", "tailwind css"], where: "This portfolio" },
  { name: "Redux", aliases: ["redux", "state management"], where: "Frontend state" },
  { name: "Python", aliases: ["python", "python3"], where: "FastAPI backends, AI pipelines" },
  { name: "FastAPI", aliases: ["fastapi"], where: "Cortex, BoardCollab" },
  { name: "REST APIs", aliases: ["rest", "restful", "rest api", "rest apis", "api design", "apis"], where: "Cortex, BoardCollab" },
  { name: "GraphQL", aliases: ["graphql"], where: "API work" },
  { name: "WebSockets", aliases: ["websocket", "websockets", "real-time", "realtime", "socket"], where: "BoardCollab" },
  { name: "PostgreSQL", aliases: ["postgres", "postgresql", "sql", "relational database", "rdbms"], where: "Cortex" },
  { name: "MongoDB", aliases: ["mongodb", "mongo", "nosql"], where: "Side projects" },
  { name: "Redis", aliases: ["redis", "caching"], where: "Caching & queues" },
  { name: "Docker", aliases: ["docker", "containers", "containerization"], where: "Deployments" },
  { name: "AWS", aliases: ["aws", "amazon web services", "ec2", "s3", "lambda", "cloud"], where: "Deployments" },
  { name: "Git", aliases: ["git", "github", "version control"], where: "Daily" },
  { name: "CI/CD", aliases: ["ci/cd", "ci / cd", "continuous integration", "github actions", "devops"], where: "Deploy pipelines" },
  { name: "LLMs", aliases: ["llm", "llms", "openai", "gpt", "generative ai", "genai", "prompt engineering", "ai", "machine learning", "nlp"], where: "Infomatics Corp ATS scorer" },
  { name: "RAG", aliases: ["rag", "retrieval augmented", "retrieval-augmented", "vector database", "embeddings", "langchain"], where: "Cortex" },
  { name: "Full Stack", aliases: ["full stack", "full-stack", "fullstack", "end-to-end", "frontend", "backend", "front-end", "back-end"], where: "Everything above" },
];

// Technologies I haven't listed — detected so the result stays honest.
export const fitGaps = [
  "java", "spring", "kotlin", "c#", ".net", "golang", "rust", "ruby", "rails",
  "php", "laravel", "angular", "vue", "svelte", "next.js", "nextjs", "node.js", "nodejs",
  "express", "django", "flask", "kubernetes", "k8s", "terraform", "azure", "gcp",
  "kafka", "elasticsearch", "swift", "flutter", "react native", "scala", "c++",
];
