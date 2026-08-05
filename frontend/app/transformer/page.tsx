"use client";

import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import KpiCard from "@/components/ui/KpiCard";
import StatusBadge from "@/components/ui/StatusBadge";
import RiskBar from "@/components/ui/RiskBar";
import {
  LineChart, Line, BarChart, Bar, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  ReferenceLine,
} from "recharts";
import {
  Activity, AlertTriangle, CheckCircle, Thermometer,
  Zap, Cpu, Clock, Wrench, TrendingUp
} from "lucide-react";
import { transformers, tempHistory, kpiData } from "@/lib/mockData";

const ChartTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip p-3 rounded-lg">
      <p className="text-xs text-slate-400 mb-2 font-semibold">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>{p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}</p>
      ))}
    </div>
  );
};

// Health score gauge helper — shows failure risk % in the ring
function HealthGauge({ value, size = 36 }: { value: number; size?: number }) {
  const color = value >= 70 ? "#EF4444" : value >= 40 ? "#F59E0B" : "#10B981";
  const circumference = 150.8; // 2 * π * 24
  const filled = (value / 100) * circumference;
  return (
    <div style={{ width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 60 60">
        {/* Track */}
        <circle cx="30" cy="30" r="24" fill="none"
          stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
        {/* Risk arc — fills proportionally to failure risk */}
        <circle cx="30" cy="30" r="24" fill="none"
          stroke={color} strokeWidth="5"
          strokeDasharray={`${filled} ${circumference}`}
          strokeLinecap="round"
          transform="rotate(-90 30 30)"
          opacity={0.9} />
        {/* Label shows the failure risk value */}
        <text x="30" y="34" textAnchor="middle"
          fontSize="11" fontWeight="bold" fill={color}>
          {value}
        </text>
      </svg>
    </div>
  );
}

// Voltage data for line chart
const voltageMonitor = Array.from({ length: 12 }, (_, i) => ({
  time: `${(i * 2).toString().padStart(2, "0")}:00`,
  critical: 225 + Math.sin(i * 0.5) * 6 + (Math.random() - 0.5) * 3,
  warning: 227 + Math.sin(i * 0.4) * 5 + (Math.random() - 0.5) * 2,
  healthy: 230 + Math.sin(i * 0.3) * 3 + (Math.random() - 0.5) * 1.5,
  nominal: 230,
}));

// Load distribution data
const loadDist = [
  { range: "0-30%", count: 3, color: "#10B981" },
  { range: "30-60%", count: 8, color: "#3B82F6" },
  { range: "60-80%", count: 12, color: "#F59E0B" },
  { range: "80-90%", count: 5, color: "#F97316" },
  { range: "90-100%", count: 2, color: "#EF4444" },
];

export default function TransformerPage() {
  const critical = transformers.filter(t => t.healthStatus === "Critical");
  const warning = transformers.filter(t => t.healthStatus === "Warning");
  const healthy = transformers.filter(t => t.healthStatus === "Healthy");

  return (
    <DashLayout title="Transformer Health" subtitle="Real-time transformer monitoring, failure prediction & maintenance planning">

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KpiCard title="Active Transformers" value={`${kpiData.activeTransformers}/${kpiData.totalTransformers}`} icon={Cpu} iconColor="text-blue-400" glowColor="glow-blue" subtitle="Grid units operational" />
        <KpiCard title="Critical Units" value={kpiData.criticalTransformers} unit="units" icon={AlertTriangle} iconColor="text-red-400" glowColor="glow-red" subtitle="Immediate attention needed" />
        <KpiCard title="Warning Units" value={kpiData.warningTransformers} unit="units" icon={Thermometer} iconColor="text-yellow-400" glowColor="glow-yellow" subtitle="Monitor closely" />
        <KpiCard title="Avg Health Score" value={74} unit="/100" icon={Activity} iconColor="text-emerald-400" glowColor="glow-green" change={-2.1} trend="down" changeLabel="vs last month" />
      </div>

      {/* Status Summary Strip */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Critical", count: critical.length, color: "#EF4444", bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)", icon: AlertTriangle, desc: "Failure risk >70%" },
          { label: "Warning", count: warning.length, color: "#F59E0B", bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.2)", icon: Thermometer, desc: "Risk 40–70%" },
          { label: "Healthy", count: healthy.length, color: "#10B981", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)", icon: CheckCircle, desc: "Normal operation" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-xl flex items-center gap-4 border" style={{ background: s.bg, borderColor: s.border }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
              <s.icon size={20} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: s.color }}>{s.count}</p>
              <p className="text-xs font-semibold text-white">{s.label}</p>
              <p className="text-[10px] text-slate-500">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Row 1: Temperature History + Voltage Monitor */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">

        {/* Temperature History */}
        <div className="glass-card p-5">
          <SectionHeader icon={Thermometer} title="Temperature Monitoring" subtitle="Critical transformers — 18-hour trend (°C)" iconColor="text-red-400" />
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={tempHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}°`} />
              <Tooltip content={<ChartTooltip />} />
              <ReferenceLine y={80} stroke="#EF4444" strokeDasharray="3 3"
                label={{ value: "Critical 80°C", fill: "#EF4444", fontSize: 10, position: "insideTopLeft" }} />
              <ReferenceLine y={65} stroke="#F59E0B" strokeDasharray="3 3"
                label={{ value: "Warning 65°C", fill: "#F59E0B", fontSize: 10, position: "insideTopLeft" }} />
              <Line dataKey="A01_T04" name="A01-T04 (Critical)" stroke="#EF4444" strokeWidth={2.5} dot={false} />
              <Line dataKey="A05_T03" name="A05-T03 (Critical)" stroke="#F97316" strokeWidth={2} dot={false} />
              <Line dataKey="A01_T03" name="A01-T03 (Warning)" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 2" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Voltage Monitor */}
        <div className="glass-card p-5">
          <SectionHeader icon={Zap} title="Voltage Monitoring" subtitle="Critical vs healthy transformer voltage (V)" iconColor="text-blue-400" />
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={voltageMonitor}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[210, 245]} tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}V`} />
              <Tooltip content={<ChartTooltip />} />
              <ReferenceLine y={230} stroke="#3B82F6" strokeDasharray="2 4"
                label={{ value: "Nominal 230V", fill: "#3B82F6", fontSize: 10, position: "insideTopLeft" }} />
              <Line dataKey="critical" name="Critical Unit" stroke="#EF4444" strokeWidth={2} dot={false} />
              <Line dataKey="warning" name="Warning Unit" stroke="#F59E0B" strokeWidth={2} dot={false} />
              <Line dataKey="healthy" name="Healthy Unit" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Load Distribution + Failure Risk Bar */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">

        {/* Load Distribution */}
        <div className="glass-card p-5">
          <SectionHeader icon={TrendingUp} title="Load Distribution" subtitle="Transformer count by load %" iconColor="text-yellow-400" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={loadDist} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="range" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }}
              />
              <Bar dataKey="count" name="Transformers" radius={[4, 4, 0, 0]} maxBarSize={52}>
                {loadDist.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Failure Risk Rankings */}
        <div className="glass-card p-5">
          <SectionHeader icon={AlertTriangle} title="Failure Risk Rankings" subtitle="Top units by predicted failure probability" iconColor="text-red-400" />
          <div className="space-y-3 mt-1">
            {transformers.sort((a, b) => b.failureRisk - a.failureRisk).slice(0, 6).map(t => (
              <div key={t.id} className="flex items-center gap-3">
                <div className="w-20 flex-shrink-0">
                  <p className="text-xs font-semibold text-white">{t.id}</p>
                  <p className="text-[10px] text-slate-500">{t.areaName.replace("Zone ", "")}</p>
                </div>
                <div className="flex-1">
                  <RiskBar value={t.failureRisk} showValue={false} />
                </div>
                <span className="w-10 text-right text-xs font-bold" style={{ color: t.failureRisk >= 70 ? "#EF4444" : t.failureRisk >= 40 ? "#F59E0B" : "#10B981" }}>
                  {t.failureRisk}%
                </span>
                <StatusBadge status={t.healthStatus} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Full Transformer Table */}
      <div className="glass-card p-5">
        <SectionHeader icon={Cpu} title="All Transformers" subtitle={`${transformers.length} units monitored across ${kpiData.totalAreas} zones`} iconColor="text-blue-400">
          <div className="flex gap-2">
            <span className="text-xs px-2 py-1 rounded-full border" style={{ background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.2)", color: "#EF4444" }}>
              {critical.length} Critical
            </span>
            <span className="text-xs px-2 py-1 rounded-full border" style={{ background: "rgba(245,158,11,0.1)", borderColor: "rgba(245,158,11,0.2)", color: "#F59E0B" }}>
              {warning.length} Warning
            </span>
          </div>
        </SectionHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800/60">
                {["ID", "Zone", "Voltage (V)", "Current (A)", "Temp (°C)", "Load %", "Power Factor", "Failure Risk", "Health", "Uptime", "Next Maintenance"].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-[11px] text-slate-400 font-semibold uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {transformers.sort((a, b) => b.failureRisk - a.failureRisk).map((t, i) => (
                <tr key={t.id} className={`border-b border-slate-800/30 ${i % 2 === 0 ? "bg-slate-900/20" : ""} hover:bg-slate-800/30 transition-colors`}>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <HealthGauge value={t.failureRisk} size={36} />
                      <span className="text-xs font-bold text-white font-mono">{t.id}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-300">{t.areaName}</td>
                  <td className="py-3 px-3 text-xs text-right font-mono" style={{ color: t.voltage < 220 ? "#EF4444" : t.voltage < 225 ? "#F59E0B" : "#10B981" }}>
                    {t.voltage.toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-xs text-right text-slate-300 font-mono">{t.current.toFixed(1)}</td>
                  <td className="py-3 px-3 text-xs text-right font-mono" style={{ color: t.temperature > 80 ? "#EF4444" : t.temperature > 65 ? "#F59E0B" : "#10B981" }}>
                    {t.temperature.toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-xs text-right">
                    <span className="font-bold" style={{ color: t.loadPercent > 90 ? "#EF4444" : t.loadPercent > 80 ? "#F59E0B" : "#3B82F6" }}>
                      {t.loadPercent}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-right text-slate-300">{t.powerFactor.toFixed(2)}</td>
                  <td className="py-3 px-3 text-xs min-w-[100px]">
                    <RiskBar value={t.failureRisk} showValue />
                  </td>
                  <td className="py-3 px-3"><StatusBadge status={t.healthStatus} size="sm" /></td>
                  <td className="py-3 px-3 text-xs text-right" style={{ color: t.uptime < 95 ? "#EF4444" : t.uptime < 98 ? "#F59E0B" : "#10B981" }}>
                    {t.uptime}%
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-400 whitespace-nowrap">{t.nextMaintenance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </DashLayout>
  );
}
