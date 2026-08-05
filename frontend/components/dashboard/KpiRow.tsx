"use client";

import KpiCard from "@/components/ui/KpiCard";
import { Zap, Activity, AlertTriangle, TrendingUp, Shield, Cpu, BarChart3, Leaf } from "lucide-react";
import { kpiData } from "@/lib/mockData";

export default function KpiRow() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-4 mb-6">
      <KpiCard
        title="Total Consumption"
        value={kpiData.totalConsumption}
        unit="kWh"
        icon={Zap}
        iconColor="text-blue-400"
        glowColor="glow-blue"
        change={3.2}
        trend="up"
        changeLabel="vs yesterday"
      />
      <KpiCard
        title="Current Load"
        value={kpiData.currentLoad}
        unit="kW"
        icon={Activity}
        iconColor="text-emerald-400"
        glowColor="glow-green"
        change={-1.8}
        trend="down"
        changeLabel="below peak threshold"
      />
      <KpiCard
        title="Peak Demand"
        value={kpiData.peakDemand}
        unit="kW"
        icon={TrendingUp}
        iconColor="text-yellow-400"
        glowColor="glow-yellow"
        subtitle="Today @ 18:00"
      />
      <KpiCard
        title="Theft Alerts"
        value={kpiData.theftAlerts}
        unit="active"
        icon={AlertTriangle}
        iconColor="text-red-400"
        glowColor="glow-red"
        change={14.3}
        trend="down"
        changeLabel="requiring investigation"
      />
      <KpiCard
        title="Active Transformers"
        value={`${kpiData.activeTransformers}/${kpiData.totalTransformers}`}
        icon={Cpu}
        iconColor="text-purple-400"
        subtitle={`${kpiData.criticalTransformers} critical`}
      />
      <KpiCard
        title="System Efficiency"
        value={kpiData.systemEfficiency}
        unit="%"
        icon={Shield}
        iconColor="text-cyan-400"
        change={0.4}
        trend="up"
        changeLabel="this week"
      />
      <KpiCard
        title="Predicted Peak"
        value={kpiData.predictedPeak}
        unit="kW"
        icon={BarChart3}
        iconColor="text-indigo-400"
        subtitle="AI forecast @ 19:00"
      />
      <KpiCard
        title="CO₂ Saved"
        value={kpiData.co2Saved}
        unit="tonnes"
        icon={Leaf}
        iconColor="text-emerald-400"
        glowColor="glow-green"
        changeLabel="via AI optimisation"
      />
    </div>
  );
}
