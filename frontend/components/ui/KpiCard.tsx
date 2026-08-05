"use client";

import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  glowColor?: string;
  trend?: "up" | "down" | "neutral";
  subtitle?: string;
}

export default function KpiCard({
  title, value, unit, change, changeLabel, icon: Icon,
  iconColor = "text-blue-400", glowColor = "glow-blue",
  trend, subtitle,
}: KpiCardProps) {
  const isPositive = trend === "up" ? change && change > 0 : change && change < 0;
  const trendColor = trend === "neutral" ? "text-slate-400" : isPositive ? "text-emerald-400" : "text-red-400";
  const trendArrow = change && change > 0 ? "↑" : "↓";

  return (
    <div className={`glass-card glass-card-hover ${glowColor} p-5 flex flex-col gap-3`}>
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl bg-current/5 ${iconColor}`}>
          <Icon size={20} className={iconColor} />
        </div>
        {change !== undefined && (
          <span className={`text-xs font-semibold ${trendColor}`}>
            {trendArrow} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-white">
            {typeof value === "number" ? value.toLocaleString() : value}
          </span>
          {unit && <span className="text-sm text-slate-400">{unit}</span>}
        </div>
        {(changeLabel || subtitle) && (
          <p className="text-xs text-slate-500 mt-1">{changeLabel || subtitle}</p>
        )}
      </div>
    </div>
  );
}
