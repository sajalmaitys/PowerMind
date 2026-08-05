"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard, TrendingUp, ShieldAlert, Activity,
  Map, Brain, Settings, Bell, MoreVertical, X,
  CheckCircle, AlertTriangle, Info,
} from "lucide-react";

// ── Nav sections (pages only) ────────────────────────────────────────────────
const sections = [
  {
    group: "MONITORING",
    items: [
      { href: "/",       icon: LayoutDashboard, label: "Dashboard",        badge: null },
      { href: "/demand", icon: TrendingUp,      label: "Demand Analytics", badge: null },
    ],
  },
  {
    group: "INTELLIGENCE",
    items: [
      { href: "/theft",       icon: ShieldAlert, label: "Theft Detection",    badge: "14" },
      { href: "/transformer", icon: Activity,    label: "Transformer Health", badge: "3"  },
      { href: "/map",         icon: Map,         label: "Geographic Map",     badge: null },
      { href: "/ai-models",   icon: Brain,       label: "AI Models",          badge: null },
    ],
  },
];

// ── Notification items ───────────────────────────────────────────────────────
const notifications = [
  { id: 1, type: "danger",  title: "A01-T04 Critical",      time: "2m ago",  read: false },
  { id: 2, type: "warning", title: "Peak demand at 19:00",  time: "8m ago",  read: false },
  { id: 3, type: "danger",  title: "Theft detected — A05",  time: "15m ago", read: false },
  { id: 4, type: "info",    title: "AI model retrained",     time: "1h ago",  read: true  },
  { id: 5, type: "success", title: "Zone Beta efficiency ↑", time: "2h ago",  read: true  },
];

const notifIcon = {
  danger:  <AlertTriangle size={13} className="text-red-400"     />,
  warning: <AlertTriangle size={13} className="text-yellow-400"  />,
  info:    <Info          size={13} className="text-blue-400"    />,
  success: <CheckCircle   size={13} className="text-emerald-400" />,
};

// ── Sidebar content ──────────────────────────────────────────────────────────
interface SidebarContentProps { onClose?: () => void; }

