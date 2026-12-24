export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  primaryUrl: string;
  primaryLabel: string;
  githubUrl: string;
  doorColor: string;
  roomBg: string;
  roomGlow: string;
  accentHex: string;
}

export const OWNER = {
  fullName: "Pritam Kumar Singha",
  heroWordmark: "PRITAM",
  shortMark: "P.",
  email: "14pritamkr@gmail.com",
  phone: "+91 7047297568",
  location: "KOLKATA",
  timeZone: "Asia/Kolkata",
  github: "https://github.com/PritamSingha14",
  linkedin: "https://www.linkedin.com/in/pritamsingha14/",
  cgpa: "7.91",
  degree: "B.Tech CSE (Cyber Security)",
  college: "Techno Main Salt Lake, Kolkata",
};

export const HERO_ROLES = [
  "Java Backend Developer",
  "Spring Microservices",
  "Cloud Development",
  "Problem Solver",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "insureflow",
    num: "01",
    title: "InsureFlow",
    subtitle: "Digital Insurance Claim Platform",
    category: "Microservices & Security",
    description:
      "Database-per-service microservices architecture with Spring Cloud Config, Eureka, WebFlux Gateway, OpenFeign, Resilience4j, and 6 isolated PostgreSQL databases.",
    highlights: [
      "6 independent PostgreSQL databases (User, Policy, Claim, Document, Review, Payment)",
      "Redis-backed session auth with Spring Security, BCrypt & role-based access",
      "7-step policy eligibility validation, private AWS S3 storage & pessimistic locking",
      "Payment idempotency safeguards + OpenTelemetry, Jaeger, Prometheus & Grafana",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "Spring Security",
      "AWS S3",
      "PostgreSQL",
      "Redis",
      "OpenTelemetry",
    ],
    primaryUrl: "https://github.com/PritamSingha14/Insureflow",
    primaryLabel: "Open on GitHub",
    githubUrl: "https://github.com/PritamSingha14/Insureflow",
    doorColor: "#142136",
    roomBg: "#0d1626",
    roomGlow: "#3b82f6",
    accentHex: "#60a5fa",
  },
  {
    id: "preppulse-ai",
    num: "02",
    title: "PrepPulse-AI",
    subtitle: "AI Interview Preparation Platform",
    category: "Spring AI & RAG",
    description:
      "AI-powered interview platform with PDF/DOCX resume ingestion, Gemini embeddings in PostgreSQL pgvector, Groq LLM evaluation, and voice-answer transcription scoring.",
    highlights: [
      "Backend resume-ingestion pipeline extracting structured profiles from PDF & DOCX",
      "Gemini embeddings stored in PostgreSQL pgvector for semantic RAG retrieval",
      "Groq-hosted LLMs generating role-focused questions & improvement plans",
      "Voice-answer audio transcription API with automated scoring & session feedback",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "Groq API",
      "Ollama",
    ],
    primaryUrl: "https://preppulse-ai-five.vercel.app/",
    primaryLabel: "Open Live App",
    githubUrl: "https://github.com/PritamSingha14/PrepPulse-AI",
    doorColor: "#173127",
    roomBg: "#0e1f18",
    roomGlow: "#34d399",
    accentHex: "#34d399",
  },
  {
    id: "project-blanket-run",
    num: "03",
    title: "Project-Blanket-Run",
    subtitle: "Cloud-Hosted Volunteer Donation",
    category: "AWS Cloud & WebSocket",
    description:
      "Cloud-native donation & volunteer coordination backend on AWS EC2 behind CloudFront, backed by an 11-table DynamoDB schema, S3 presigned uploads, and WebSocket STOMP.",
    highlights: [
      "11-table DynamoDB model with secondary indexes, TTL expiry & concurrency-safe claims",
      "S3 presigned image uploads, JWT authentication & least-privilege IAM policies",
      "Real-time 1-to-1 chat & notifications via WebSocket STOMP + geohash discovery",
      "EC2-hosted Spring Boot backend behind CloudFront HTTPS with 26 automated tests",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "AWS EC2",
      "DynamoDB",
      "S3",
      "CloudFront",
      "Docker",
      "WebSocket",
    ],
    primaryUrl: "https://project-blanket-run.amplify.app/",
    primaryLabel: "Open Live App",
    githubUrl: "https://github.com/PritamSingha14/Project-Blanket-Run-01",
    doorColor: "#461e16",
    roomBg: "#26100c",
    roomGlow: "#e4572e",
    accentHex: "#e4572e",
  },
];

export const STORY_ENTRIES = [
  {
    code: "01",
    tag: "National Hackathon",
    role: "Smart India Hackathon (SIH)",
    org: "Zone-Level Qualifier",
    summary:
      "Qualified for the zone-level round of Smart India Hackathon, architecting resilient backend services and cloud-ready workflows under competitive timelines.",
  },
  {
    code: "02",
    tag: "Distributed Systems",
    role: "Java Backend & Cloud Engineering",
    org: "Microservices, Spring AI & AWS",
    summary:
      "Built InsureFlow (6-service Spring Cloud architecture), PrepPulse-AI (RAG with pgvector & Spring AI), and Project-Blanket-Run (EC2, DynamoDB, CloudFront & WebSocket).",
  },
  {
    code: "03",
    tag: "Academic Foundation",
    role: "B.Tech CSE (Cyber Security)",
    org: "Techno Main Salt Lake, Kolkata · CGPA 7.91",
    summary:
      "Focused on Object-Oriented Programming, Operating Systems, Computer Networks, SQL/NoSQL databases, Docker, Kubernetes, and full observability stacks.",
  },
];

export const SKILLS_GROUPS = [
  {
    label: "Backend & Distributed",
    items: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Cloud",
      "Eureka",
      "Gateway",
      "OpenFeign",
      "Resilience4j",
      "REST APIs",
    ],
  },
  {
    label: "Cloud, AWS & DevOps",
    items: [
      "AWS EC2",
      "S3",
      "DynamoDB",
      "RDS",
      "CloudFront",
      "Lambda",
      "IAM",
      "Docker",
      "Kubernetes",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    label: "Data & Applied AI",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "pgvector",
      "Spring AI",
      "RAG",
      "Gemini API",
      "Groq API",
      "Ollama",
    ],
  },
];
