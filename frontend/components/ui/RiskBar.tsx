"use client";

interface RiskBarProps {
  value: number;      // 0–100
  label?: string;
  showValue?: boolean;
}

export default function RiskBar({ value, label, showValue = true }: RiskBarProps) {
  const color =
    value >= 70 ? "#EF4444" :
    value >= 40 ? "#F59E0B" :
    "#10B981";

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between mb-1.5">
          {label && <span className="text-xs text-slate-400">{label}</span>}
          {showValue && (
            <span className="text-xs font-bold" style={{ color }}>
              {value.toFixed(1)}%
            </span>
          )}
        </div>
      )}
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}50` }}
        />
      </div>
    </div>
  );
}