function SidebarContent({ onClose }: SidebarContentProps) {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="flex flex-col h-full" style={{ background: "#0d1117" }}>

      {/* ── Logo ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="shrink-0 rounded-xl overflow-hidden"
            style={{ width: 36, height: 36, boxShadow: "0 0 14px rgba(139,92,246,0.4)" }}>
            <Image src="/Gemini_Generated_Image_ka27ihka27ihka27.png"
              alt="PowerMind AI" width={36} height={36}
              style={{ objectFit: "cover" }} priority />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight"
              style={{ background: "linear-gradient(135deg,#A78BFA,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              PowerMind AI
            </p>
            <p className="text-[10px] text-slate-600 leading-tight mt-0.5">Smart Grid Platform</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors">
            <X size={18} />
          </button>
        )}
      </div>

      {/* ── Nav ───────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-4 pb-2"
        style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        {sections.map(({ group, items }) => (
          <div key={group}>
            <p className="text-[10px] font-semibold text-slate-600 tracking-[0.14em] px-2 mb-2">
              {group}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {items.map(({ href, icon: Icon, label, badge }) => {
                const active = pathname === href;
                return (
                  <Link key={href} href={href} onClick={onClose}
                    className="flex items-center gap-3 px-2 rounded-xl transition-colors duration-150"
                    style={{ paddingTop: "10px", paddingBottom: "10px",
                      background: active ? "rgba(255,255,255,0.07)" : "transparent" }}>
                    <Icon size={18} strokeWidth={1.6}
                      style={{ color: active ? "#e2e8f0" : "#4b5563", flexShrink: 0 }} />
                    <span className="flex-1 text-sm font-medium leading-none"
                      style={{ color: active ? "#e2e8f0" : "#6b7280" }}>
                      {label}
                    </span>
                    {badge && (
                      <span className="text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(255,255,255,0.08)", color: "#9ca3af" }}>
                        {badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="mx-5 my-3" style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

      {/* ── Notification panel (slide-down) ───────────────────── */}
      {notifOpen && (
        <div className="mx-3 mb-2 rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center justify-between px-3 py-2 border-b"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <span className="text-xs font-semibold text-slate-300">Notifications</span>
            <button onClick={() => setNotifOpen(false)}
              className="text-slate-600 hover:text-slate-300 transition-colors">
              <X size={13} />
            </button>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {notifications.map(n => (
              <div key={n.id} className="flex items-start gap-2.5 px-3 py-2.5 border-b last:border-0 transition-colors hover:bg-white/[0.02]"
                style={{ borderColor: "rgba(255,255,255,0.04)", opacity: n.read ? 0.5 : 1 }}>
                <div className="mt-0.5 shrink-0">{notifIcon[n.type as keyof typeof notifIcon]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium text-slate-200 leading-tight truncate">{n.title}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">{n.time}</p>
                </div>
                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Bottom actions: Notifications + Settings ──────────── */}
      <div className="px-4 pb-2 space-y-0.5">
        {/* Notifications button */}
        <button
          onClick={() => { setNotifOpen(o => !o); setSettingsOpen(false); setUserMenuOpen(false); }}
          className="w-full flex items-center gap-3 px-2 rounded-xl transition-colors duration-150 hover:bg-white/[0.04] cursor-pointer"
          style={{ paddingTop: "10px", paddingBottom: "10px" }}>
          <Bell size={18} strokeWidth={1.6} style={{ color: "#4b5563", flexShrink: 0 }} />
          <span className="flex-1 text-sm font-medium leading-none text-left" style={{ color: "#6b7280" }}>
            Notifications
          </span>
          {unread > 0 && (
            <span className="text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "rgba(239,68,68,0.2)", color: "#EF4444" }}>
              {unread}
            </span>
          )}
        </button>

        {/* Settings button */}
        <button
          onClick={() => { setSettingsOpen(o => !o); setNotifOpen(false); }}
          className="w-full flex items-center gap-3 px-2 rounded-xl transition-colors duration-150 hover:bg-white/[0.04] cursor-pointer"
          style={{ paddingTop: "10px", paddingBottom: "10px",
            background: settingsOpen ? "rgba(255,255,255,0.07)" : "transparent" }}>
          <Settings size={18} strokeWidth={1.6} style={{ color: settingsOpen ? "#e2e8f0" : "#4b5563", flexShrink: 0 }} />
          <span className="flex-1 text-sm font-medium leading-none text-left"
            style={{ color: settingsOpen ? "#e2e8f0" : "#6b7280" }}>
            Settings
          </span>
        </button>
      </div>

      {/* ── Settings panel ────────────────────────────────────── */}
      {settingsOpen && (
        <div className="mx-3 mb-2 rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center justify-between px-3 py-2 border-b"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <span className="text-xs font-semibold text-slate-300">Settings</span>
            <button onClick={() => setSettingsOpen(false)}
              className="text-slate-600 hover:text-slate-300 transition-colors">
              <X size={13} />
            </button>
          </div>
          {[
            { label: "Theme",         value: "Dark"    },
            { label: "Language",      value: "English" },
            { label: "Timezone",      value: "UTC+5:30"},
            { label: "Refresh Rate",  value: "5s"      },
            { label: "Alerts Sound",  value: "On"      },
          ].map(s => (
            <div key={s.label}
              className="flex items-center justify-between px-3 py-2.5 border-b last:border-0"
              style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              <span className="text-[11px] text-slate-400">{s.label}</span>
              <span className="text-[11px] font-semibold text-blue-400">{s.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="mx-5 my-3" style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

      {/* ── User menu popup ───────────────────────────────────── */}
      {userMenuOpen && (
        <div className="mx-3 mb-2 rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="px-3 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <p className="text-xs font-semibold text-slate-200">Admin User</p>
            <p className="text-[10px] text-slate-500 mt-0.5">admin@powermind.ai</p>
            <span className="inline-block mt-1.5 text-[9px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(16,185,129,0.15)", color: "#10B981" }}>
              Grid Controller
            </span>
          </div>
          {[
            { label: "View Profile",   icon: "👤" },
            { label: "Activity Log",   icon: "📋" },
            { label: "API Keys",       icon: "🔑" },
            { label: "Sign Out",       icon: "🚪", danger: true },
          ].map(item => (
            <button key={item.label}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left border-b last:border-0 transition-colors hover:bg-white/[0.04]"
              style={{ borderColor: "rgba(255,255,255,0.04)" }}
              onClick={() => setUserMenuOpen(false)}>
              <span className="text-xs">{item.icon}</span>
              <span className="text-[12px] font-medium"
                style={{ color: (item as { danger?: boolean }).danger ? "#EF4444" : "#94A3B8" }}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* ── User card ─────────────────────────────────────────── */}
      <div className="px-4 pb-5 flex items-center gap-3">
        <button
          onClick={() => { setUserMenuOpen(o => !o); setSettingsOpen(false); setNotifOpen(false); }}
          className="flex items-center gap-3 flex-1 min-w-0 hover:opacity-80 transition-opacity text-left cursor-pointer">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: "linear-gradient(135deg,#3B82F6,#8B5CF6)" }}>
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-300 leading-tight truncate">Admin User</p>
            <p className="text-[11px] text-slate-600 leading-tight truncate">admin@powermind.ai</p>
          </div>
        </button>
        <button
          onClick={() => { setUserMenuOpen(o => !o); setSettingsOpen(false); setNotifOpen(false); }}
          className="shrink-0 text-slate-600 hover:text-slate-300 transition-colors p-1 rounded-lg hover:bg-white/5 cursor-pointer">
          <MoreVertical size={15} />
        </button>
      </div>

    </div>
  );
}

// ── Export ───────────────────────────────────────────────────────────────────
interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Desktop — always visible ≥ lg */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full flex-col z-40"
        style={{ width: "256px", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
        <SidebarContent />
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={onMobileClose} />
      )}

      {/* Mobile drawer */}
      <aside className="fixed left-0 top-0 h-full z-50 lg:hidden"
        style={{
          width: "280px",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.28s cubic-bezier(0.4,0,0.2,1)",
        }}>
        <SidebarContent onClose={onMobileClose} />
      </aside>
    </>
  );
}
