"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILLS_GROUPS, STORY_ENTRIES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function StoryTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialRef = useRef<SVGSVGElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (dialRef.current && sectionRef.current) {
        gsap.to(dialRef.current, {
          rotation: 180,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 0.6,
          },
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>("[data-story-entry]");
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIdx(i),
          onEnterBack: () => setActiveIdx(i),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = STORY_ENTRIES[activeIdx] ?? STORY_ENTRIES[0];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* 3 Drifting blurred color blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="tl-blob-a absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[var(--accent)] opacity-[0.09] blur-3xl" />
        <div className="tl-blob-b absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-blue-500 opacity-[0.07] blur-3xl" />
        <div className="tl-blob-c absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-emerald-500 opacity-[0.07] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Column: Tick-mark dial + Year counter + Progress */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>My Story</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              Rewind the tape.
            </h2>
          </div>

          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            <svg
              ref={dialRef}
              viewBox="0 0 200 200"
              className="w-full h-full text-[var(--ink)] opacity-35"
              aria-hidden="true"
            >
              {Array.from({ length: 36 }).map((_, i) => {
                const angle = i * 10;
                const isMajor = i % 3 === 0;
                return (
                  <line
                    key={i}
                    x1="100"
                    y1={isMajor ? "6" : "12"}
                    x2="100"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth={isMajor ? "2" : "1"}
                    transform={`rotate(${angle} 100 100)`}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
                Chapter
              </span>
              <span className="text-5xl sm:text-6xl font-bold tabular-nums tracking-tight text-[var(--ink)]">
                {current.code}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="max-w-xs space-y-2">
            <div className="flex justify-between font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              <span>0{activeIdx + 1} / 0{STORY_ENTRIES.length}</span>
              <span>{current.tag}</span>
            </div>
            <div className="h-1 w-full rounded-full bg-[var(--line)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${((activeIdx + 1) / STORY_ENTRIES.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Story Entries + Technical Skills Matrix */}
        <div className="lg:col-span-7 space-y-10">
          {STORY_ENTRIES.map((entry, idx) => (
            <article
              key={entry.code + entry.role}
              data-story-entry
              className={`rounded-3xl border p-7 sm:p-9 transition-all duration-500 ${
                activeIdx === idx
                  ? "bg-[var(--card)] border-[var(--accent)] shadow-[var(--shadow)]"
                  : "bg-[var(--card)]/70 border-[var(--line)] opacity-80"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  {entry.code} · {entry.tag}
                </span>
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  {entry.org}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                {entry.role}
              </h3>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--ink-soft)]">
                {entry.summary}
              </p>
            </article>
          ))}

          {/* Technical Stack Matrix from CV */}
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 sm:p-9 space-y-6">
            <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Technical Arsenal
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {SKILLS_GROUPS.map((group) => (
                <div key={group.label} className="space-y-3">
                  <h4 className="text-sm font-semibold text-[var(--ink)]">
                    {group.label}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-full border border-[var(--line)] font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-soft)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
