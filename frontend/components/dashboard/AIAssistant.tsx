"use client";

import { useState, useEffect } from "react";
import { Brain, ChevronRight, Play, CheckCircle, AlertTriangle, Info } from "lucide-react";

interface Recommendation {
  id: string;
  risk: "high" | "medium" | "low";
  title: string;
  reason: string;
  action: string;
  savings: string;
  confidence: number;
  executed?: boolean;
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "R01",
    risk: "high",
    title: "Critical Transformer Overload",
    reason: "A01-T04 at 96% load, temp 84.7°C. Failure probability 89.6% within 48h.",
    action: "Shift 18% load from A01-T04 → A01-T02 (65% capacity). Schedule emergency maintenance.",
    savings: "Prevent ₹2.4L outage cost, 12% loss reduction",
    confidence: 91,
  },
  {
    id: "R02",
    risk: "high",
    title: "Theft Cluster — Zone Alpha",
    reason: "3 meters in A01 showing 23% avg loss vs transformer output. Pattern matches wire-tapping.",
    action: "Deploy field inspection team to A01-T04-M023, M019, M031. Isolate suspicious consumers.",
    savings: "Recover est. ₹12,450/day in losses",
    confidence: 87,
  },
  {
    id: "R03",
    risk: "medium",
    title: "Peak Demand Pre-alert",
    reason: "Monday + Summer pattern. AI forecasts 9,100 kW peak at 19:00 (+7.7% above normal).",
    action: "Activate demand-response protocol. Notify industrial consumers 2h early for load-shedding.",
    savings: "Avoid ₹85K peak-hour penalty charges",
    confidence: 92,
  },
];

const riskCfg = {
  high:   { color: "#EF4444", bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.25)",   label: "HIGH RISK",   icon: AlertTriangle },
  medium: { color: "#F59E0B", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.25)",  label: "MEDIUM RISK", icon: AlertTriangle },
  low:    { color: "#10B981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.25)",  label: "LOW RISK",    icon: Info },
};

// Typewriter hook
function useTypewriter(text: string, speed = 18) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(iv);
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);
  return displayed;
}

export default function AIAssistant() {
  const [active, setActive] = useState(0);
  const [executed, setExecuted] = useState<Set<string>>(new Set());
  const rec = RECOMMENDATIONS[active];
  const cfg = riskCfg[rec.risk];
  const typedAction = useTypewriter(rec.action, 14);

  function execute(id: string) {
    setExecuted(prev => new Set([...prev, id]));
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.25),rgba(59,130,246,0.15))", border: "1px solid rgba(139,92,246,0.3)" }}>
          <Brain size={18} className="text-purple-400" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Grid AI Assistant</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-purple-400" />
            </span>
            <span className="text-[10px] text-purple-400 font-semibold">Analysing grid in real-time</span>
          </div>
        </div>
        <div className="ml-auto text-[10px] font-bold px-2 py-1 rounded-full"
          style={{ background: "rgba(139,92,246,0.15)", color: "#A78BFA", border: "1px solid rgba(139,92,246,0.25)" }}>
          {RECOMMENDATIONS.length} Recommendations
        </div>
      </div>

      {/* Tab pills */}
      <div className="flex gap-1.5 mb-4">
        {RECOMMENDATIONS.map((r, i) => (
          <button key={r.id} onClick={() => setActive(i)}
            className="flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all"
            style={{
              background: active === i ? riskCfg[r.risk].bg : "rgba(255,255,255,0.03)",
              color: active === i ? riskCfg[r.risk].color : "#64748B",
              border: `1px solid ${active === i ? riskCfg[r.risk].border : "transparent"}`,
            }}>
            {r.id}
          </button>
        ))}
      </div>

      {/* Active recommendation */}
      <div className="flex-1 p-4 rounded-xl border flex flex-col gap-3"
        style={{ background: cfg.bg, borderColor: cfg.border }}>

        {/* Risk badge */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: `${cfg.color}20`, color: cfg.color, border: `1px solid ${cfg.color}40` }}>
            {cfg.label}
          </span>
          <span className="text-[10px] text-slate-400">Confidence: <span className="font-bold text-white">{rec.confidence}%</span></span>
        </div>

        {/* Title */}
        <p className="text-sm font-bold text-white">{rec.title}</p>

        {/* Reason */}
        <div>
          <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Reason</p>
          <p className="text-xs text-slate-300 leading-relaxed">{rec.reason}</p>
        </div>

        {/* AI Recommendation (typewriter) */}
        <div className="p-3 rounded-lg" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)" }}>
          <p className="text-[9px] text-purple-400 uppercase tracking-wider mb-1.5 font-bold">🤖 AI Recommendation</p>
          <p className="text-xs text-slate-200 leading-relaxed">
            {typedAction}
            <span className="cursor-blink text-purple-400 ml-0.5">▋</span>
          </p>
        </div>

        {/* Savings */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)" }}>
          <span className="text-[10px] text-emerald-400">💰</span>
          <p className="text-[11px] text-emerald-400 font-semibold">{rec.savings}</p>
        </div>

        {/* Execute */}
        {executed.has(rec.id) ? (
          <div className="flex items-center justify-center gap-2 py-2.5 rounded-xl"
            style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)" }}>
            <CheckCircle size={14} className="text-emerald-400" />
            <span className="text-xs font-bold text-emerald-400">Command Dispatched</span>
          </div>
        ) : (
          <button onClick={() => execute(rec.id)}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all hover:opacity-90 active:scale-95"
            style={{ background: `linear-gradient(135deg, ${cfg.color}CC, ${cfg.color}99)`, color: "white" }}>
            <Play size={13} />
            Execute Action
          </button>
        )}
      </div>
    </div>
  );
}
