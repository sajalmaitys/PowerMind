"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, Zap, Activity, ShieldAlert, Brain, Map, LayoutDashboard, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const ITEMS = [
  { id: "dash",        icon: LayoutDashboard, label: "Dashboard",            sub: "Home overview",              href: "/",             category: "Pages" },
  { id: "demand",      icon: TrendingUp,      label: "Demand Analytics",     sub: "Forecast & trends",          href: "/demand",       category: "Pages" },
  { id: "theft",       icon: ShieldAlert,     label: "Theft Detection",      sub: "14 active alerts",           href: "/theft",        category: "Pages" },
  { id: "transformer", icon: Activity,        label: "Transformer Health",   sub: "3 critical units",           href: "/transformer",  category: "Pages" },
  { id: "map",         icon: Map,             label: "Geographic Map",       sub: "Zone visualization",         href: "/map",          category: "Pages" },
  { id: "ai",          icon: Brain,           label: "AI Models",            sub: "ML performance",             href: "/ai-models",    category: "Pages" },
  { id: "t-a01",       icon: Zap,             label: "Transformer A01-T04",  sub: "Critical — 96% load",        href: "/transformer",  category: "Transformers" },
  { id: "t-a05",       icon: Zap,             label: "Transformer A05-T03",  sub: "Critical — 93% load",        href: "/transformer",  category: "Transformers" },
  { id: "th-001",      icon: AlertTriangle,   label: "Alert TH-001",         sub: "Zone Alpha — High Risk",     href: "/theft",        category: "Alerts" },
  { id: "th-002",      icon: AlertTriangle,   label: "Alert TH-002",         sub: "Zone Epsilon — Investigating",href: "/theft",       category: "Alerts" },
  { id: "z-a01",       icon: Map,             label: "Zone Alpha (A01)",     sub: "Consumption 8,420 kWh",      href: "/map",          category: "Zones" },
  { id: "z-a05",       icon: Map,             label: "Zone Epsilon (A05)",   sub: "High theft risk — score 82", href: "/map",          category: "Zones" },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = query.trim()
    ? ITEMS.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.sub.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : ITEMS;

  const navigate = useCallback((href: string) => {
    router.push(href);
    onClose();
    setQuery("");
  }, [router, onClose]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setCursor(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor(c => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)); }
      if (e.key === "Enter")     { if (filtered[cursor]) navigate(filtered[cursor].href); }
      if (e.key === "Escape")    { onClose(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, cursor, navigate, onClose]);

  useEffect(() => { setCursor(0); }, [query]);

  if (!open) return null;

  // Group by category
  const groups: Record<string, typeof ITEMS> = {};
  filtered.forEach(item => {
    if (!groups[item.category]) groups[item.category] = [];
    groups[item.category].push(item);
  });

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-box" onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800/60">
          <Search size={16} className="text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search pages, transformers, zones, alerts…"
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-slate-500"
          />
          <kbd className="text-[10px] text-slate-500 border border-slate-700 rounded px-1.5 py-0.5">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="text-center text-slate-500 text-sm py-8">No results for "{query}"</p>
          ) : (
            Object.entries(groups).map(([cat, items]) => (
              <div key={cat} className="mb-2">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest px-2 py-1.5">{cat}</p>
                {items.map(item => {
                  const globalIdx = filtered.indexOf(item);
                  const isActive = cursor === globalIdx;
                  return (
                    <button key={item.id}
                      onClick={() => navigate(item.href)}
                      onMouseEnter={() => setCursor(globalIdx)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all"
                      style={{ background: isActive ? "rgba(59,130,246,0.12)" : "transparent", border: `1px solid ${isActive ? "rgba(59,130,246,0.25)" : "transparent"}` }}>
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: isActive ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.04)" }}>
                        <item.icon size={14} className={isActive ? "text-blue-400" : "text-slate-400"} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold ${isActive ? "text-white" : "text-slate-300"}`}>{item.label}</p>
                        <p className="text-[11px] text-slate-500 truncate">{item.sub}</p>
                      </div>
                      {isActive && <ArrowRight size={13} className="text-blue-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2.5 border-t border-slate-800/60 text-[10px] text-slate-600">
          <span><kbd className="border border-slate-700 rounded px-1">↑↓</kbd> navigate</span>
          <span><kbd className="border border-slate-700 rounded px-1">↵</kbd> open</span>
          <span><kbd className="border border-slate-700 rounded px-1">ESC</kbd> close</span>
          <span className="ml-auto">Smart Grid AI</span>
        </div>
      </div>
    </div>
  );
}
