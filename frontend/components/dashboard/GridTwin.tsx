"use client";

import { useState, useEffect } from "react";

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "substation" | "transformer" | "area";
  status: "healthy" | "warning" | "critical";
  load: number;
}

interface Edge {
  from: string;
  to: string;
  flow: number; // 0–1
}

const NODES: Node[] = [
  { id: "sub1", x: 310, y: 55,  label: "Main Substation", type: "substation",   status: "healthy",  load: 72 },
  { id: "A01",  x: 140, y: 155, label: "Zone Alpha",      type: "transformer",  status: "critical", load: 96 },
  { id: "A02",  x: 310, y: 175, label: "Zone Beta",       type: "transformer",  status: "healthy",  load: 65 },
  { id: "A03",  x: 480, y: 155, label: "Zone Gamma",      type: "transformer",  status: "warning",  load: 84 },
  { id: "A04",  x: 100, y: 295, label: "Zone Delta",      type: "area",         status: "healthy",  load: 58 },
  { id: "A05",  x: 230, y: 315, label: "Zone Epsilon",    type: "area",         status: "critical", load: 93 },
  { id: "A06",  x: 380, y: 310, label: "Zone Zeta",       type: "area",         status: "warning",  load: 76 },
  { id: "A07",  x: 510, y: 295, label: "Zone Eta",        type: "area",         status: "healthy",  load: 61 },
];

const EDGES: Edge[] = [
  { from: "sub1", to: "A01", flow: 0.9 },
  { from: "sub1", to: "A02", flow: 0.65 },
  { from: "sub1", to: "A03", flow: 0.8 },
  { from: "A01",  to: "A04", flow: 0.6 },
  { from: "A01",  to: "A05", flow: 0.85 },
  { from: "A02",  to: "A05", flow: 0.5 },
  { from: "A02",  to: "A06", flow: 0.7 },
  { from: "A03",  to: "A06", flow: 0.65 },
  { from: "A03",  to: "A07", flow: 0.55 },
];

const statusColor = { healthy: "#10B981", warning: "#F59E0B", critical: "#EF4444" };
const statusGlow  = { healthy: "rgba(16,185,129,0.6)", warning: "rgba(245,158,11,0.6)", critical: "rgba(239,68,68,0.6)" };

function nodeById(id: string) { return NODES.find(n => n.id === id)!; }

