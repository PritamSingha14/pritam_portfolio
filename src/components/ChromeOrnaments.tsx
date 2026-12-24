"use client";

export function ChromeStar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`w-20 h-20 sm:w-28 sm:h-28 drop-shadow-[0_18px_32px_rgba(0,0,0,0.28)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="star-chrome-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#c7ccd1" />
          <stop offset="55%" stopColor="#4c5157" />
          <stop offset="82%" stopColor="#eceff2" />
          <stop offset="100%" stopColor="#777d85" />
        </linearGradient>
        <linearGradient id="star-chrome-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="38%" stopColor="#9aa0a8" />
          <stop offset="72%" stopColor="#1e2024" />
          <stop offset="100%" stopColor="#f5f7fa" />
        </linearGradient>
      </defs>
      {/* Top & Bottom facets */}
      <polygon points="60,4 74,46 60,60" fill="url(#star-chrome-a)" />
      <polygon points="60,4 46,46 60,60" fill="url(#star-chrome-b)" />
      <polygon points="60,116 74,74 60,60" fill="url(#star-chrome-b)" />
      <polygon points="60,116 46,74 60,60" fill="url(#star-chrome-a)" />
      {/* Left & Right facets */}
      <polygon points="4,60 46,46 60,60" fill="url(#star-chrome-a)" />
      <polygon points="4,60 46,74 60,60" fill="url(#star-chrome-b)" />
      <polygon points="116,60 74,46 60,60" fill="url(#star-chrome-b)" />
      <polygon points="116,60 74,74 60,60" fill="url(#star-chrome-a)" />
      <circle cx="60" cy="60" r="3" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}

export function ChromeTorus({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`w-24 h-24 sm:w-32 sm:h-32 drop-shadow-[0_22px_36px_rgba(0,0,0,0.3)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="torus-chrome" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#d1d5db" />
          <stop offset="58%" stopColor="#43474d" />
          <stop offset="84%" stopColor="#1d1f23" />
          <stop offset="100%" stopColor="var(--accent)" />
        </radialGradient>
        <linearGradient id="torus-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#6b7280" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.85" />
        </linearGradient>
        <mask id="torus-hole">
          <rect width="120" height="120" fill="white" />
          <circle cx="60" cy="60" r="22" fill="black" />
        </mask>
      </defs>
      <g mask="url(#torus-hole)">
        <circle cx="60" cy="60" r="46" fill="url(#torus-chrome)" />
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="url(#torus-rim)"
          strokeWidth="2.5"
        />
        <ellipse
          cx="48"
          cy="34"
          rx="18"
          ry="7"
          transform="rotate(-24 48 34)"
          fill="#ffffff"
          opacity="0.55"
        />
      </g>
      <circle
        cx="60"
        cy="60"
        r="22"
        fill="none"
        stroke="url(#torus-rim)"
        strokeWidth="2"
      />
    </svg>
  );
}
