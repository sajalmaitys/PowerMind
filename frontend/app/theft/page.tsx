"use client";

import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import KpiCard from "@/components/ui/KpiCard";
import StatusBadge from "@/components/ui/StatusBadge";
import RiskBar from "@/components/ui/RiskBar";
import {
  BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, PieChart, Pie, Legend
} from "recharts";
import {
  ShieldAlert, AlertTriangle, Search, TrendingDown,
  MapPin, Zap, DollarSign, Eye
} from "lucide-react";
import { theftAlerts, theftByArea, areaStats, kpiData } from "@/lib/mockData";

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

// Theft detection model performance
const modelMetrics = [
  { metric: "Precision", value: 94 }, { metric: "Recall", value: 89 },
  { metric: "F1 Score", value: 91 }, { metric: "Accuracy", value: 96 },
  { metric: "AUC-ROC", value: 98 }, { metric: "Specificity", value: 97 },
];

// Risk distribution
const riskDist = [
  { name: "High Risk", value: 5, color: "#EF4444" },
  { name: "Medium Risk", value: 4, color: "#F59E0B" },
  { name: "Low Risk", value: 5, color: "#10B981" },
];

// Daily theft trend
const dailyTheft = [
  { day: "Mon", theft: 42, resolved: 38, loss: 520 },
  { day: "Tue", theft: 38, resolved: 35, loss: 470 },
  { day: "Wed", theft: 51, resolved: 44, loss: 630 },
  { day: "Thu", theft: 47, resolved: 40, loss: 580 },
  { day: "Fri", theft: 55, resolved: 48, loss: 690 },
  { day: "Sat", theft: 49, resolved: 43, loss: 610 },
  { day: "Sun", theft: 44, resolved: 36, loss: 540 },
];

const statusColors: Record<string, string> = { Active: "#EF4444", Investigating: "#F59E0B", Resolved: "#10B981" };

