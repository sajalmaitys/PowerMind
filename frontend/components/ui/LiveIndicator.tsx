"use client";

export default function LiveIndicator({ label = "LIVE" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <span className="text-xs text-emerald-400 font-semibold tracking-wider">{label}</span>
    </div>
  );
}
