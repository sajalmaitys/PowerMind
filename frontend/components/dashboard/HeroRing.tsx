"use client";

import { useEffect, useState } from "react";

interface HeroRingProps {
  score: number;       // 0–100
  label: string;
  sublabel: string;
  color?: string;
}

export default function HeroRing({ score, label, sublabel, color = "#10B981" }: HeroRingProps) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3); // cubic ease-out
      setAnimated(score * ease);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [score]);

  const R = 52;
  const circ = 2 * Math.PI * R;
  const dash = (animated / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: 128, height: 128 }}>
        {/* Outer ring — decorative spin */}
        <svg className="absolute inset-0 spin-slow" width={128} height={128} viewBox="0 0 128 128">
          <circle cx={64} cy={64} r={60} fill="none"
            stroke={color} strokeWidth={1}
            strokeDasharray="4 8"
            opacity={0.2}
          />
        </svg>
        {/* Inner ring — reverse spin */}
        <svg className="absolute inset-0 spin-reverse" width={128} height={128} viewBox="0 0 128 128">
          <circle cx={64} cy={64} r={56} fill="none"
            stroke={color} strokeWidth={0.5}
            strokeDasharray="2 12"
            opacity={0.15}
          />
        </svg>
        {/* Main gauge SVG */}
        <svg className="absolute inset-0" width={128} height={128} viewBox="0 0 128 128">
          {/* Track */}
          <circle cx={64} cy={64} r={R} fill="none"
            stroke="rgba(255,255,255,0.04)" strokeWidth={8} />
          {/* Fill */}
          <circle cx={64} cy={64} r={R} fill="none"
            stroke={color} strokeWidth={8}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            transform="rotate(-90 64 64)"
            style={{ filter: `drop-shadow(0 0 8px ${color}90)`, transition: "stroke-dasharray 0.1s" }}
          />
          {/* Glow pulse */}
          <circle cx={64} cy={64} r={R} fill="none"
            stroke={color} strokeWidth={2}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            transform="rotate(-90 64 64)"
            opacity={0.3}
            className="glow-pulse"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white leading-none" style={{ textShadow: `0 0 20px ${color}` }}>
            {Math.round(animated)}
          </span>
          <span className="text-[10px] font-bold mt-0.5" style={{ color }}>/ 100</span>
        </div>
      </div>
      <p className="text-sm font-bold text-white">{label}</p>
      <p className="text-[10px] text-slate-400">{sublabel}</p>
    </div>
  );
}
