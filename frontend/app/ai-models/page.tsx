"use client";

import DashLayout from "@/components/layout/DashLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import KpiCard from "@/components/ui/KpiCard";
import RiskBar from "@/components/ui/RiskBar";
import {
  LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid, Cell, ComposedChart, Area
} from "recharts";
import { Brain, TrendingUp, ShieldAlert, Activity, Cpu, CheckCircle, Clock, BarChart3 } from "lucide-react";

// Model Definitions
const models = [
  {
    id: "demand-rf",
    name: "Random Forest Regressor",
    task: "Demand Forecasting",
    type: "Regression",
    color: "#3B82F6",
    icon: TrendingUp,
    accuracy: 96.4,
    rmse: 142,
    mae: 98,
    r2: 0.961,
    features: ["Hour", "Day of Week", "Temperature", "Season", "Consumer Type", "Holiday"],
    status: "Production",
    lastTrained: "2025-07-20",
    predictions: 48_200,
    description: "Ensemble of 200 decision trees trained on 50,000 smart meter records. Captures non-linear demand patterns across seasons and peak hours.",
    metrics: [
      { metric: "Precision", value: 95 }, { metric: "Recall", value: 94 },
      { metric: "R² Score", value: 96 }, { metric: "Accuracy", value: 96 },
      { metric: "Stability", value: 92 }, { metric: "Speed", value: 88 },
    ],
  },
  {
    id: "theft-iso",
    name: "Isolation Forest",
    task: "Theft Detection",
    type: "Anomaly Detection",
    color: "#EF4444",
    icon: ShieldAlert,
    accuracy: 94.2,
    rmse: null,
    mae: null,
    r2: null,
    features: ["Transformer Output", "Meter Reading", "Loss %", "Consumer Type", "Time of Day", "Area ID"],
    status: "Production",
    lastTrained: "2025-07-18",
    predictions: 12_600,
    description: "Unsupervised anomaly detection isolating outlier consumption patterns. Flags when meter readings deviate significantly from transformer output.",
    metrics: [
      { metric: "Precision", value: 94 }, { metric: "Recall", value: 89 },
      { metric: "F1 Score", value: 91 }, { metric: "AUC-ROC", value: 98 },
      { metric: "Specificity", value: 97 }, { metric: "Speed", value: 95 },
    ],
  },
  {
    id: "transformer-rf",
    name: "Random Forest Classifier",
    task: "Transformer Health",
    type: "Classification",
    color: "#F59E0B",
    icon: Activity,
    accuracy: 92.8,
    rmse: null,
    mae: null,
    r2: null,
    features: ["Temperature", "Voltage", "Current", "Load %", "Power Factor", "Age (days)"],
    status: "Production",
    lastTrained: "2025-07-15",
    predictions: 8_900,
    description: "3-class classifier predicting Healthy/Warning/Critical transformer states. Uses thermal and electrical parameters for early failure detection.",
    metrics: [
      { metric: "Precision", value: 93 }, { metric: "Recall", value: 91 },
      { metric: "F1 Score", value: 92 }, { metric: "AUC-ROC", value: 96 },
      { metric: "Specificity", value: 94 }, { metric: "Speed", value: 90 },
    ],
  },
  {
    id: "linreg",
    name: "Linear Regression",
    task: "Demand Baseline",
    type: "Regression",
    color: "#8B5CF6",
    icon: TrendingUp,
    accuracy: 88.5,
    rmse: 312,
    mae: 221,
    r2: 0.882,
    features: ["Hour", "Temperature", "Day of Week"],
    status: "Staging",
    lastTrained: "2025-07-10",
    predictions: 0,
    description: "Simple linear baseline model for comparison. Used to benchmark Random Forest improvements and for interpretability analysis.",
    metrics: [
      { metric: "Precision", value: 88 }, { metric: "Recall", value: 86 },
      { metric: "R² Score", value: 88 }, { metric: "Accuracy", value: 88 },
      { metric: "Stability", value: 95 }, { metric: "Speed", value: 99 },
    ],
  },
];

// Training loss history (simulated)
const trainingHistory = Array.from({ length: 20 }, (_, i) => ({
  epoch: i + 1,
  demand_rf: Math.max(0.04, 0.85 - i * 0.04 + Math.random() * 0.02),
  theft_iso: Math.max(0.06, 0.78 - i * 0.035 + Math.random() * 0.025),
  transformer_rf: Math.max(0.07, 0.82 - i * 0.038 + Math.random() * 0.02),
}));

