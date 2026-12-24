"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PullCord from "@/components/PullCord";
import Header from "@/components/Header";
import HeroAndAbout from "@/components/HeroAndAbout";
import ProjectDoors from "@/components/ProjectDoors";
import StoryTimeline from "@/components/StoryTimeline";
import LightsOffTransition from "@/components/LightsOffTransition";
import RecentWork from "@/components/RecentWork";
import ContactAndFooter from "@/components/ContactAndFooter";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [theme, setTheme] = useState<"day" | "night">("day");
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "day" ? "night" : "day"));
  };

  const handleNavigate = (target: string) => {
    if (target === "#top") {
      lenisRef.current?.scrollTo(0);
      return;
    }
    const el = document.querySelector(target);
    if (el instanceof HTMLElement) {
      lenisRef.current?.scrollTo(el);
    }
  };

  return (
    <div id="top" className="relative min-h-screen">
      <Header onNavigate={handleNavigate} />
      <PullCord theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroAndAbout theme={theme} />
        <ProjectDoors />
        <StoryTimeline />
        <LightsOffTransition />
        <RecentWork />
      </main>
      <ContactAndFooter />
    </div>
  );
}
