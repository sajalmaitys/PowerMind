"use client";

import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import KpiCard from "@/components/ui/KpiCard";
import LiveIndicator from "@/components/ui/LiveIndicator";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, ComposedChart,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  ReferenceLine, Legend
} from "recharts";
import { TrendingUp, Zap, BarChart3, ThermometerSun, Activity, Cloud } from "lucide-react";
import {
  hourlyDemand, monthlyTrend, seasonalDemand, areaStats, kpiData
} from "@/lib/mockData";

const ChartTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip p-3 rounded-lg">
      <p className="text-xs text-slate-400 mb-2 font-semibold">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>
          {p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value} kW
        </p>
      ))}
    </div>
  );
};

// Weekly demand pattern data
const weeklyPattern = [
  { day: "Mon", demand: 51_200, peak: 8_400, offPeak: 3_200 },
  { day: "Tue", demand: 52_800, peak: 8_620, offPeak: 3_100 },
  { day: "Wed", demand: 53_400, peak: 8_790, offPeak: 3_300 },
  { day: "Thu", demand: 51_900, peak: 8_510, offPeak: 3_050 },
  { day: "Fri", demand: 54_600, peak: 9_020, offPeak: 3_250 },
  { day: "Sat", demand: 49_200, peak: 8_100, offPeak: 3_800 },
  { day: "Sun", demand: 48_720, peak: 7_950, offPeak: 3_600 },
];

// Temperature vs Demand correlation
const tempDemandCorr = [
  { hour: "00:00", temp: 24, demand: 3_820, humidity: 68 },
  { hour: "03:00", temp: 22, demand: 3_120, humidity: 72 },
  { hour: "06:00", temp: 25, demand: 4_820, humidity: 65 },
  { hour: "09:00", temp: 31, demand: 7_120, humidity: 55 },
  { hour: "12:00", temp: 36, demand: 7_920, humidity: 45 },
  { hour: "15:00", temp: 38, demand: 8_050, humidity: 42 },
  { hour: "18:00", temp: 35, demand: 8_450, humidity: 48 },
  { hour: "21:00", temp: 30, demand: 6_200, humidity: 58 },
];

// Area-wise demand
const areaDemand = areaStats.map(a => ({
  area: a.name.replace("Zone ", ""),
  consumption: a.consumption,
  consumers: a.consumers,
  perCapita: Math.round(a.consumption / a.consumers),
}));

