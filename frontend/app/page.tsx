"use client";

import { useState, useEffect, useCallback } from "react";
import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import RiskBar from "@/components/ui/RiskBar";
import LiveIndicator from "@/components/ui/LiveIndicator";
import HeroRing from "@/components/dashboard/HeroRing";
import GridTwin from "@/components/dashboard/GridTwin";
import AIAssistant from "@/components/dashboard/AIAssistant";
import CommandPalette from "@/components/dashboard/CommandPalette";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  TrendingUp, ShieldAlert, Activity, Brain, Zap,
  AlertTriangle, CheckCircle, Info, ArrowRight,
  Sun, Droplets, Wind, Thermometer, Search, Command
} from "lucide-react";
import {
  hourlyDemand, theftAlerts, transformers, aiInsights,
  consumerMix, areaStats, monthlyTrend, kpiData
} from "@/lib/mockData";

// ── helpers ──────────────────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }: {
  active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip p-3 rounded-lg">
      <p className="text-xs text-slate-400 mb-2">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>
          {p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
};

const insightIcon = {
  danger:  <AlertTriangle size={14} className="text-red-400" />,
  warning: <AlertTriangle size={14} className="text-yellow-400" />,
  info:    <Info size={14} className="text-blue-400" />,
  success: <CheckCircle size={14} className="text-emerald-400" />,
};
const insightBorder = {
  danger:  "rgba(239,68,68,0.2)",  warning: "rgba(245,158,11,0.2)",
  info:    "rgba(59,130,246,0.2)", success: "rgba(16,185,129,0.2)",
};
const insightBg = {
  danger:  "rgba(239,68,68,0.05)",  warning: "rgba(245,158,11,0.05)",
  info:    "rgba(59,130,246,0.05)", success: "rgba(16,185,129,0.05)",
};

// Animated counter hook
function useCounter(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * ease));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target, duration]);
  return val;
}

// ── Ticker bar data ──────────────────────────────────────────────────────────
const TICKER = [
  "⚡ Zone Alpha • Load 96% • CRITICAL",
  "🔴 Theft Alert TH-001 • Zone Alpha • High Risk",
  "🌡 Transformer A01-T04 • Temp 84.7°C • Failure Risk 89%",
  "📈 Peak Forecast 9,100 kW at 19:00",
  "🟡 Zone Gamma • Warning • Load 84%",
  "✅ Zone Beta • Efficiency 98.2% • Normal",
  "⚠ Transformer A05-T03 • Load 93% • Warning",
  "🤖 AI Model • Demand Accuracy 96.4%",
];

