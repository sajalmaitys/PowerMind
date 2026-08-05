"use client";

import { Bell, Search, RefreshCw, Calendar, Menu } from "lucide-react";
import LiveIndicator from "@/components/ui/LiveIndicator";

interface TopbarProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
}

export default function Topbar({ title, subtitle, onMenuClick }: TopbarProps) {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <header
      className="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b shrink-0"
      style={{
        background: "rgba(11,18,32,0.9)",
        borderColor: "rgba(59,130,246,0.1)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h1 className="text-sm md:text-lg font-bold text-white leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] md:text-xs text-slate-400 leading-tight truncate hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        {/* Search — md+ */}
        <div
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-slate-400"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(59,130,246,0.1)" }}
        >
          <Search size={14} />
          <input
            type="text"
            placeholder="Search areas, transformers..."
            className="bg-transparent outline-none text-slate-300 placeholder:text-slate-500 text-sm w-40 lg:w-52"
          />
        </div>

        {/* Date / Time — lg+ */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
          <Calendar size={13} />
          <span>{dateStr} • {timeStr}</span>
        </div>

        <LiveIndicator />

        {/* Refresh */}
        <button
          className="p-2 rounded-lg text-slate-400 hover:text-blue-400 transition-colors"
          style={{ background: "rgba(255,255,255,0.04)" }}
          title="Refresh data"
        >
          <RefreshCw size={15} />
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg text-slate-400 hover:text-blue-400 transition-colors"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <Bell size={15} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  );
}
