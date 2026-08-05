"use client";

import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import KpiCard from "@/components/ui/KpiCard";
import StatusBadge from "@/components/ui/StatusBadge";
import RiskBar from "@/components/ui/RiskBar";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell
} from "recharts";
import { Map, Zap, AlertTriangle, Activity, MapPin, Layers, Navigation } from "lucide-react";
import { areaStats, transformers, kpiData, theftByArea } from "@/lib/mockData";

// Simulated geographic grid layout (6 zones in a 3×2 grid)
// Real coords from mockData, but we'll place them visually on a SVG grid
const GRID_W = 680;
const GRID_H = 420;

// Map each zone to a visual position on the SVG canvas
const zonePositions = [
  { id: "A03", x: 120, y: 80  },
  { id: "A01", x: 340, y: 100 },
  { id: "A02", x: 560, y: 130 },
  { id: "A06", x: 100, y: 260 },
  { id: "A04", x: 350, y: 290 },
  { id: "A05", x: 570, y: 280 },
];

// Transformer positions relative to their zone
const transformerPositions = transformers.map((t, i) => {
  const zone = zonePositions.find(z => z.id === t.areaId)!;
  const angle = (i % 5) * 72 * (Math.PI / 180);
  const radius = 38;
  return {
    ...t,
    x: zone.x + Math.cos(angle) * radius,
    y: zone.y + Math.sin(angle) * radius,
  };
});

function riskColor(score: number) {
  return score >= 70 ? "#EF4444" : score >= 40 ? "#F59E0B" : "#10B981";
}

