"use client";

import { PROJECTS, ProjectItem } from "@/data/portfolio";

function ProjectMockupSvg({ project }: { project: ProjectItem }) {
  if (project.id === "insureflow") {
    return (
      <svg viewBox="0 0 520 340" className="w-full h-full" aria-hidden="true">
        <rect width="520" height="340" rx="16" fill="#0d131f" />
        <rect x="0" y="0" width="520" height="32" rx="16" fill="#162033" />
        <circle cx="20" cy="16" r="4.5" fill="#ef4444" opacity="0.8" />
        <circle cx="36" cy="16" r="4.5" fill="#f59e0b" opacity="0.8" />
        <circle cx="52" cy="16" r="4.5" fill="#10b981" opacity="0.8" />
        <text x="260" y="20" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          insureflow-gateway · spring-cloud-eureka
        </text>
        {/* Gateway Box */}
        <rect x="175" y="54" width="170" height="36" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="260" y="76" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
          API Gateway (WebFlux)
        </text>
        {/* Connecting lines */}
        <path d="M260 90 V120 M95 120 H425 M95 120 V146 M205 120 V146 M315 120 V146 M425 120 V146" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
        {/* 4 Microservice nodes */}
        {[
          { x: 45, label: "User + Auth" },
          { x: 155, label: "Policy + S3" },
          { x: 265, label: "Claim + Lock" },
          { x: 375, label: "Pay + Jaeger" },
        ].map((node) => (
          <g key={node.label}>
            <rect x={node.x} y="146" width="100" height="54" rx="8" fill="#131c2e" stroke="#334155" />
            <text x={node.x + 50} y="177" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
              {node.label}
            </text>
          </g>
        ))}
        {/* DBs + Observability */}
        <rect x="45" y="226" width="210" height="78" rx="10" fill="#111827" stroke="#1e293b" />
        <text x="63" y="250" fill="#60a5fa" fontSize="10" fontFamily="monospace">
          6× PostgreSQL + Redis
        </text>
        <text x="63" y="272" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          Pessimistic Lock · Idempotent Pay
        </text>
        <rect x="275" y="226" width="200" height="78" rx="10" fill="#111827" stroke="#1e293b" />
        <text x="293" y="250" fill="#34d399" fontSize="10" fontFamily="monospace">
          OpenTelemetry + OTLP
        </text>
        <text x="293" y="272" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          Prometheus · Grafana · Jaeger
        </text>
      </svg>
    );
  }

  if (project.id === "preppulse-ai") {
    return (
      <svg viewBox="0 0 520 340" className="w-full h-full" aria-hidden="true">
        <rect width="520" height="340" rx="16" fill="#0b1914" />
        <rect x="0" y="0" width="520" height="32" rx="16" fill="#12261e" />
        <circle cx="20" cy="16" r="4.5" fill="#ef4444" opacity="0.8" />
        <circle cx="36" cy="16" r="4.5" fill="#f59e0b" opacity="0.8" />
        <circle cx="52" cy="16" r="4.5" fill="#10b981" opacity="0.8" />
        <text x="260" y="20" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="monospace">
          preppulse-ai-five.vercel.app
        </text>
        {/* RAG Pipeline */}
        <rect x="38" y="62" width="130" height="72" rx="10" fill="#132a21" stroke="#34d399" strokeWidth="1.3" />
        <text x="103" y="92" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontFamily="monospace">
          PDF / DOCX
        </text>
        <text x="103" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
          Resume Ingestion
        </text>

        <path d="M168 98 H196" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="196" y="62" width="130" height="72" rx="10" fill="#132a21" stroke="#34d399" strokeWidth="1.3" />
        <text x="261" y="92" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontFamily="monospace">
          pgvector RAG
        </text>
        <text x="261" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
          Gemini Embeddings
        </text>

        <path d="M326 98 H354" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="354" y="62" width="128" height="72" rx="10" fill="#132a21" stroke="#34d399" strokeWidth="1.3" />
        <text x="418" y="92" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontFamily="monospace">
          Groq + Ollama
        </text>
        <text x="418" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
          Role Evaluation
        </text>

        {/* Voice transcription waveform */}
        <rect x="38" y="168" width="444" height="128" rx="12" fill="#0f211a" stroke="#1f3b2f" />
        <text x="60" y="196" fill="#34d399" fontSize="10.5" fontFamily="monospace">
          VOICE-ANSWER TRANSCRIPTION &amp; SCORING
        </text>
        {Array.from({ length: 28 }).map((_, i) => {
          const h = 14 + Math.abs(Math.sin(i * 0.7)) * 42;
          return (
            <rect
              key={i}
              x={62 + i * 14}
              y={245 - h / 2}
              width="6"
              height={h}
              rx="3"
              fill="#34d399"
              opacity={0.45 + (i % 3) * 0.2}
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 340" className="w-full h-full" aria-hidden="true">
      <rect width="520" height="340" rx="16" fill="#1b100d" />
      <rect x="0" y="0" width="520" height="32" rx="16" fill="#2a1712" />
      <circle cx="20" cy="16" r="4.5" fill="#ef4444" opacity="0.8" />
      <circle cx="36" cy="16" r="4.5" fill="#f59e0b" opacity="0.8" />
      <circle cx="52" cy="16" r="4.5" fill="#10b981" opacity="0.8" />
      <text x="260" y="20" textAnchor="middle" fill="#fed7aa" fontSize="10" fontFamily="monospace">
        project-blanket-run.amplify.app
      </text>
      {/* CloudFront + EC2 + DynamoDB */}
      <rect x="44" y="60" width="196" height="92" rx="12" fill="#261511" stroke="#e4572e" strokeWidth="1.4" />
      <text x="64" y="92" fill="#fff" fontSize="12" fontFamily="monospace">
        CloudFront HTTPS
      </text>
      <text x="64" y="114" fill="#fdba74" fontSize="10" fontFamily="monospace">
        → EC2 Spring Boot + Docker
      </text>
      <text x="64" y="134" fill="#a8a29e" fontSize="9.5" fontFamily="monospace">
        26 Automated Tests Passing
      </text>

      <rect x="276" y="60" width="200" height="92" rx="12" fill="#261511" stroke="#e4572e" strokeWidth="1.4" />
      <text x="296" y="92" fill="#fff" fontSize="12" fontFamily="monospace">
        11-Table DynamoDB
      </text>
      <text x="296" y="114" fill="#fdba74" fontSize="10" fontFamily="monospace">
        GSIs · TTL Expiry · Safe Claims
      </text>
      <text x="296" y="134" fill="#a8a29e" fontSize="9.5" fontFamily="monospace">
        S3 Presigned + Least-Privilege IAM
      </text>

      <rect x="44" y="178" width="432" height="118" rx="12" fill="#21120e" stroke="#44251c" />
      <text x="64" y="210" fill="#e4572e" fontSize="11" fontFamily="monospace">
        REAL-TIME WEBSOCKET STOMP + GEOHASH DISCOVERY
      </text>
      <text x="64" y="238" fill="#e7e5e4" fontSize="11" fontFamily="monospace">
        • 1-to-1 volunteer chat &amp; live delivery verification
      </text>
      <text x="64" y="264" fill="#a8a29e" fontSize="10.5" fontFamily="monospace">
        • JWT Auth · Nearby donation request matching
      </text>
    </svg>
  );
}

export default function RecentWork() {
  return (
    <section
      id="work"
      className="surface-night relative bg-[#0a0a0b] text-[#f2eee8] py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-white/50 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Recent Work</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
              Selected projects <span className="text-white/40">(03)</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-white/50">
            Java · Spring Cloud · AWS · Spring AI
          </p>
        </div>

        {/* Sticky Stacking Deck Cards */}
        <div className="mt-14 space-y-12">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={project.id}
                data-deck-card
                className="sticky top-24 rounded-3xl border border-white/12 bg-[#111113] p-6 sm:p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] transition-transform"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Text column */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.2em] text-white/50">
                      <span>
                        <span style={{ color: project.accentHex }}>{project.num}</span> / 03
                      </span>
                      <span>
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        {project.title}
                      </h3>
                      <p
                        className="text-base sm:text-lg font-medium mt-1"
                        style={{ color: project.accentHex }}
                      >
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-base text-white/75 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.03] font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={project.primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono-tech text-xs uppercase tracking-[0.16em] text-black font-semibold hover:scale-[1.02] transition-transform"
                        style={{ backgroundColor: project.accentHex }}
                      >
                        <span>{project.primaryLabel}</span>
                        <span>↗</span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 font-mono-tech text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
                      >
                        <span>GitHub</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Architectural Mockup SVG column */}
                  <div
                    className={`lg:col-span-6 group ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/10.5]"
                    >
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <ProjectMockupSvg project={project} />
                      </div>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