export default function TheftPage() {
  const totalTheftLoss = theftByArea.reduce((s, a) => s + a.theftLoss, 0);
  const avgLossPercent = (theftByArea.reduce((s, a) => s + a.lossPercent, 0) / theftByArea.length).toFixed(1);

  return (
    <DashLayout title="Theft Detection" subtitle="AI-powered electricity theft monitoring & anomaly investigation">

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KpiCard title="Active Alerts" value={kpiData.theftAlerts} unit="cases" icon={ShieldAlert} iconColor="text-red-400" glowColor="glow-red" change={14.3} trend="down" changeLabel="vs last week" />
        <KpiCard title="Estimated Daily Loss" value={kpiData.dailyRevenueLoss} unit="₹" icon={DollarSign} iconColor="text-yellow-400" glowColor="glow-yellow" subtitle="From theft anomalies" />
        <KpiCard title="Total kWh Lost" value={totalTheftLoss} unit="kWh" icon={TrendingDown} iconColor="text-orange-400" subtitle="Across all zones today" />
        <KpiCard title="Avg Loss Rate" value={avgLossPercent} unit="%" icon={AlertTriangle} iconColor="text-red-400" glowColor="glow-red" change={-0.8} trend="down" changeLabel="improving" />
      </div>

      {/* Row 1: Area Loss Bar + Risk Radar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* Zone-wise Theft Loss */}
        <div className="xl:col-span-2 glass-card p-5">
          <SectionHeader icon={ShieldAlert} title="Zone-wise Theft Loss Analysis" subtitle="Transformer output vs meter reading discrepancy (kWh)" iconColor="text-red-400" />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={theftByArea} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="totalOutput" name="Transformer Output (kWh)" fill="#3B82F6" radius={[3, 3, 0, 0]} opacity={0.7} />
              <Bar dataKey="theftLoss" name="Theft Loss (kWh)" fill="#EF4444" radius={[3, 3, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
          {/* Loss % row */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-slate-800/50">
            {theftByArea.map(area => (
              <div key={area.area} className="text-center">
                <p className="text-[10px] text-slate-500 mb-1">{area.area}</p>
                <p className="text-xs font-bold" style={{ color: area.lossPercent >= 15 ? "#EF4444" : area.lossPercent >= 10 ? "#F59E0B" : "#10B981" }}>
                  {area.lossPercent.toFixed(1)}%
                </p>
                <p className="text-[9px] text-slate-600">loss</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detection Model Radar */}
        <div className="glass-card p-5">
          <SectionHeader icon={Eye} title="AI Model Performance" subtitle="Detection accuracy metrics" iconColor="text-purple-400" />
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={modelMetrics}>
              <PolarGrid stroke="rgba(59,130,246,0.15)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748B", fontSize: 10 }} />
              <PolarRadiusAxis domain={[80, 100]} tick={{ fill: "#64748B", fontSize: 9 }} />
              <Radar dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {modelMetrics.map(m => (
              <div key={m.metric} className="flex items-center justify-between px-2 py-1 rounded-lg bg-slate-900/50">
                <span className="text-[10px] text-slate-400">{m.metric}</span>
                <span className="text-xs font-bold text-purple-400">{m.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Daily Trend + Risk Distribution */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* Daily Theft Trend */}
        <div className="xl:col-span-2 glass-card p-5">
          <SectionHeader icon={AlertTriangle} title="Weekly Theft Activity" subtitle="Cases detected, resolved & loss value" iconColor="text-yellow-400" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailyTheft} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="count" orientation="left" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="loss" orientation="right" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
              <Tooltip content={<ChartTooltip />} />
              <Bar yAxisId="count" dataKey="theft" name="Detected" fill="#EF4444" radius={[3, 3, 0, 0]} opacity={0.8} />
              <Bar yAxisId="count" dataKey="resolved" name="Resolved" fill="#10B981" radius={[3, 3, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution Pie */}
        <div className="glass-card p-5">
          <SectionHeader icon={ShieldAlert} title="Risk Distribution" subtitle="Alerts by severity level" iconColor="text-red-400" />
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={riskDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                {riskDist.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Legend formatter={(value) => <span style={{ color: "#94A3B8", fontSize: "11px" }}>{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {riskDist.map(r => (
              <div key={r.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                  <span className="text-xs text-slate-400">{r.name}</span>
                </div>
                <span className="text-xs font-bold text-white">{r.value} cases</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Zone Risk Heatmap */}
      <div className="glass-card p-5 mb-5">
        <SectionHeader icon={MapPin} title="Zone Risk Assessment" subtitle="Comprehensive theft risk analysis by area" iconColor="text-orange-400" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {areaStats.map(area => (
            <div key={area.id} className="p-4 rounded-xl border transition-all hover:scale-[1.01]"
              style={{
                background: area.theftScore >= 70 ? "rgba(239,68,68,0.06)" : area.theftScore >= 40 ? "rgba(245,158,11,0.06)" : "rgba(16,185,129,0.06)",
                borderColor: area.theftScore >= 70 ? "rgba(239,68,68,0.2)" : area.theftScore >= 40 ? "rgba(245,158,11,0.2)" : "rgba(16,185,129,0.2)",
              }}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-bold text-white">{area.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{area.id} • {area.consumers} consumers</p>
                </div>
                <StatusBadge status={area.theftRisk} size="sm" />
              </div>
              <RiskBar value={area.theftScore} label="Risk Score" />
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="text-center p-2 rounded-lg bg-slate-900/40">
                  <p className="text-[10px] text-slate-500">Loss (kWh)</p>
                  <p className="text-xs font-bold text-red-400">{area.totalLoss}</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-900/40">
                  <p className="text-[10px] text-slate-500">Alerts</p>
                  <p className="text-xs font-bold text-yellow-400">{area.activeAlerts}</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-900/40">
                  <p className="text-[10px] text-slate-500">Score</p>
                  <p className="text-xs font-bold" style={{ color: area.theftScore >= 70 ? "#EF4444" : area.theftScore >= 40 ? "#F59E0B" : "#10B981" }}>{area.theftScore}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Full Alert Table */}
      <div className="glass-card p-5">
        <SectionHeader icon={Search} title="Theft Investigation Log" subtitle={`${theftAlerts.length} cases • AI anomaly detection`} iconColor="text-blue-400">
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs rounded-lg bg-red-500/15 text-red-400 border border-red-500/20 hover:bg-red-500/25 transition-colors">High Risk</button>
            <button className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700 transition-colors">All Cases</button>
          </div>
        </SectionHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800/60">
                {["Case ID", "Zone", "Transformer", "Meter ID", "Output (kWh)", "Reading (kWh)", "Loss (kWh)", "Loss %", "Risk", "Consumer", "Status", "Time"].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-[11px] text-slate-400 font-semibold uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {theftAlerts.map((alert, i) => (
                <tr key={alert.id} className={`border-b border-slate-800/30 ${i % 2 === 0 ? "bg-slate-900/20" : ""} hover:bg-slate-800/30 transition-colors`}>
                  <td className="py-3 px-3 text-blue-400 font-semibold text-xs">{alert.id}</td>
                  <td className="py-3 px-3 text-white text-xs">{alert.areaName}</td>
                  <td className="py-3 px-3 text-slate-300 text-xs font-mono">{alert.transformerId}</td>
                  <td className="py-3 px-3 text-slate-400 text-xs font-mono">{alert.meterId}</td>
                  <td className="py-3 px-3 text-slate-300 text-xs text-right">{alert.transformerOutput.toFixed(2)}</td>
                  <td className="py-3 px-3 text-slate-300 text-xs text-right">{alert.meterReading.toFixed(2)}</td>
                  <td className="py-3 px-3 text-right text-xs">
                    <span className="text-red-400 font-bold">{alert.estimatedLoss.toFixed(2)}</span>
                  </td>
                  <td className="py-3 px-3 text-right text-xs">
                    <span style={{ color: alert.lossPercent >= 15 ? "#EF4444" : alert.lossPercent >= 10 ? "#F59E0B" : "#10B981" }} className="font-bold">
                      {alert.lossPercent.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-3"><StatusBadge status={alert.riskLevel} size="sm" /></td>
                  <td className="py-3 px-3 text-xs text-slate-400">{alert.consumerType}</td>
                  <td className="py-3 px-3"><StatusBadge status={alert.status} size="sm" /></td>
                  <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">{new Date(alert.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </DashLayout>
  );
}