// ── Demand timeline (next 24h) ───────────────────────────────────────────────
const TIMELINE = [
  { label: "Now",       load: 63, color: "#3B82F6" },
  { label: "1 Hour",    load: 71, color: "#3B82F6" },
  { label: "6 Hours",   load: 89, color: "#F59E0B" },
  { label: "Tonight",   load: 91, color: "#EF4444" },
  { label: "Tomorrow",  load: 86, color: "#F97316" },
  { label: "+2 Days",   load: 74, color: "#8B5CF6" },
];

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  label, value, unit, color = "#3B82F6", sub, large = false
}: {
  label: string; value: number | string; unit?: string;
  color?: string; sub?: string; large?: boolean;
}) {
  const numVal = typeof value === "number" ? value : 0;
  const anim   = useCounter(numVal);
  const display = typeof value === "number" ? anim.toLocaleString() : value;

  return (
    <div className="float-panel p-4 flex flex-col gap-1 glass-card-hover"
      style={{ borderColor: `${color}20`, boxShadow: `0 0 24px ${color}10` }}>
      <div className="w-8 h-1 rounded-full mb-2" style={{ background: color, opacity: 0.7 }} />
      <div className="flex items-baseline gap-1.5">
        <span className={`font-black text-white ${large ? "text-3xl" : "text-2xl"}`}
          style={{ textShadow: `0 0 20px ${color}60` }}>
          {display}
        </span>
        {unit && <span className="text-xs font-semibold" style={{ color }}>{unit}</span>}
      </div>
      <p className="text-[11px] text-slate-400 uppercase tracking-wider">{label}</p>
      {sub && <p className="text-[10px] text-slate-600">{sub}</p>}
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [liveLoad, setLiveLoad] = useState(kpiData.currentLoad);
  const recentDemand = hourlyDemand.slice(7, 20);

  // Live load jitter every 3 s
  useEffect(() => {
    const iv = setInterval(() => {
      setLiveLoad(v => Math.round(v + (Math.random() - 0.5) * 120));
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  // Ctrl+K listener
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen(o => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const gridHealth = 74; // composite score

  return (
    <>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <DashLayout title="Smart Grid Dashboard" subtitle="Real-time power grid monitoring & AI analytics">

        {/* ── Ticker bar ───────────────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-xl mb-5 px-4 py-2.5 flex items-center gap-3"
          style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.12)" }}>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest shrink-0">
            LIVE FEED
          </span>
          <div className="flex-1 overflow-hidden">
            <div className="ticker-inner text-[11px] text-slate-300 flex gap-10">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className="shrink-0">{t}</span>
              ))}
            </div>
          </div>
          <button onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white transition-all shrink-0"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Search size={12} />
            <span className="hidden sm:block">Search</span>
            <kbd className="text-[9px] text-slate-600 border border-slate-700 rounded px-1">⌘K</kbd>
          </button>
        </div>

        {/* ── HERO ROW: Ring + Big Stats + Weather ─────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-5 mb-5">

          {/* Grid Health Ring */}
          <div className="float-panel p-6 flex flex-col items-center justify-center gap-4 glow-green-strong">
            <HeroRing
              score={gridHealth}
              label="Grid Health Score"
              sublabel="All systems monitored"
              color={gridHealth >= 80 ? "#10B981" : gridHealth >= 60 ? "#F59E0B" : "#EF4444"}
            />
            <div className="w-full flex justify-between text-center">
              <div>
                <p className="text-lg font-black text-emerald-400">{kpiData.activeTransformers}</p>
                <p className="text-[9px] text-slate-500 uppercase">Active</p>
              </div>
              <div>
                <p className="text-lg font-black text-yellow-400">{kpiData.warningTransformers}</p>
                <p className="text-[9px] text-slate-500 uppercase">Warning</p>
              </div>
              <div>
                <p className="text-lg font-black text-red-400">{kpiData.criticalTransformers}</p>
                <p className="text-[9px] text-slate-500 uppercase">Critical</p>
              </div>
            </div>
          </div>

          {/* Big stat cards — 2 cols × 2 rows */}
          <div className="xl:col-span-2 grid grid-cols-2 gap-4">
            <StatCard label="Total Consumption" value={kpiData.totalConsumption} unit="kWh" color="#3B82F6" sub="Today vs yesterday +3.2%" large />
            <StatCard label="Live Load" value={liveLoad} unit="kW" color="#06B6D4" sub="Real-time grid draw" large />
            <StatCard label="AI Peak Forecast" value={kpiData.predictedPeak} unit="kW" color="#8B5CF6" sub="Expected @ 19:00 today" />
            <StatCard label="Theft Alerts" value={kpiData.theftAlerts} unit="active" color="#EF4444" sub="14 requiring action" />
          </div>

          {/* Weather + Command Centre column */}
          <div className="flex flex-col gap-4">
            {/* Weather */}
            <div className="float-panel p-4 weather-chip">
              <div className="flex items-center gap-2 mb-3">
                <Sun size={16} className="text-yellow-400" />
                <span className="text-sm font-bold text-white">Live Weather</span>
                <LiveIndicator label="LIVE" />
              </div>
              <div className="text-4xl font-black text-white mb-1">38°C</div>
              <p className="text-xs text-cyan-400 font-semibold mb-3">Clear Sky • High Humidity</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Droplets size={11} className="text-blue-400" />
                  <span>Humidity 82%</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Wind size={11} className="text-slate-400" />
                  <span>Wind 12 km/h</span>
                </div>
              </div>
              <div className="mt-3 p-2 rounded-lg text-center"
                style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
                <p className="text-[10px] text-red-400 font-bold">🔥 +22% Demand Expected</p>
                <p className="text-[9px] text-slate-500">Heat index above 35°C threshold</p>
              </div>
            </div>
            {/* Command centre quick links */}
            <div className="float-panel p-4 flex flex-col gap-2">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Quick Access</p>
              {[
                { label: "Generation Status", color: "#10B981" },
                { label: "Distribution Map",  color: "#3B82F6" },
                { label: "Demand Forecast",   color: "#8B5CF6" },
                { label: "Theft Reports",     color: "#EF4444" },
              ].map(item => (
                <div key={item.label}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs text-slate-300">{item.label}</span>
                  <ArrowRight size={11} className="ml-auto text-slate-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ROW 2: Digital Twin + AI Assistant ──────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

          {/* Digital Twin */}
          <div className="xl:col-span-2 float-panel p-5 glow-blue-strong">
            <SectionHeader icon={Zap} title="3D Digital Grid Twin" subtitle="Live power network — click any node to inspect" iconColor="text-cyan-400">
              <LiveIndicator label="STREAMING" />
            </SectionHeader>
            <GridTwin />
            <div className="flex gap-4 mt-3 pt-3 border-t border-slate-800/40 text-[10px] text-slate-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" />Healthy</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400" />Warning</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Critical</span>
              <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-blue-400 rounded" style={{ borderBottom: "2px dashed #3B82F6" }} />Power Flow</span>
            </div>
          </div>

          {/* AI Assistant */}
          <div className="float-panel p-5 glow-purple-strong flex flex-col">
            <AIAssistant />
          </div>
        </div>

        {/* ── ROW 3: Demand Chart + AI Insights ───────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

          {/* Demand Area Chart */}
          <div className="xl:col-span-2 float-panel p-5">
            <SectionHeader icon={TrendingUp} title="Live Demand Forecast" subtitle="Actual vs AI-predicted load (kW)" iconColor="text-blue-400">
              <LiveIndicator />
            </SectionHeader>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={recentDemand}>
                <defs>
                  <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#8B5CF6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" />
                <XAxis dataKey="hour" tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="actual" name="Actual (kW)" stroke="#3B82F6" strokeWidth={2.5} fill="url(#gA)" dot={false} connectNulls={false} />
                <Area type="monotone" dataKey="predicted" name="AI Predicted (kW)" stroke="#8B5CF6" strokeWidth={2} fill="url(#gP)" strokeDasharray="5 3" dot={false} connectNulls />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex gap-5 mt-2">
              <div className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-blue-400 rounded" /><span className="text-[10px] text-slate-500">Actual</span></div>
              <div className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-purple-400 rounded" style={{ borderTop: "2px dashed #8B5CF6" }} /><span className="text-[10px] text-slate-500">AI Predicted</span></div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="float-panel p-5 flex flex-col">
            <SectionHeader icon={Brain} title="AI Insights" subtitle="Anomaly & forecast feed" iconColor="text-purple-400">
              <span className="text-[10px] text-purple-400 font-bold bg-purple-500/10 px-2 py-1 rounded-full">
                {aiInsights.filter(i => i.actionRequired).length} actions
              </span>
            </SectionHeader>
            <div className="flex-1 space-y-2 overflow-y-auto max-h-56">
              {aiInsights.map(insight => (
                <div key={insight.id} className="p-2.5 rounded-xl border"
                  style={{ background: insightBg[insight.type], borderColor: insightBorder[insight.type] }}>
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 shrink-0">{insightIcon[insight.type]}</div>
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-semibold text-white truncate">{insight.title}</p>
                        {insight.actionRequired && (
                          <span className="text-[9px] text-red-400 bg-red-400/10 px-1 py-0.5 rounded shrink-0">!</span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">{insight.description}</p>
                      <div className="flex justify-between mt-1">
                        <span className="text-[9px] text-slate-600">{insight.timestamp}</span>
                        <span className="text-[9px] text-slate-500">Conf <span className="text-white">{insight.confidence}%</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ROW 4: Demand Timeline + Consumer Mix + Area Risk ────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

          {/* AI Demand Timeline */}
          <div className="float-panel p-5">
            <SectionHeader icon={Brain} title="AI Demand Timeline" subtitle="Predicted load trajectory" iconColor="text-purple-400" />
            <div className="space-y-3 mt-1">
              {TIMELINE.map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-16 shrink-0">{t.label}</span>
                  <div className="flex-1 h-5 rounded-full overflow-hidden bg-slate-900/60 relative">
                    <div className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${t.load}%`, background: `linear-gradient(90deg, ${t.color}99, ${t.color})`, boxShadow: `0 0 12px ${t.color}50` }} />
                    <span className="absolute right-2 top-0 bottom-0 flex items-center text-[10px] font-bold" style={{ color: t.color }}>
                      {t.load}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl text-center"
              style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)" }}>
              <p className="text-xs font-bold text-purple-400">Peak Risk Window: 18:00 – 21:00</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Load-shedding protocol recommended</p>
            </div>
          </div>

          {/* Consumer Mix Pie */}
          <div className="float-panel p-5">
            <SectionHeader icon={Zap} title="Consumer Mix" subtitle="Load share by category" iconColor="text-cyan-400" />
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={consumerMix} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={4} dataKey="value">
                  {consumerMix.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, ""]}
                  contentStyle={{ background: "rgba(10,16,30,0.95)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: "8px" }} />
                <Legend formatter={(value) => <span style={{ color: "#94A3B8", fontSize: "11px" }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {consumerMix.map(c => (
                <div key={c.name} className="text-center p-2 rounded-lg bg-slate-900/40">
                  <p className="text-sm font-bold" style={{ color: c.color }}>{c.value}%</p>
                  <p className="text-[9px] text-slate-500">{c.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Zone Risk Scores */}
          <div className="float-panel p-5">
            <SectionHeader icon={ShieldAlert} title="Zone Theft Risk" subtitle="AI risk scores by area" iconColor="text-red-400" />
            <div className="space-y-3">
              {areaStats.map(area => (
                <div key={area.id} className="flex items-center gap-3">
                  <div className="w-20 shrink-0">
                    <p className="text-xs font-semibold text-white leading-tight">{area.name}</p>
                    <p className="text-[9px] text-slate-500">{area.id}</p>
                  </div>
                  <div className="flex-1">
                    <RiskBar value={area.theftScore} showValue={false} />
                  </div>
                  <span className="text-xs font-black w-7 text-right"
                    style={{ color: area.theftScore >= 70 ? "#EF4444" : area.theftScore >= 40 ? "#F59E0B" : "#10B981" }}>
                    {area.theftScore}
                  </span>
                  <StatusBadge status={area.theftRisk} size="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ROW 5: Monthly Trend + Alerts + Transformers ────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

          {/* Monthly bar chart */}
          <div className="float-panel p-5">
            <SectionHeader icon={TrendingUp} title="Monthly Trend" subtitle="Consumption & theft loss" iconColor="text-yellow-400" />
            <ResponsiveContainer width="100%" height={170}>
              <BarChart data={monthlyTrend} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" />
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="consumption" name="Consumption" fill="#3B82F6" radius={[3, 3, 0, 0]} opacity={0.8} />
                <Bar dataKey="theft" name="Theft Loss" fill="#EF4444" radius={[3, 3, 0, 0]} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Theft Alerts */}
          <div className="float-panel p-5">
            <SectionHeader icon={ShieldAlert} title="Theft Alerts" subtitle="Latest flagged anomalies" iconColor="text-red-400">
              <a href="/theft" className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-300">
                All <ArrowRight size={11} />
              </a>
            </SectionHeader>
            <div className="space-y-2">
              {theftAlerts.slice(0, 4).map(alert => (
                <div key={alert.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/40">
                  <div className="w-1 h-8 rounded-full shrink-0"
                    style={{ background: alert.riskLevel === "High" ? "#EF4444" : alert.riskLevel === "Medium" ? "#F59E0B" : "#10B981" }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{alert.id}</span>
                      <span className="text-[9px] text-slate-500">{alert.areaName}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 truncate">
                      Loss: <span className="text-red-400 font-semibold">{alert.estimatedLoss.toFixed(2)} kWh</span> ({alert.lossPercent.toFixed(1)}%)
                    </p>
                  </div>
                  <StatusBadge status={alert.riskLevel} size="sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Transformer Health */}
          <div className="float-panel p-5">
            <SectionHeader icon={Activity} title="Transformer Health" subtitle="Critical & warning units" iconColor="text-purple-400">
              <a href="/transformer" className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-300">
                All <ArrowRight size={11} />
              </a>
            </SectionHeader>
            <div className="space-y-2">
              {transformers
                .filter(t => t.healthStatus !== "Healthy")
                .concat(transformers.filter(t => t.healthStatus === "Healthy").slice(0, 2))
                .slice(0, 5)
                .map(t => (
                  <div key={t.id} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/40">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0
                      ${t.healthStatus === "Critical" ? "bg-red-500/15" : t.healthStatus === "Warning" ? "bg-yellow-500/15" : "bg-emerald-500/15"}`}>
                      <Activity size={13} className={t.healthStatus === "Critical" ? "text-red-400" : t.healthStatus === "Warning" ? "text-yellow-400" : "text-emerald-400"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{t.id}</span>
                        <span className="text-[9px] text-slate-500">{t.areaName.replace("Zone ", "")}</span>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        {t.temperature}°C · {t.loadPercent}% · Risk:{" "}
                        <span style={{ color: t.failureRisk >= 70 ? "#EF4444" : t.failureRisk >= 40 ? "#F59E0B" : "#10B981" }}>
                          {t.failureRisk}%
                        </span>
                      </p>
                    </div>
                    <StatusBadge status={t.healthStatus} size="sm" />
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* ── Command palette hint ─────────────────────────────────────────── */}
        <div className="flex justify-center pb-2">
          <button onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-500 hover:text-slate-300 transition-colors"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <Command size={12} />
            Press <kbd className="border border-slate-700 rounded px-1 text-[10px]">Ctrl K</kbd> to open command palette
          </button>
        </div>

      </DashLayout>
    </>
  );
}