export default function GridTwin() {
  const [selected, setSelected] = useState<Node | null>(null);
  const [tick, setTick] = useState(0);
  const [animLoad, setAnimLoad] = useState<Record<string, number>>({});

  // Animate load values ±2 every 2s
  useEffect(() => {
    const iv = setInterval(() => {
      setTick(t => t + 1);
      setAnimLoad(prev => {
        const next: Record<string, number> = {};
        NODES.forEach(n => {
          const base = n.load;
          const jitter = (Math.random() - 0.5) * 4;
          next[n.id] = Math.min(100, Math.max(20, (prev[n.id] ?? base) + jitter));
        });
        return next;
      });
    }, 2000);
    return () => clearInterval(iv);
  }, []);

  const W = 620, H = 370;

  return (
    <div className="relative w-full select-none">
      {/* SVG twin */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        className="overflow-visible"
        style={{ fontFamily: "monospace" }}
      >
        <defs>
          {/* Animated flow gradients per edge */}
          {EDGES.map((e, i) => {
            const f = nodeById(e.from), t = nodeById(e.to);
            const color = statusColor[nodeById(e.from).status];
            return (
              <linearGradient key={i} id={`eg${i}`} x1={f.x} y1={f.y} x2={t.x} y2={t.y} gradientUnits="userSpaceOnUse">
                <stop offset="0%"   stopColor={color} stopOpacity={0.1} />
                <stop offset="50%"  stopColor={color} stopOpacity={0.9} />
                <stop offset="100%" stopColor={color} stopOpacity={0.1} />
              </linearGradient>
            );
          })}
          {/* Radial glows */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-strong" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Background grid */}
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 25} x2={W} y2={i * 25}
            stroke="rgba(59,130,246,0.04)" strokeWidth={1} />
        ))}
        {Array.from({ length: 26 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 25} y1={0} x2={i * 25} y2={H}
            stroke="rgba(59,130,246,0.04)" strokeWidth={1} />
        ))}

        {/* Edges — thick background */}
        {EDGES.map((e, i) => {
          const f = nodeById(e.from), t = nodeById(e.to);
          return (
            <line key={`bg${i}`}
              x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke="rgba(59,130,246,0.08)" strokeWidth={4} />
          );
        })}

        {/* Edges — animated flow */}
        {EDGES.map((e, i) => {
          const f = nodeById(e.from), t = nodeById(e.to);
          const len = Math.hypot(t.x - f.x, t.y - f.y);
          const color = statusColor[nodeById(e.from).status];
          const dashLen = Math.max(8, e.flow * 18);
          const gap = 20;
          return (
            <line key={`fl${i}`}
              x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={`url(#eg${i})`}
              strokeWidth={2 + e.flow * 2}
              strokeDasharray={`${dashLen} ${gap}`}
              strokeLinecap="round"
              className="flow-line"
              style={{ animationDuration: `${1.2 + (1 - e.flow) * 1.5}s` }}
              filter="url(#glow)"
            />
          );
        })}

        {/* Nodes */}
        {NODES.map(node => {
          const color  = statusColor[node.status];
          const glow   = statusGlow[node.status];
          const load   = animLoad[node.id] ?? node.load;
          const isSub  = node.type === "substation";
          const r      = isSub ? 18 : node.type === "transformer" ? 13 : 10;
          const isSelected = selected?.id === node.id;

          return (
            <g key={node.id} style={{ cursor: "pointer" }} onClick={() => setSelected(selected?.id === node.id ? null : node)}>
              {/* Outer glow ring (pulse) */}
              <circle cx={node.x} cy={node.y} r={r + 8} fill="none"
                stroke={color} strokeWidth={1}
                opacity={0.2 + Math.sin(tick * 0.8 + node.x) * 0.15}
              />
              {/* Selection ring */}
              {isSelected && (
                <circle cx={node.x} cy={node.y} r={r + 14} fill="none"
                  stroke={color} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.7} />
              )}
              {/* Bg fill */}
              <circle cx={node.x} cy={node.y} r={r + 4}
                fill={color} opacity={0.08} />
              {/* Main circle */}
              <circle cx={node.x} cy={node.y} r={r}
                fill={`rgba(10,16,30,0.9)`}
                stroke={color} strokeWidth={isSub ? 2.5 : 2}
                filter="url(#glow)"
              />
              {/* Load arc */}
              {(() => {
                const circumference = 2 * Math.PI * r;
                const dashVal = (load / 100) * circumference;
                return (
                  <circle cx={node.x} cy={node.y} r={r}
                    fill="none"
                    stroke={color} strokeWidth={isSub ? 3 : 2.5}
                    strokeDasharray={`${dashVal} ${circumference}`}
                    strokeLinecap="round"
                    opacity={0.7}
                    transform={`rotate(-90 ${node.x} ${node.y})`}
                    style={{ transition: "stroke-dasharray 1s ease" }}
                  />
                );
              })()}
              {/* Icon / label */}
              {isSub ? (
                <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize={10} fill={color} fontWeight="bold">⚡</text>
              ) : node.type === "transformer" ? (
                <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize={9} fill={color} fontWeight="bold">T</text>
              ) : (
                <text x={node.x} y={node.y + 3} textAnchor="middle" fontSize={7} fill={color} fontWeight="bold">◉</text>
              )}
              {/* Name label */}
              <text x={node.x} y={node.y + r + 14} textAnchor="middle" fontSize={9} fill="#94A3B8">{node.label}</text>
              {/* Load % */}
              <text x={node.x} y={node.y + r + 24} textAnchor="middle" fontSize={8}
                fill={color} fontWeight="bold">
                {load.toFixed(0)}%
              </text>
            </g>
          );
        })}

        {/* Scan line */}
        <rect x={0} y={0} width={W} height={H} fill="none" />
      </svg>

      {/* Scan line overlay */}
      <div className="scan-line" />

      {/* Selected node tooltip */}
      {selected && (
        <div className="absolute bottom-2 left-2 right-2 float-panel p-4 z-10"
          style={{ maxWidth: 280 }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full" style={{ background: statusColor[selected.status] }} />
            <p className="text-sm font-bold text-white">{selected.label}</p>
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full capitalize"
              style={{ background: `${statusColor[selected.status]}18`, color: statusColor[selected.status] }}>
              {selected.status}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[9px] text-slate-500">Load</p>
              <p className="text-sm font-bold" style={{ color: statusColor[selected.status] }}>
                {(animLoad[selected.id] ?? selected.load).toFixed(0)}%
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-500">Type</p>
              <p className="text-xs font-semibold text-white capitalize">{selected.type}</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-500">ID</p>
              <p className="text-xs font-semibold text-slate-300">{selected.id}</p>
            </div>
          </div>
          <button onClick={() => setSelected(null)} className="mt-2 w-full text-[10px] text-slate-500 hover:text-slate-300 transition-colors text-center">
            × dismiss
          </button>
        </div>
      )}
    </div>
  );
}