export default function MapPage() {
  return (
    <DashLayout title="Geographic Power Map" subtitle="Interactive zone-level power grid visualization & monitoring">

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KpiCard title="Total Zones" value={kpiData.totalAreas} unit="areas" icon={Map} iconColor="text-blue-400" glowColor="glow-blue" subtitle="Monitored regions" />
        <KpiCard title="Active Sensors" value={kpiData.activeSensors} icon={Navigation} iconColor="text-emerald-400" glowColor="glow-green" subtitle="Smart meters online" />
        <KpiCard title="High Risk Zones" value={areaStats.filter(a => a.theftRisk === "High").length} unit="zones" icon={AlertTriangle} iconColor="text-red-400" glowColor="glow-red" subtitle="Requiring intervention" />
        <KpiCard title="Total Consumers" value={areaStats.reduce((s, a) => s + a.consumers, 0)} icon={Zap} iconColor="text-purple-400" subtitle="Across all zones" />
      </div>

      {/* Map + Side Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* SVG Power Grid Map */}
        <div className="xl:col-span-2 glass-card p-5">
          <SectionHeader icon={Map} title="Power Grid Map" subtitle="Area-wise load, transformer & theft risk overlay" iconColor="text-blue-400">
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 text-xs text-blue-400 bg-blue-400/10 border border-blue-400/20 px-3 py-1.5 rounded-lg hover:bg-blue-400/20 transition-colors">
                <Layers size={12} /> Layers
              </button>
            </div>
          </SectionHeader>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-4 text-xs">
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500" /><span className="text-slate-400">High Risk</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-yellow-500" /><span className="text-slate-400">Medium Risk</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500" /><span className="text-slate-400">Low Risk</span></div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 ring-2 ring-red-500/30" /><span className="text-slate-400">Critical Transformer</span></div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-400 ring-2 ring-yellow-400/30" /><span className="text-slate-400">Warning</span></div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-slate-800/50" style={{ background: "rgba(7,12,22,0.8)" }}>
            <svg width="100%" viewBox={`0 0 ${GRID_W} ${GRID_H}`} style={{ fontFamily: "monospace" }}>
              {/* Grid lines */}
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`h${i}`} x1={0} y1={i * 38} x2={GRID_W} y2={i * 38} stroke="rgba(59,130,246,0.04)" strokeWidth={1} />
              ))}
              {Array.from({ length: 18 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={GRID_H} stroke="rgba(59,130,246,0.04)" strokeWidth={1} />
              ))}

              {/* Connection lines between zones */}
              {[["A01","A02"],["A01","A03"],["A01","A04"],["A02","A05"],["A03","A06"],["A04","A05"],["A04","A06"]].map(([from, to], idx) => {
                const f = zonePositions.find(z => z.id === from)!;
                const t = zonePositions.find(z => z.id === to)!;
                return (
                  <line key={idx} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
                    stroke="rgba(59,130,246,0.18)" strokeWidth={1.5} strokeDasharray="4 4" />
                );
              })}

              {/* Transformer dots */}
              {transformerPositions.map(t => {
                const c = t.healthStatus === "Critical" ? "#EF4444" : t.healthStatus === "Warning" ? "#F59E0B" : "#10B981";
                return (
                  <g key={t.id}>
                    <circle cx={t.x} cy={t.y} r={6} fill={c} opacity={0.25} />
                    <circle cx={t.x} cy={t.y} r={3.5} fill={c} opacity={0.85} />
                  </g>
                );
              })}

              {/* Zone circles */}
              {zonePositions.map(zone => {
                const area = areaStats.find(a => a.id === zone.id)!;
                const color = riskColor(area.theftScore);
                const radius = 36 + (area.consumption / 9120) * 14;
                return (
                  <g key={zone.id}>
                    {/* Pulse ring for high risk */}
                    {area.theftRisk === "High" && (
                      <circle cx={zone.x} cy={zone.y} r={radius + 8} fill="none" stroke={color} strokeWidth={1} opacity={0.2} />
                    )}
                    <circle cx={zone.x} cy={zone.y} r={radius} fill={color} opacity={0.1} stroke={color} strokeWidth={1.5} />
                    <circle cx={zone.x} cy={zone.y} r={6} fill={color} opacity={0.9} />

                    {/* Zone label */}
                    <text x={zone.x} y={zone.y - radius - 10} textAnchor="middle" fill="white" fontSize={11} fontWeight="bold">
                      {area.name.replace("Zone ", "")}
                    </text>
                    <text x={zone.x} y={zone.y - radius - 0} textAnchor="middle" fill="#64748B" fontSize={9}>
                      {(area.consumption / 1000).toFixed(1)}k kWh
                    </text>
                    <text x={zone.x} y={zone.y + radius + 14} textAnchor="middle" fill={color} fontSize={9} fontWeight="bold">
                      Risk: {area.theftScore}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Zone List Panel */}
        <div className="glass-card p-5 flex flex-col">
          <SectionHeader icon={MapPin} title="Zone Directory" subtitle="All monitored areas" iconColor="text-emerald-400" />
          <div className="space-y-3 flex-1 overflow-y-auto">
            {areaStats.map(area => (
              <div key={area.id} className="p-3 rounded-xl border border-slate-800/50 bg-slate-900/40 hover:bg-slate-800/50 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: riskColor(area.theftScore) }} />
                    <span className="text-sm font-bold text-white">{area.name}</span>
                    <span className="text-[10px] text-slate-500">{area.id}</span>
                  </div>
                  <StatusBadge status={area.theftRisk} size="sm" />
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Consumption</span>
                    <span className="text-[11px] font-semibold text-blue-400">{(area.consumption / 1000).toFixed(1)}k kWh</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Consumers</span>
                    <span className="text-[11px] font-semibold text-white">{area.consumers}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Theft Loss</span>
                    <span className="text-[11px] font-semibold text-red-400">{area.totalLoss} kWh</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Transformers</span>
                    <span className="text-[11px] font-semibold text-white">{area.transformers}</span>
                  </div>
                </div>
                <div className="mt-2">
                  <RiskBar value={area.theftScore} showValue={false} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Area Consumption Chart + Transformer Map Table */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* Consumption Bar Chart */}
        <div className="glass-card p-5">
          <SectionHeader icon={Zap} title="Zone Consumption Comparison" subtitle="kWh today by area" iconColor="text-blue-400" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={areaStats.map(a => ({ area: a.name.replace("Zone ", ""), consumption: a.consumption, loss: a.totalLoss }))} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="consumption" name="Consumption (kWh)" radius={[4, 4, 0, 0]}>
                {areaStats.map((area, index) => (
                  <Cell key={`cell-${index}`} fill={riskColor(area.theftScore)} opacity={0.75} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Theft Loss Chart */}
        <div className="glass-card p-5">
          <SectionHeader icon={AlertTriangle} title="Theft Loss by Zone" subtitle="Estimated energy theft (kWh)" iconColor="text-red-400" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={theftByArea.map(a => ({ ...a, zone: `Zone ${a.area.slice(1)}` }))} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="area" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="theftLoss" name="Theft Loss (kWh)" radius={[4, 4, 0, 0]}>
                {theftByArea.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.lossPercent >= 15 ? "#EF4444" : entry.lossPercent >= 10 ? "#F59E0B" : "#10B981"} opacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </DashLayout>
  );
}