export default function DemandPage() {
  return (
    <DashLayout title="Demand Analytics" subtitle="AI-powered electricity demand forecasting & trend analysis">

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KpiCard title="Today's Total" value={kpiData.totalConsumption} unit="kWh" icon={Zap} iconColor="text-blue-400" glowColor="glow-blue" change={3.2} trend="up" changeLabel="vs yesterday" />
        <KpiCard title="Current Load" value={kpiData.currentLoad} unit="kW" icon={Activity} iconColor="text-emerald-400" glowColor="glow-green" change={-1.8} trend="down" changeLabel="below threshold" />
        <KpiCard title="AI Peak Forecast" value={kpiData.predictedPeak} unit="kW" icon={TrendingUp} iconColor="text-yellow-400" glowColor="glow-yellow" subtitle="Expected @ 19:00 today" />
        <KpiCard title="Forecast Accuracy" value={96.4} unit="%" icon={BarChart3} iconColor="text-purple-400" change={1.2} trend="up" changeLabel="model accuracy" />
      </div>

      {/* Row 1: Full 24h Demand Chart */}
      <div className="glass-card p-5 mb-5">
        <SectionHeader icon={TrendingUp} title="24-Hour Demand Forecast" subtitle="Actual vs AI-predicted vs baseline (kW)" iconColor="text-blue-400">
          <LiveIndicator />
        </SectionHeader>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={hourlyDemand}>
            <defs>
              <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
            <XAxis dataKey="hour" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine y={kpiData.peakDemand} stroke="#F59E0B" strokeDasharray="4 4" label={{ value: "Today Peak", fill: "#F59E0B", fontSize: 11 }} />
            <Area type="monotone" dataKey="actual" name="Actual" stroke="#3B82F6" strokeWidth={2.5} fill="url(#gradA)" connectNulls={false} dot={false} />
            <Line type="monotone" dataKey="predicted" name="AI Predicted" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 3" dot={false} connectNulls />
            <Line type="monotone" dataKey="baseline" name="Baseline" stroke="#64748B" strokeWidth={1.5} strokeDasharray="2 4" dot={false} connectNulls />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-5 mt-3 pt-3 border-t border-slate-800/50">
          <div className="flex items-center gap-2"><span className="w-4 h-0.5 bg-blue-400 rounded inline-block" /><span className="text-xs text-slate-400">Actual Load</span></div>
          <div className="flex items-center gap-2"><span className="w-4 h-0.5 bg-purple-400 rounded inline-block" style={{ borderBottom: "2px dashed" }} /><span className="text-xs text-slate-400">AI Predicted</span></div>
          <div className="flex items-center gap-2"><span className="w-4 h-0.5 bg-slate-500 rounded inline-block" /><span className="text-xs text-slate-400">Baseline</span></div>
          <div className="flex items-center gap-2"><span className="w-4 h-0.5 bg-yellow-400 rounded inline-block" style={{ borderBottom: "2px dashed" }} /><span className="text-xs text-slate-400">Peak Threshold</span></div>
        </div>
      </div>

      {/* Row 2: Weekly + Temperature Correlation */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">

        {/* Weekly Pattern */}
        <div className="glass-card p-5">
          <SectionHeader icon={BarChart3} title="Weekly Demand Pattern" subtitle="Daily total consumption (kWh)" iconColor="text-yellow-400" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyPattern} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="peak" name="Peak Load (kW)" fill="#F59E0B" radius={[3, 3, 0, 0]} opacity={0.85} />
              <Bar dataKey="offPeak" name="Off-Peak (kW)" fill="#3B82F6" radius={[3, 3, 0, 0]} opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Temperature Correlation */}
        <div className="glass-card p-5">
          <SectionHeader icon={ThermometerSun} title="Temperature vs Demand" subtitle="Correlation analysis (°C / kW)" iconColor="text-orange-400" />
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={tempDemandCorr}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="hour" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="demand" orientation="left" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <YAxis yAxisId="temp" orientation="right" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}°`} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Area yAxisId="demand" type="monotone" dataKey="demand" name="Demand (kW)" fill="rgba(59,130,246,0.15)" stroke="#3B82F6" strokeWidth={2} dot={false} />
              <Line yAxisId="temp" type="monotone" dataKey="temp" name="Temp (°C)" stroke="#F97316" strokeWidth={2} dot={{ fill: "#F97316", r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Monthly Trend + Seasonal + Area Demand */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* Monthly Trend */}
        <div className="xl:col-span-2 glass-card p-5">
          <SectionHeader icon={TrendingUp} title="Monthly Consumption Trend" subtitle="Actual vs AI forecast (kWh)" iconColor="text-emerald-400" />
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="consumption" name="Actual (kWh)" fill="#3B82F6" radius={[3, 3, 0, 0]} opacity={0.8} />
              <Line type="monotone" dataKey="predicted" name="AI Forecast (kWh)" stroke="#10B981" strokeWidth={2.5} dot={{ fill: "#10B981", r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Seasonal Stats */}
        <div className="glass-card p-5">
          <SectionHeader icon={Cloud} title="Seasonal Demand" subtitle="Avg & peak by season" iconColor="text-cyan-400" />
          <div className="space-y-4 mt-1">
            {seasonalDemand.map(s => (
              <div key={s.season} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">{s.season}</span>
                  <span className="text-[10px] text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full">
                    Theft: {s.theftRate}%
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[10px] text-slate-500">Avg Demand</p>
                    <p className="text-sm font-bold text-blue-400">{(s.avgDemand / 1000).toFixed(0)}k kWh</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Peak Demand</p>
                    <p className="text-sm font-bold text-yellow-400">{(s.peakDemand / 1000).toFixed(0)}k kWh</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Area-wise demand table */}
      <div className="glass-card p-5">
        <SectionHeader icon={Zap} title="Zone-wise Demand Breakdown" subtitle="Per-area consumption & consumer stats" iconColor="text-blue-400" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800/60">
                <th className="text-left py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Zone</th>
                <th className="text-right py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Consumption (kWh)</th>
                <th className="text-right py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Consumers</th>
                <th className="text-right py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Per Capita (kWh)</th>
                <th className="text-right py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Share %</th>
                <th className="py-3 px-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Usage Bar</th>
              </tr>
            </thead>
            <tbody>
              {areaStats.map((area, i) => {
                const totalConsumption = areaStats.reduce((s, a) => s + a.consumption, 0);
                const sharePercent = ((area.consumption / totalConsumption) * 100).toFixed(1);
                return (
                  <tr key={area.id} className={`border-b border-slate-800/30 ${i % 2 === 0 ? "bg-slate-900/20" : ""} hover:bg-slate-800/30 transition-colors`}>
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="text-white font-semibold text-xs">{area.name}</span>
                        <span className="text-[10px] text-slate-500">{area.id}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-blue-400 font-semibold text-xs">{area.consumption.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-slate-300 text-xs">{area.consumers}</td>
                    <td className="py-3 px-4 text-right text-slate-300 text-xs">{Math.round(area.consumption / area.consumers)}</td>
                    <td className="py-3 px-4 text-right text-yellow-400 font-semibold text-xs">{sharePercent}%</td>
                    <td className="py-3 px-4 min-w-[120px]">
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500/70" style={{ width: `${sharePercent}%`, transition: "width 0.7s ease" }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </DashLayout>
  );
}
