"use client";

interface StatusBadgeProps {
  status: "Healthy" | "Warning" | "Critical" | "Active" | "Resolved" | "Investigating" | "Low" | "Medium" | "High" | "Online" | "Offline";
  size?: "sm" | "md";
}

const statusConfig: Record<string, { cls: string; label?: string }> = {
  Healthy:       { cls: "badge-healthy" },
  Active:        { cls: "badge-critical" },
  Resolved:      { cls: "badge-healthy" },
  Investigating: { cls: "badge-warning" },
  Warning:       { cls: "badge-warning" },
  Critical:      { cls: "badge-critical" },
  Low:           { cls: "badge-healthy" },
  Medium:        { cls: "badge-warning" },
  High:          { cls: "badge-critical" },
  Online:        { cls: "badge-healthy" },
  Offline:       { cls: "badge-critical" },
};

export default function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const cfg = statusConfig[status] ?? { cls: "badge-info" };
  const sizeClass = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${sizeClass} ${cfg.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}