// Confusion matrix for theft detection (simplified)
const confusionData = [
  { label: "True Negative", value: 9420, color: "#10B981" },
  { label: "False Positive", value: 312, color: "#F59E0B" },
  { label: "False Negative", value: 148, color: "#EF4444" },
  { label: "True Positive", value: 2120, color: "#3B82F6" },
];

// Feature importance for demand forecasting
const featureImportance = [
  { feature: "Hour of Day", importance: 32, color: "#3B82F6" },
  { feature: "Temperature", importance: 24, color: "#F97316" },
  { feature: "Day of Week", importance: 18, color: "#8B5CF6" },
  { feature: "Season", importance: 14, color: "#10B981" },
  { feature: "Consumer Type", importance: 8, color: "#F59E0B" },
  { feature: "Holiday", importance: 4, color: "#EC4899" },
];

// Model comparison
const modelComparison = [
  { model: "RF Regressor", accuracy: 96.4, speed: 88, memory: 72 },
  { model: "Iso Forest", accuracy: 94.2, speed: 95, memory: 45 },
  { model: "RF Classifier", accuracy: 92.8, speed: 90, memory: 68 },
  { model: "Lin Regression", accuracy: 88.5, speed: 99, memory: 12 },
];

const ChartTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip p-3 rounded-lg">
      <p className="text-xs text-slate-400 mb-2 font-semibold">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>{p.name}: {typeof p.value === "number" ? p.value.toFixed(3) : p.value}</p>
      ))}
    </div>
  );
};

