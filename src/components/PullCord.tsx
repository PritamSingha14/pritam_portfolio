"use client";

import { useEffect, useRef, useState } from "react";

interface PullCordProps {
  theme: "day" | "night";
  onToggleTheme: () => void;
}

export default function PullCord({ theme, onToggleTheme }: PullCordProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const pullYRef = useRef(0);
  const toggledThisDragRef = useRef(false);
  const [orbPos, setOrbPos] = useState({ x: 142, y: 158 });
  const [isDragging, setIsDragging] = useState(false);

  const onToggleRef = useRef(onToggleTheme);
  useEffect(() => {
    onToggleRef.current = onToggleTheme;
  }, [onToggleTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = 1.25;
    const w = 200;
    const h = 450;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const anchorX = 142;
    const anchorY = 0;
    const restLen = 158;
    const segments = 12;

    const nodes = Array.from({ length: segments + 1 }, (_, i) => ({
      x: anchorX,
      y: anchorY + (restLen / segments) * i,
      vx: 0,
      vy: 0,
    }));

    let rafId = 0;
    let time = 0;

    const step = () => {
      time += 0.016;
      const targetLen = restLen + Math.max(0, Math.min(130, pullYRef.current));
      const segLen = targetLen / segments;

      // Pin top anchor
      nodes[0].x = anchorX;
      nodes[0].y = anchorY;

      // Gentle ambient sway when not dragging
      const sway = draggingRef.current ? 0 : Math.sin(time * 1.4) * 0.14;

      for (let i = 1; i <= segments; i++) {
        const n = nodes[i];
        n.vy += 0.52; // gravity
        n.vx += sway * (i / segments);
        n.vx *= 0.92;
        n.vy *= 0.92;
        n.x += n.vx;
        n.y += n.vy;
      }

      if (draggingRef.current) {
        const tip = nodes[segments];
        tip.x += (anchorX - tip.x) * 0.35;
        tip.y += (targetLen - tip.y) * 0.55;
      }

      // Distance constraints
      for (let iter = 0; iter < 6; iter++) {
        nodes[0].x = anchorX;
        nodes[0].y = anchorY;
        for (let i = 0; i < segments; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - segLen) / dist;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }

      // Draw
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const isNight = document.documentElement.getAttribute("data-theme") === "night";

      // Cord line
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      for (let i = 1; i <= segments; i++) {
        ctx.lineTo(nodes[i].x, nodes[i].y);
      }
      ctx.strokeStyle = isNight ? "rgba(242, 238, 232, 0.55)" : "rgba(20, 19, 18, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Beaded chain dots
      for (let i = 1; i < segments; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = isNight ? "#d6cfc4" : "#3a3733";
        ctx.fill();
      }

      // Golden / Accent Orb at tip
      const tip = nodes[segments];
      if (isNight) {
        const glow = ctx.createRadialGradient(tip.x, tip.y, 2, tip.x, tip.y, 34);
        glow.addColorStop(0, "rgba(228, 87, 46, 0.55)");
        glow.addColorStop(1, "rgba(228, 87, 46, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 34, 0, Math.PI * 2);
        ctx.fill();
      }

      const orbGrad = ctx.createRadialGradient(tip.x - 4, tip.y - 5, 2, tip.x, tip.y, 13);
      orbGrad.addColorStop(0, "#fff4d6");
      orbGrad.addColorStop(0.35, "#e8b86d");
      orbGrad.addColorStop(0.85, "#b37328");
      orbGrad.addColorStop(1, "#6b3e11");

      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = orbGrad;
      ctx.fill();
      ctx.strokeStyle = isNight ? "rgba(255,255,255,0.28)" : "rgba(20,19,18,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();

      setOrbPos({ x: tip.x, y: tip.y });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    startYRef.current = e.clientY;
    pullYRef.current = 0;
    toggledThisDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    const dy = Math.max(0, e.clientY - startYRef.current);
    pullYRef.current = dy;
    if (dy >= 76 && !toggledThisDragRef.current) {
      toggledThisDragRef.current = true;
      onToggleRef.current();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    const wasClick = Math.abs(e.clientY - startYRef.current) < 8;
    draggingRef.current = false;
    setIsDragging(false);
    pullYRef.current = 0;
    if (wasClick && !toggledThisDragRef.current) {
      onToggleRef.current();
    }
  };

  return (
    <div
      className="fixed top-0 right-0 z-[60] pointer-events-none select-none"
      style={{ width: 200, height: 450 }}
    >
      <canvas
        ref={canvasRef}
        className="w-[200px] h-[450px] block pointer-events-none"
        aria-hidden="true"
      />
      <button
        type="button"
        aria-label={theme === "day" ? "Turn the lights off" : "Turn the lights on"}
        title={theme === "day" ? "Pull or click to turn lights off" : "Pull or click to turn lights on"}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`pointer-events-auto absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          left: `${orbPos.x}px`,
          top: `${orbPos.y}px`,
          touchAction: "none",
        }}
      >
        <span className="sr-only">
          {theme === "day" ? "Switch to night mode" : "Switch to day mode"}
        </span>
      </button>
    </div>
  );
}
