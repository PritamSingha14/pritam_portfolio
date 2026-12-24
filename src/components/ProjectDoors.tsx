"use client";

import { useEffect, useState } from "react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

export default function ProjectDoors() {
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setOpeningId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openDoor = (project: ProjectItem) => {
    setOpeningId(project.id);
    setTimeout(() => {
      setActiveProject(project);
    }, 340);
  };

  const closeRoom = () => {
    setActiveProject(null);
    setTimeout(() => setOpeningId(null), 200);
  };

  const nextDoor = () => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setOpeningId(next.id);
    setActiveProject(next);
  };

  return (
    <section
      id="projects-doors"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, var(--paper) 0%, var(--wall) 24%, var(--wall) 86%, var(--paper) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>Featured Systems · 03 Doors</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--ink)]">
              Choose your door.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[var(--ink-soft)] max-w-md">
            Each door opens one of my core engineering projects — inspect the architecture inside or jump straight to GitHub &amp; live deployments.
          </p>
        </div>

        {/* 3 Arched Fluted Doors on Baseboard Wall */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-end pt-6 pb-8">
          {PROJECTS.map((project) => {
            const isOpening = openingId === project.id;
            const isHovered = hoveredId === project.id;
            const isAjar = isOpening || isHovered;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                className="relative flex flex-col items-center group"
              >
                {/* Floor light spill */}
                <div
                  data-door-opening={isAjar ? "true" : "false"}
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-[92%] h-14 rounded-full blur-2xl transition-all duration-500 ${
                    isOpening
                      ? "opacity-95 scale-110"
                      : isHovered
                      ? "opacity-75 scale-105"
                      : "opacity-0"
                  }`}
                  style={{
                    background: `radial-gradient(ellipse at center, ${project.roomGlow}, transparent 70%)`,
                  }}
                />

                {/* Door Frame (off-white arched casing like Lumen) */}
                <div className="relative w-full max-w-[310px] aspect-[3/4.4] rounded-t-[155px] p-3 bg-[#e6e0d6] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] border border-black/15">
                  {/* Lit interior room visible when door swings open on hover */}
                  <div
                    className="absolute inset-3 rounded-t-[145px] overflow-hidden flex items-center justify-center"
                    style={{ backgroundColor: project.roomBg }}
                  >
                    <div
                      className={`w-44 h-64 rounded-full blur-2xl transition-opacity duration-500 ${
                        isAjar ? "opacity-90" : "opacity-40"
                      }`}
                      style={{
                        background: `radial-gradient(circle at 45% 40%, ${project.roomGlow}, transparent 72%)`,
                      }}
                    />
                  </div>

                  {/* Swinging 3D Door Leaf */}
                  <button
                    type="button"
                    onClick={() => openDoor(project)}
                    aria-label={`Open ${project.title} door`}
                    className="relative w-full h-full rounded-t-[145px] overflow-hidden cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    style={{
                      transformOrigin: "left center",
                      transform: isOpening
                        ? "perspective(1100px) rotateY(-72deg)"
                        : isHovered
                        ? "perspective(1100px) rotateY(-46deg)"
                        : "perspective(1100px) rotateY(0deg)",
                      transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
                      backgroundColor: project.doorColor,
                    }}
                  >
                    {/* Fluted vertical slats */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 16px)",
                      }}
                    />

                    {/* Arch inner molding */}
                    <div className="absolute inset-4 rounded-t-[130px] border border-white/15 pointer-events-none" />

                    {/* Brass Nameplate */}
                    <div className="relative z-10 mt-14 mx-6 px-4 py-3 rounded-lg bg-gradient-to-br from-[#e7c782] via-[#c79a4b] to-[#8a6121] text-[#1a140b] shadow-md border border-white/30">
                      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] opacity-80">
                        <span>{project.num}</span>
                      </div>
                      <div className="text-lg font-bold tracking-tight mt-0.5 truncate">
                        {project.title}
                      </div>
                      <div className="text-[11px] font-medium opacity-80 truncate">
                        {project.subtitle}
                      </div>
                    </div>

                    {/* Brass Lever Handle & Keyhole */}
                    <div className="absolute right-6 top-[56%] -translate-y-1/2 flex flex-col items-end gap-2">
                      <div className="relative flex items-center">
                        <div className="w-7 h-2 rounded-full bg-gradient-to-r from-[#f6dfa2] to-[#9b6d22] shadow-md -mr-2" />
                        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#f6dfa2] to-[#9b6d22] shadow-md ring-2 ring-black/25" />
                      </div>
                      <div className="w-2.5 h-4 rounded-full bg-gradient-to-b from-[#e7c782] to-[#8a6121] flex items-center justify-center mr-0.5">
                        <div className="w-1 h-2 rounded-full bg-black/70" />
                      </div>
                    </div>

                    {/* Bottom hint */}
                    <div className="absolute bottom-6 inset-x-6 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/75">
                      <span>Enter Room</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </button>
                </div>

                {/* Direct external link pill below door */}
                <a
                  href={project.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line)] font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shadow-sm"
                >
                  <span>{project.primaryLabel}</span>
                  <span>↗</span>
                </a>
              </div>
            );
          })}
        </div>

        {/* Baseboard strip */}
        <div
          aria-hidden="true"
          className="h-3 w-full rounded-full bg-black/10 dark:bg-white/10 mt-2"
        />
      </div>

      {/* Full-Screen Colored Room Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} project room`}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 text-[#f2eee8] overflow-y-auto"
          style={{ backgroundColor: activeProject.roomBg }}
        >
          {/* Overhead pendant lamp glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] blur-3xl opacity-35"
            style={{
              background: `radial-gradient(ellipse at top, ${activeProject.roomGlow}, transparent 70%)`,
            }}
          />

          <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/15 bg-black/35 backdrop-blur-xl p-6 sm:p-10 shadow-2xl my-auto">
            {/* Top controls */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.2em] text-white/65">
                <span style={{ color: activeProject.accentHex }}>{activeProject.num}</span>
                <span>·</span>
                <span>{activeProject.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={nextDoor}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:border-white/50 transition-colors cursor-pointer"
                >
                  Next door →
                </button>
                <button
                  type="button"
                  onClick={closeRoom}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  Close ×
                </button>
              </div>
            </div>

            {/* Room Content */}
            <div className="py-8 space-y-6">
              <div>
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">
                  {activeProject.title}
                </h3>
                <p
                  className="text-lg sm:text-xl font-medium mt-1"
                  style={{ color: activeProject.accentHex }}
                >
                  {activeProject.subtitle}
                </p>
              </div>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                {activeProject.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activeProject.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/85 leading-relaxed"
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle"
                      style={{ backgroundColor: activeProject.accentHex }}
                    />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.05] font-mono-tech text-[11px] uppercase tracking-[0.12em] text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono-tech text-xs uppercase tracking-[0.16em] text-black font-semibold transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: activeProject.accentHex }}
                >
                  <span>{activeProject.primaryLabel}</span>
                  <span>↗</span>
                </a>
                {activeProject.githubUrl !== activeProject.primaryUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 font-mono-tech text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                Press Esc to exit
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
