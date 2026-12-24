"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LightsOffTransition() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!rootRef.current || !cardRef.current) return;

      gsap.fromTo(
        cardRef.current,
        {
          clipPath: "inset(10% 8% 10% 8% round 40px)",
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 80%",
            end: "center center",
            scrub: 0.7,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="lo-root relative h-[120svh] flex items-center justify-center overflow-hidden"
    >
      <div
        ref={cardRef}
        className="surface-night relative w-full h-full bg-[#0a0a0b] text-[#f2eee8] flex items-center justify-center overflow-hidden px-6"
      >
        {/* Rotating conic gradient */}
        <div
          aria-hidden="true"
          className="lo-conic pointer-events-none absolute top-1/2 left-1/2 w-[140vmax] h-[140vmax] opacity-25"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(228,87,46,0.35) 60deg, transparent 140deg, rgba(59,130,246,0.22) 240deg, transparent 360deg)",
          }}
        />

        {/* 3 drifting diagonal light beams */}
        <div
          aria-hidden="true"
          className="lo-streak-a pointer-events-none absolute inset-x-[-20%] top-[22%] h-24 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent blur-xl"
        />
        <div
          aria-hidden="true"
          className="lo-streak-b pointer-events-none absolute inset-x-[-20%] top-[52%] h-32 bg-gradient-to-r from-transparent via-[#e4572e]/[0.12] to-transparent blur-2xl"
        />
        <div
          aria-hidden="true"
          className="lo-streak-c pointer-events-none absolute inset-x-[-20%] top-[76%] h-20 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent blur-xl"
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.28em] text-[var(--accent)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-lumen-pulse" />
            <span>After Dark</span>
          </div>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
            The lights go down.
            <br />
            <span className="text-white/60">The systems scale up.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
