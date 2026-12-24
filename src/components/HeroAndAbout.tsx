"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_ROLES, OWNER } from "@/data/portfolio";
import { ChromeStar, ChromeTorus } from "./ChromeOrnaments";

gsap.registerPlugin(ScrollTrigger);

interface HeroAndAboutProps {
  theme: "day" | "night";
}

export default function HeroAndAbout({ theme }: HeroAndAboutProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mouseGlow, setMouseGlow] = useState({ x: 50, y: 46 });
  const [parOffset, setParOffset] = useState({ x: 0, y: 0 });

  // Spiral Flip-Calendar Badge cycling ONLY the 3 requested roles
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  // Variable-font wave animation on PRITAM wordmark
  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const t = (now - start) * 0.0022;
      lettersRef.current.forEach((el, i) => {
        if (!el) return;
        const wave = Math.sin(t - i * 0.55);
        const wght = Math.round(540 + wave * 420); // 120..960
        const wdth = Math.round(92 + wave * 48); // 44..140
        el.style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'opsz' 144`;
      });
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // GSAP ScrollTrigger: scrub portrait card from Hero thumbnail into centered #about frame
  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = portraitWrapRef.current;
      const about = aboutRef.current;
      if (!el || !about) return;

      gsap.fromTo(
        el,
        {
          y: -420,
          scale: 0.42,
          rotateZ: -3,
        },
        {
          y: 0,
          scale: 1,
          rotateZ: 0,
          ease: "none",
          scrollTrigger: {
            trigger: about,
            start: "top 95%",
            end: "top 20%",
            scrub: 0.8,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setMouseGlow({ x: xPct, y: yPct });

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParOffset({ x: nx, y: ny });
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-[100svh] pt-28 pb-16 px-5 sm:px-8 lg:px-12 flex flex-col justify-between overflow-hidden"
      >
        {/* Cursor-following radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(620px circle at ${mouseGlow.x}% ${mouseGlow.y}%, var(--glow), transparent 65%)`,
          }}
        />

        {/* Top eyebrow: Full Name */}
        <div className="relative z-10 flex items-center justify-between pt-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
            <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--ink-soft)]">
              {OWNER.fullName}
            </span>
          </div>
          <span className="hidden sm:inline font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Java · Spring Boot · Spring Microservices · AWS
          </span>
        </div>

        {/* Center Giant Animated Wordmark + Metallic Ornaments */}
        <div className="relative z-10 my-auto py-8 flex flex-col items-center justify-center">
          {/* Top-left Chrome Star */}
          <div
            data-chrome-par="true"
            className="absolute -top-6 left-2 sm:left-10 pointer-events-none animate-lumen-float"
            style={{
              transform: `translate3d(${parOffset.x * -34}px, ${parOffset.y * -34}px, 0)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <ChromeStar />
          </div>

          <h1
            aria-label={OWNER.fullName}
            className="font-flex text-[18vw] sm:text-[16vw] lg:text-[14.5vw] leading-[0.86] tracking-[-0.04em] uppercase select-none text-center text-[var(--ink)] flex items-center justify-center"
          >
            {OWNER.heroWordmark.split("").map((ch, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  lettersRef.current[idx] = el;
                }}
                className="inline-block will-change-[font-variation-settings]"
              >
                {ch}
              </span>
            ))}
          </h1>

          <p className="mt-3 font-mono-tech text-xs sm:text-sm tracking-[0.32em] uppercase text-[var(--muted)] text-center">
            Kumar Singha · Portfolio
          </p>

          {/* Bottom-right Chrome Torus */}
          <div
            data-chrome-par="true"
            className="absolute -bottom-8 right-2 sm:right-12 pointer-events-none animate-lumen-float"
            style={{
              animationDelay: "1.4s",
              transform: `translate3d(${parOffset.x * 26}px, ${parOffset.y * 26}px, 0)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <ChromeTorus />
          </div>
        </div>

        {/* Bottom Row: Spiral Flip-Calendar Badge (3 roles) + Right Summary */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-8 border-t border-[var(--line)]">
          {/* Spiral Flip-Calendar Badge */}
          <div className="md:col-span-5 flex items-center">
            <div className="relative bg-[var(--card)] border border-[var(--line)] rounded-2xl px-5 py-4 pt-6 shadow-[var(--shadow)] min-w-[270px] sm:min-w-[310px]">
              {/* Metallic spiral rings */}
              <div
                className="absolute -top-2.5 left-5 right-5 flex justify-between pointer-events-none"
                aria-hidden="true"
              >
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2.5 h-5 rounded-full bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-800 border border-black/20 shadow-sm"
                  />
                ))}
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] mb-1">
                Core Focus · 0{roleIndex + 1} / 0{HERO_ROLES.length}
              </div>
              <div className="h-8 overflow-hidden relative">
                {HERO_ROLES.map((role, idx) => (
                  <div
                    key={role}
                    className={`absolute inset-0 flex items-center text-lg sm:text-xl font-semibold tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      idx === roleIndex
                        ? "translate-y-0 opacity-100"
                        : idx < roleIndex
                        ? "-translate-y-full opacity-0"
                        : "translate-y-full opacity-0"
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] mr-2.5 shrink-0" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-7 md:text-right flex flex-col md:items-end gap-3">
            <p className="text-lg sm:text-2xl font-medium tracking-tight max-w-md text-[var(--ink)]">
              I engineer calm, fault-tolerant Java backends, cloud systems, and AI pipelines.
            </p>
            <a
              href="#work"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors group"
            >
              <span>Browse projects</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION (Sticky 3-column grid + 3D Flip Portrait) */}
      <section
        id="about"
        ref={aboutRef}
        className="relative min-h-[100svh] py-20 px-5 sm:px-8 lg:px-12 flex items-center"
      >
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-5xl sm:text-6xl font-bold tracking-tight text-[var(--ink)]">
              Hello.
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink-soft)]">
              I&apos;m Pritam, a Computer Science undergraduate (Cyber Security) focused on{" "}
              <span className="text-[var(--ink)] font-semibold">Java backend engineering</span>,
              Spring Cloud microservices, and AWS infrastructure.
            </p>
          </div>

          {/* Center column: 3D Scrubbed & Flipped Portrait Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div
              ref={portraitWrapRef}
              className="perspective-1200 w-full max-w-[340px] aspect-[4/5]"
            >
              <div
                className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  theme === "night" ? "rotate-y-180" : ""
                }`}
              >
                {/* Day Face */}
                <div
                  data-flip-face="front"
                  className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden border border-[var(--line)] bg-[var(--card)] shadow-[var(--shadow)]"
                >
                  <img
                    src="/images/portrait.jpg"
                    alt="Pritam Kumar Singha portrait"
                    className="w-full h-full object-cover grayscale contrast-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-between text-white font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                    <span>Pritam Kumar Singha</span>
                    <span>Light Mode</span>
                  </div>
                </div>

                {/* Night Face */}
                <div
                  data-flip-face="back"
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden border border-white/15 bg-[#121010] shadow-[0_30px_80px_-20px_rgba(228,87,46,0.45)]"
                >
                  <img
                    src="/images/portrait.jpg"
                    alt="Pritam Kumar Singha night portrait"
                    className="w-full h-full object-cover brightness-90 contrast-115 saturate-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 80% 20%, rgba(228,87,46,0.38), transparent 60%), linear-gradient(to top, rgba(10,10,11,0.85), transparent 50%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-white font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                    <span>Pritam Kumar Singha</span>
                    <span className="text-[var(--accent)]">Dark Mode</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-4 space-y-5 lg:pl-4">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>About Me</span>
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-soft)]">
              From 6-service Spring Cloud architectures and pessimistic locking to RAG pipelines with{" "}
              <span className="text-[var(--ink)] font-medium">pgvector</span> and AWS EC2/DynamoDB
              deployments — I build systems designed to stay reliable under load.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#story"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Read my story</span>
                <span>↗</span>
              </a>
              <a
                href={OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