const statusCfg: Record<string, { color: string; bg: string; border: string }> = {
  Production: { color: "#10B981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)" },
  Staging: { color: "#F59E0B", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
  Retired: { color: "#EF4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)" },
};

export default function AIModelsPage() {
  const productionModels = models.filter(m => m.status === "Production");
  const totalPredictions = models.reduce((s, m) => s + m.predictions, 0);

  return (
    <DashLayout title="AI Models" subtitle="Machine learning models powering Smart Grid AI — performance & diagnostics">

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KpiCard title="Active Models" value={productionModels.length} unit="in production" icon={Brain} iconColor="text-purple-400" subtitle="Live inference" />
        <KpiCard title="Total Predictions" value={totalPredictions} icon={BarChart3} iconColor="text-blue-400" glowColor="glow-blue" changeLabel="last 24h" />
        <KpiCard title="Avg Accuracy" value={(models.filter(m => m.status === "Production").reduce((s, m) => s + m.accuracy, 0) / productionModels.length).toFixed(1)} unit="%" icon={CheckCircle} iconColor="text-emerald-400" glowColor="glow-green" change={0.8} trend="up" changeLabel="vs last week" />
        <KpiCard title="Last Retrain" value="6" unit="days ago" icon={Clock} iconColor="text-yellow-400" subtitle="All models up-to-date" />
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {models.map(model => (
          <div key={model.id} className="glass-card glass-card-hover p-5" style={{ borderColor: `${model.color}25` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${model.color}18` }}>
                <model.icon size={20} style={{ color: model.color }} />
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full border"
                style={statusCfg[model.status]}>
                {model.status}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white mb-0.5">{model.name}</h3>
            <p className="text-[10px] text-slate-400 mb-3">{model.task} • {model.type}</p>

            <div className="space-y-2 mb-3">
              <RiskBar value={model.accuracy} label="Accuracy" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              {model.r2 !== null ? (
                <>
                  <div className="p-2 rounded-lg bg-slate-900/50">
                    <p className="text-[9px] text-slate-500">R² Score</p>
                    <p className="text-xs font-bold" style={{ color: model.color }}>{model.r2}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/50">
                    <p className="text-[9px] text-slate-500">RMSE</p>
                    <p className="text-xs font-bold text-slate-300">{model.rmse}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-2 rounded-lg bg-slate-900/50">
                    <p className="text-[9px] text-slate-500">Accuracy</p>
                    <p className="text-xs font-bold" style={{ color: model.color }}>{model.accuracy}%</p>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/50">
                    <p className="text-[9px] text-slate-500">Predictions</p>
                    <p className="text-xs font-bold text-slate-300">{model.predictions.toLocaleString()}</p>
                  </div>
                </>
              )}
            </div>

            <p className="text-[10px] text-slate-500 mt-3 leading-relaxed line-clamp-2">{model.description}</p>

            <div className="mt-3 pt-3 border-t border-slate-800/50">
              <p className="text-[9px] text-slate-500 mb-1.5">Features used:</p>
              <div className="flex flex-wrap gap-1">
                {model.features.slice(0, 3).map(f => (
                  <span key={f} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">{f}</span>
                ))}
                {model.features.length > 3 && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500">+{model.features.length - 3} more</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: Training History + Feature Importance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">

        {/* Training Loss Convergence */}
        <div className="glass-card p-5">
          <SectionHeader icon={Brain} title="Training Loss Convergence" subtitle="Validation loss across training epochs" iconColor="text-purple-400" />
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trainingHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="epoch" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: "Epoch", position: "insideBottomRight", fill: "#64748B", fontSize: 10 }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => v.toFixed(2)} />
              <Tooltip content={<ChartTooltip />} />
              <Line dataKey="demand_rf" name="RF Regressor" stroke="#3B82F6" strokeWidth={2} dot={false} />
              <Line dataKey="theft_iso" name="Iso Forest" stroke="#EF4444" strokeWidth={2} dot={false} />
              <Line dataKey="transformer_rf" name="RF Classifier" stroke="#F59E0B" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Feature Importance */}
        <div className="glass-card p-5">
          <SectionHeader icon={BarChart3} title="Feature Importance" subtitle="RF Regressor — Demand Forecasting model" iconColor="text-blue-400" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={featureImportance} layout="vertical" barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis type="number" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="feature" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ background: "rgba(15,26,46,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="importance" name="Importance %" radius={[0, 4, 4, 0]}>
                {featureImportance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Radar Comparison + Confusion Matrix + Model Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* Radar: Model Metrics */}
        <div className="glass-card p-5">
          <SectionHeader icon={Brain} title="RF Regressor Metrics" subtitle="Multi-axis performance radar" iconColor="text-blue-400" />
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={models[0].metrics}>
              <PolarGrid stroke="rgba(59,130,246,0.15)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748B", fontSize: 10 }} />
              <PolarRadiusAxis domain={[80, 100]} tick={false} />
              <Radar dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} strokeWidth={2} name="RF Regressor" />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Confusion Matrix */}
        <div className="glass-card p-5">
          <SectionHeader icon={ShieldAlert} title="Theft Detection Matrix" subtitle="Isolation Forest classification results" iconColor="text-red-400" />
          <div className="grid grid-cols-2 gap-3 mt-3">
            {confusionData.map(d => (
              <div key={d.label} className="p-4 rounded-xl text-center border"
                style={{ background: `${d.color}08`, borderColor: `${d.color}25` }}>
                <p className="text-2xl font-bold" style={{ color: d.color }}>{d.value.toLocaleString()}</p>
                <p className="text-xs text-slate-400 mt-1">{d.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Precision</span>
              <span className="font-bold text-white">94.0%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Recall</span>
              <span className="font-bold text-white">89.0%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">F1 Score</span>
              <span className="font-bold text-white">91.4%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">AUC-ROC</span>
              <span className="font-bold text-emerald-400">98.0%</span>
            </div>
          </div>
        </div>

        {/* Model Comparison */}
        <div className="glass-card p-5">
          <SectionHeader icon={Cpu} title="Model Comparison" subtitle="Accuracy vs speed vs memory" iconColor="text-yellow-400" />
          <div className="space-y-4 mt-1">
            {modelComparison.map(m => (
              <div key={m.model} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <p className="text-xs font-semibold text-white mb-2">{m.model}</p>
                <div className="space-y-1.5">
                  <RiskBar value={m.accuracy} label="Accuracy" />
                  <div className="w-full">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-slate-400">Speed</span>
                      <span className="text-xs font-bold text-blue-400">{m.speed}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-blue-500/70" style={{ width: `${m.speed}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model Details Table */}
      <div className="glass-card p-5">
        <SectionHeader icon={Brain} title="Model Registry" subtitle="All models — training details & deployment status" iconColor="text-purple-400" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800/60">
                {["Model Name", "Task", "Type", "Accuracy", "Features", "Status", "Last Trained", "Daily Predictions"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-[11px] text-slate-400 font-semibold uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {models.map((model, i) => (
                <tr key={model.id} className={`border-b border-slate-800/30 ${i % 2 === 0 ? "bg-slate-900/20" : ""} hover:bg-slate-800/30 transition-colors`}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${model.color}18` }}>
                        <model.icon size={12} style={{ color: model.color }} />
                      </div>
                      <span className="text-xs font-semibold text-white">{model.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-300">{model.task}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{model.type}</td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-bold" style={{ color: model.color }}>{model.accuracy}%</span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">{model.features.length} features</td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border" style={statusCfg[model.status]}>
                      {model.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">{model.lastTrained}</td>
                  <td className="py-3 px-4 text-xs font-semibold text-white">{model.predictions.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </DashLayout>
  );
}
