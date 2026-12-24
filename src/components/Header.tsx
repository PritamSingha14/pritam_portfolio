"use client";

import { useEffect, useState } from "react";
import { OWNER } from "@/data/portfolio";

interface HeaderProps {
  onNavigate: (id: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [timeStr, setTimeStr] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: OWNER.timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr("12:00:00");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between pointer-events-none">
        {/* Left wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLink("#top");
          }}
          className="pointer-events-auto inline-flex items-baseline gap-0.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] hover:opacity-80 transition-opacity"
        >
          <span>Pritam</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] ml-0.5" />
        </a>

        {/* Center live clock pill */}
        <div className="pointer-events-auto hidden md:inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#121212] text-[#f2eee8] border border-white/10 shadow-lg font-mono-tech text-[11px] tracking-[0.14em] uppercase">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-lumen-pulse" />
          <span className="tabular-nums">{timeStr}</span>
          <span className="text-white/40">·</span>
          <span className="text-white/75">{OWNER.location}</span>
        </div>

        {/* Right Menu button (leaves room on right for pull cord) */}
        <div className="pointer-events-auto flex items-center gap-3 mr-14 sm:mr-16">
          <button
            id="lumen-menu-button"
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--ink)] text-xs font-mono-tech uppercase tracking-[0.14em] shadow-sm hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>Menu</span>
            <span className="text-[var(--accent)] text-sm leading-none">+</span>
          </button>
        </div>
      </header>

      {/* Slide-out Menu Drawer */}
      <div
        id="lumen-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[70] transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#0f0f11] text-[#f2eee8] border-l border-white/10 p-8 sm:p-10 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/50">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech uppercase tracking-[0.14em] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              Close ×
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-8">
            {[
              { num: "01", label: "About", href: "#about" },
              { num: "02", label: "Project Doors", href: "#projects-doors" },
              { num: "03", label: "Story & Skills", href: "#story" },
              { num: "04", label: "Recent Work", href: "#work" },
              { num: "05", label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.href);
                }}
                className="group flex items-baseline gap-4 py-2 border-b border-white/10 hover:border-[var(--accent)] transition-colors"
              >
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  {item.num}
                </span>
                <span className="text-3xl sm:text-4xl font-semibold tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-5">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45 mb-2">
                Say Hello
              </p>
              <a
                href={`mailto:${OWNER.email}`}
                className="text-lg sm:text-xl font-medium hover:text-[var(--accent)] transition-colors block"
              >
                {OWNER.email}
              </a>
              <p className="font-mono-tech text-xs text-white/55 mt-1">{OWNER.phone}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:bg-white hover:text-black transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={OWNER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:bg-white hover:text-black transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href={`mailto:${OWNER.email}`}
                className="px-3.5 py-1.5 rounded-full border border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.14em] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
              >
                Email ↗
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
