// Smart Power Grid AI - Mock Data Layer
// Based on real dataset schema from smart_power_grid_ai_dataset_50000_mongodb.json

export type WeatherCondition = "Clear" | "Cloudy" | "Rainy" | "Stormy" | "Humid";
export type Season = "Summer" | "Winter" | "Monsoon";
export type ConsumerType = "Residential" | "Commercial" | "Industrial";
export type TransformerHealthStatus = "Healthy" | "Warning" | "Critical";
export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
export type RiskLevel = "Low" | "Medium" | "High";

export interface PowerRecord {
  Timestamp: string;
  "Area ID": string;
  "Transformer ID": string;
  "Smart Meter ID": string;
  "Voltage (V)": number;
  "Current (A)": number;
  "Power Consumption (kW)": number;
  "Energy Consumption (kWh)": number;
  "Frequency (Hz)": number;
  "Power Factor": number;
  "Transformer Temperature (°C)": number;
  "Ambient Temperature (°C)": number;
  "Humidity (%)": number;
  "Weather Condition": WeatherCondition;
  "Day of Week": DayOfWeek;
  Season: Season;
  "Peak Hour (Yes/No)": "Yes" | "No";
  "Consumer Type": ConsumerType;
  "Transformer Output (kWh)": number;
  "Total Consumer Meter Reading (kWh)": number;
  "Technical Loss (kWh)": number;
  "Estimated Theft Loss (kWh)": number;
  "Theft Flag (0/1)": 0 | 1;
  "Transformer Health Status": TransformerHealthStatus;
  "Failure Risk (%)": number;
}

// ─── KPI Summary ───────────────────────────────────────────────────────────────
export const kpiData = {
  totalConsumption: 48_720,        // kWh today
  activeTransformers: 28,
  totalTransformers: 30,
  peakDemand: 8_450,               // kW
  currentLoad: 6_320,              // kW
  predictedPeak: 9_100,            // kW at 7 PM
  theftAlerts: 14,
  criticalTransformers: 3,
  warningTransformers: 6,
  systemEfficiency: 94.2,          // %
  totalAreas: 6,
  activeSensors: 450,
  dailyRevenueLoss: 12_450,        // $ from theft
  co2Saved: 18.4,                  // tonnes
};

// ─── Areas ─────────────────────────────────────────────────────────────────────
export const areas = ["A01", "A02", "A03", "A04", "A05", "A06"];

export interface AreaStats {
  id: string;
  name: string;
  consumption: number;
  theftRisk: RiskLevel;
  theftScore: number;
  transformers: number;
  activeAlerts: number;
  consumers: number;
  lat: number;
  lng: number;
  avgVoltage: number;
  totalLoss: number;
}

export const areaStats: AreaStats[] = [
  { id: "A01", name: "Zone Alpha",    consumption: 8_420, theftRisk: "High",   theftScore: 78, transformers: 5, activeAlerts: 4, consumers: 380, lat: 28.62, lng: 77.21, avgVoltage: 228.5, totalLoss: 142 },
  { id: "A02", name: "Zone Beta",     consumption: 7_890, theftRisk: "Low",    theftScore: 18, transformers: 5, activeAlerts: 1, consumers: 340, lat: 28.65, lng: 77.25, avgVoltage: 231.2, totalLoss:  62 },
  { id: "A03", name: "Zone Gamma",    consumption: 9_120, theftRisk: "Medium", theftScore: 45, transformers: 5, activeAlerts: 3, consumers: 420, lat: 28.59, lng: 77.18, avgVoltage: 226.8, totalLoss:  98 },
  { id: "A04", name: "Zone Delta",    consumption: 7_340, theftRisk: "Low",    theftScore: 12, transformers: 5, activeAlerts: 1, consumers: 310, lat: 28.68, lng: 77.22, avgVoltage: 229.4, totalLoss:  48 },
  { id: "A05", name: "Zone Epsilon",  consumption: 8_760, theftRisk: "High",   theftScore: 82, transformers: 5, activeAlerts: 4, consumers: 390, lat: 28.56, lng: 77.29, avgVoltage: 225.7, totalLoss: 168 },
  { id: "A06", name: "Zone Zeta",     consumption: 7_190, theftRisk: "Medium", theftScore: 51, transformers: 5, activeAlerts: 2, consumers: 360, lat: 28.72, lng: 77.15, avgVoltage: 230.1, totalLoss: 110 },
];

// ─── Hourly Demand (today) ─────────────────────────────────────────────────────
export interface HourlyDemand {
  hour: string;
  actual: number;
  predicted: number;
  baseline: number;
}

export const hourlyDemand: HourlyDemand[] = [
  { hour: "00:00", actual: 3_820, predicted: 3_900, baseline: 3_600 },
  { hour: "01:00", actual: 3_410, predicted: 3_500, baseline: 3_200 },
  { hour: "02:00", actual: 3_120, predicted: 3_200, baseline: 3_000 },
  { hour: "03:00", actual: 2_980, predicted: 3_100, baseline: 2_900 },
  { hour: "04:00", actual: 3_050, predicted: 3_150, baseline: 2_950 },
  { hour: "05:00", actual: 3_680, predicted: 3_700, baseline: 3_400 },
  { hour: "06:00", actual: 4_820, predicted: 4_900, baseline: 4_500 },
  { hour: "07:00", actual: 5_940, predicted: 6_000, baseline: 5_600 },
  { hour: "08:00", actual: 6_780, predicted: 6_850, baseline: 6_400 },
  { hour: "09:00", actual: 7_120, predicted: 7_200, baseline: 6_800 },
  { hour: "10:00", actual: 7_380, predicted: 7_400, baseline: 7_000 },
  { hour: "11:00", actual: 7_620, predicted: 7_700, baseline: 7_200 },
  { hour: "12:00", actual: 7_920, predicted: 8_000, baseline: 7_500 },
  { hour: "13:00", actual: 8_140, predicted: 8_200, baseline: 7_800 },
  { hour: "14:00", actual: 8_050, predicted: 8_100, baseline: 7_700 },
  { hour: "15:00", actual: 7_840, predicted: 7_900, baseline: 7_500 },
  { hour: "16:00", actual: 7_980, predicted: 8_050, baseline: 7_600 },
  { hour: "17:00", actual: 8_320, predicted: 8_400, baseline: 7_900 },
  { hour: "18:00", actual: 8_450, predicted: 8_500, baseline: 8_000 },
  { hour: "19:00", actual: null as unknown as number, predicted: 9_100, baseline: 8_600 },
  { hour: "20:00", actual: null as unknown as number, predicted: 8_800, baseline: 8_300 },
  { hour: "21:00", actual: null as unknown as number, predicted: 8_200, baseline: 7_800 },
  { hour: "22:00", actual: null as unknown as number, predicted: 7_100, baseline: 6_700 },
  { hour: "23:00", actual: null as unknown as number, predicted: 5_800, baseline: 5_400 },
];

// ─── Monthly Trend ─────────────────────────────────────────────────────────────
export const monthlyTrend = [
  { month: "Jan", consumption: 42_100, theft: 820, predicted: 43_200 },
  { month: "Feb", consumption: 39_800, theft: 740, predicted: 40_600 },
  { month: "Mar", consumption: 44_500, theft: 910, predicted: 45_100 },
  { month: "Apr", consumption: 47_200, theft: 980, predicted: 47_800 },
  { month: "May", consumption: 51_400, theft: 1_120, predicted: 51_900 },
  { month: "Jun", consumption: 55_800, theft: 1_280, predicted: 56_400 },
  { month: "Jul", consumption: 58_200, theft: 1_340, predicted: 58_800 },
];

// ─── Transformers ──────────────────────────────────────────────────────────────
export interface TransformerData {
  id: string;
  areaId: string;
  areaName: string;
  voltage: number;
  current: number;
  temperature: number;
  loadPercent: number;
  healthStatus: TransformerHealthStatus;
  failureRisk: number;
  powerFactor: number;
  lastMaintenance: string;
  nextMaintenance: string;
  uptime: number;
}

export const transformers: TransformerData[] = [
  { id: "A01-T01", areaId: "A01", areaName: "Zone Alpha",   voltage: 228.5, current: 42.3,  temperature: 44.2, loadPercent: 72, healthStatus: "Healthy",  failureRisk: 12.4, powerFactor: 0.94, lastMaintenance: "2025-05-15", nextMaintenance: "2025-11-15", uptime: 99.2 },
  { id: "A01-T02", areaId: "A01", areaName: "Zone Alpha",   voltage: 231.2, current: 38.7,  temperature: 38.6, loadPercent: 65, healthStatus: "Healthy",  failureRisk:  8.1, powerFactor: 0.97, lastMaintenance: "2025-06-01", nextMaintenance: "2025-12-01", uptime: 99.8 },
  { id: "A01-T03", areaId: "A01", areaName: "Zone Alpha",   voltage: 224.8, current: 78.5,  temperature: 71.4, loadPercent: 89, healthStatus: "Warning",  failureRisk: 54.2, powerFactor: 0.91, lastMaintenance: "2025-03-10", nextMaintenance: "2025-09-10", uptime: 97.4 },
  { id: "A01-T04", areaId: "A01", areaName: "Zone Alpha",   voltage: 218.9, current: 91.2,  temperature: 84.7, loadPercent: 96, healthStatus: "Critical", failureRisk: 89.6, powerFactor: 0.88, lastMaintenance: "2025-01-20", nextMaintenance: "2025-07-20", uptime: 92.1 },
  { id: "A01-T05", areaId: "A01", areaName: "Zone Alpha",   voltage: 233.4, current: 35.1,  temperature: 36.8, loadPercent: 58, healthStatus: "Healthy",  failureRisk:  6.8, powerFactor: 0.96, lastMaintenance: "2025-06-10", nextMaintenance: "2025-12-10", uptime: 99.9 },
  { id: "A02-T01", areaId: "A02", areaName: "Zone Beta",    voltage: 229.6, current: 44.8,  temperature: 42.1, loadPercent: 68, healthStatus: "Healthy",  failureRisk: 11.2, powerFactor: 0.95, lastMaintenance: "2025-05-22", nextMaintenance: "2025-11-22", uptime: 99.5 },
  { id: "A02-T02", areaId: "A02", areaName: "Zone Beta",    voltage: 234.2, current: 29.4,  temperature: 34.5, loadPercent: 48, healthStatus: "Healthy",  failureRisk:  4.9, powerFactor: 0.98, lastMaintenance: "2025-06-05", nextMaintenance: "2025-12-05", uptime: 99.9 },
  { id: "A02-T03", areaId: "A02", areaName: "Zone Beta",    voltage: 226.7, current: 56.2,  temperature: 52.8, loadPercent: 78, healthStatus: "Healthy",  failureRisk: 21.3, powerFactor: 0.93, lastMaintenance: "2025-04-18", nextMaintenance: "2025-10-18", uptime: 98.8 },
  { id: "A03-T01", areaId: "A03", areaName: "Zone Gamma",   voltage: 222.4, current: 67.9,  temperature: 61.3, loadPercent: 84, healthStatus: "Warning",  failureRisk: 48.7, powerFactor: 0.92, lastMaintenance: "2025-03-25", nextMaintenance: "2025-09-25", uptime: 96.8 },
  { id: "A04-T04", areaId: "A04", areaName: "Zone Delta",   voltage: 227.8, current: 48.6,  temperature: 46.9, loadPercent: 74, healthStatus: "Healthy",  failureRisk: 14.6, powerFactor: 0.94, lastMaintenance: "2025-05-08", nextMaintenance: "2025-11-08", uptime: 98.9 },
  { id: "A05-T03", areaId: "A05", areaName: "Zone Epsilon", voltage: 215.2, current: 88.4,  temperature: 78.5, loadPercent: 93, healthStatus: "Critical", failureRisk: 76.4, powerFactor: 0.89, lastMaintenance: "2025-02-14", nextMaintenance: "2025-08-14", uptime: 93.5 },
  { id: "A06-T02", areaId: "A06", areaName: "Zone Zeta",    voltage: 230.9, current: 51.7,  temperature: 49.4, loadPercent: 76, healthStatus: "Healthy",  failureRisk: 18.9, powerFactor: 0.96, lastMaintenance: "2025-05-30", nextMaintenance: "2025-11-30", uptime: 99.1 },
];

// ─── Theft Alerts ─────────────────────────────────────────────────────────────
export interface TheftAlert {
  id: string;
  areaId: string;
  areaName: string;
  transformerId: string;
  meterId: string;
  timestamp: string;
  transformerOutput: number;
  meterReading: number;
  estimatedLoss: number;
  lossPercent: number;
  riskLevel: RiskLevel;
  riskScore: number;
  consumerType: ConsumerType;
  status: "Active" | "Investigating" | "Resolved";
}

export const theftAlerts: TheftAlert[] = [
  { id: "TH-001", areaId: "A01", areaName: "Zone Alpha",   transformerId: "A01-T04", meterId: "A01-T04-M023", timestamp: "2025-07-26T14:30:00", transformerOutput: 4.22, meterReading: 3.26, estimatedLoss: 0.80, lossPercent: 23.1, riskLevel: "High",   riskScore: 87, consumerType: "Industrial",   status: "Active" },
  { id: "TH-002", areaId: "A05", areaName: "Zone Epsilon", transformerId: "A05-T03", meterId: "A05-T03-M072", timestamp: "2025-07-26T12:45:00", transformerOutput: 3.34, meterReading: 2.61, estimatedLoss: 0.62, lossPercent: 18.6, riskLevel: "High",   riskScore: 82, consumerType: "Residential",  status: "Investigating" },
  { id: "TH-003", areaId: "A06", areaName: "Zone Zeta",    transformerId: "A06-T03", meterId: "A06-T03-M055", timestamp: "2025-07-26T09:15:00", transformerOutput: 2.89, meterReading: 2.41, estimatedLoss: 0.39, lossPercent: 13.5, riskLevel: "Medium", riskScore: 56, consumerType: "Commercial",   status: "Active" },
  { id: "TH-004", areaId: "A03", areaName: "Zone Gamma",   transformerId: "A03-T02", meterId: "A03-T02-M041", timestamp: "2025-07-25T22:00:00", transformerOutput: 1.90, meterReading: 1.61, estimatedLoss: 0.21, lossPercent: 11.1, riskLevel: "Medium", riskScore: 44, consumerType: "Residential",  status: "Investigating" },
  { id: "TH-005", areaId: "A01", areaName: "Zone Alpha",   transformerId: "A01-T03", meterId: "A01-T03-M030", timestamp: "2025-07-25T18:30:00", transformerOutput: 3.21, meterReading: 2.49, estimatedLoss: 0.63, lossPercent: 19.6, riskLevel: "High",   riskScore: 79, consumerType: "Commercial",   status: "Active" },
  { id: "TH-006", areaId: "A05", areaName: "Zone Epsilon", transformerId: "A05-T01", meterId: "A05-T01-M017", timestamp: "2025-07-25T14:00:00", transformerOutput: 2.14, meterReading: 1.89, estimatedLoss: 0.18, lossPercent:  8.4, riskLevel: "Low",    riskScore: 22, consumerType: "Residential",  status: "Resolved" },
  { id: "TH-007", areaId: "A02", areaName: "Zone Beta",    transformerId: "A02-T04", meterId: "A02-T04-M008", timestamp: "2025-07-24T10:30:00", transformerOutput: 2.76, meterReading: 2.24, estimatedLoss: 0.43, lossPercent: 15.6, riskLevel: "Medium", riskScore: 61, consumerType: "Industrial",   status: "Investigating" },
  { id: "TH-008", areaId: "A04", areaName: "Zone Delta",   transformerId: "A04-T02", meterId: "A04-T02-M051", timestamp: "2025-07-24T07:45:00", transformerOutput: 1.58, meterReading: 1.31, estimatedLoss: 0.19, lossPercent: 12.0, riskLevel: "Low",    riskScore: 31, consumerType: "Residential",  status: "Resolved" },
];

// ─── Theft by Area ─────────────────────────────────────────────────────────────
export const theftByArea = [
  { area: "A01", theftLoss: 142, totalOutput: 840, lossPercent: 16.9 },
  { area: "A02", theftLoss:  62, totalOutput: 790, lossPercent:  7.8 },
  { area: "A03", theftLoss:  98, totalOutput: 910, lossPercent: 10.8 },
  { area: "A04", theftLoss:  48, totalOutput: 730, lossPercent:  6.6 },
  { area: "A05", theftLoss: 168, totalOutput: 880, lossPercent: 19.1 },
  { area: "A06", theftLoss: 110, totalOutput: 720, lossPercent: 15.3 },
];

// ─── Transformer Temperature History ─────────────────────────────────────────
export const tempHistory = [
  { time: "00:00", A01_T04: 76, A05_T03: 71, A01_T03: 58, normal_high: 65, critical: 80 },
  { time: "02:00", A01_T04: 74, A05_T03: 69, A01_T03: 56, normal_high: 65, critical: 80 },
  { time: "04:00", A01_T04: 72, A05_T03: 67, A01_T03: 54, normal_high: 65, critical: 80 },
  { time: "06:00", A01_T04: 75, A05_T03: 70, A01_T03: 57, normal_high: 65, critical: 80 },
  { time: "08:00", A01_T04: 79, A05_T03: 74, A01_T03: 61, normal_high: 65, critical: 80 },
  { time: "10:00", A01_T04: 83, A05_T03: 77, A01_T03: 65, normal_high: 65, critical: 80 },
  { time: "12:00", A01_T04: 86, A05_T03: 80, A01_T03: 68, normal_high: 65, critical: 80 },
  { time: "14:00", A01_T04: 85, A05_T03: 79, A01_T03: 70, normal_high: 65, critical: 80 },
  { time: "16:00", A01_T04: 87, A05_T03: 78, A01_T03: 72, normal_high: 65, critical: 80 },
  { time: "18:00", A01_T04: 89, A05_T03: 82, A01_T03: 74, normal_high: 65, critical: 80 },
];

// ─── AI Insights Feed ─────────────────────────────────────────────────────────
export interface AIInsight {
  id: string;
  type: "warning" | "info" | "danger" | "success";
  title: string;
  description: string;
  area?: string;
  transformer?: string;
  confidence: number;
  timestamp: string;
  actionRequired: boolean;
}

export const aiInsights: AIInsight[] = [
  { id: "AI-001", type: "danger",  title: "Critical Failure Risk", description: "Transformer A01-T04 predicted to fail within 48 hours. Temp: 84.7°C, Load: 96%. Immediate maintenance required.", area: "A01", transformer: "A01-T04", confidence: 89, timestamp: "2m ago",  actionRequired: true },
  { id: "AI-002", type: "warning", title: "Peak Demand Alert",     description: "AI forecasts peak demand of 9,100 kW at 7 PM today (+7.7% above normal). Pre-emptive load balancing recommended.", confidence: 92, timestamp: "8m ago",  actionRequired: true },
  { id: "AI-003", type: "danger",  title: "Theft Cluster Detected",description: "Anomaly detection flagged 3 suspicious meters in Zone A05. Estimated daily loss: ₹12,450. Investigation advised.", area: "A05", confidence: 78, timestamp: "15m ago", actionRequired: true },
  { id: "AI-004", type: "warning", title: "Transformer Overload",  description: "A05-T03 operating at 93% capacity. Load shedding or redistribution needed to prevent thermal damage.", area: "A05", transformer: "A05-T03", confidence: 85, timestamp: "22m ago", actionRequired: true },
  { id: "AI-005", type: "info",    title: "Demand Forecast Updated","description": "Tomorrow's peak demand revised to 8,600 kW (Monday+Summer pattern). Schedule maintenance windows accordingly.", confidence: 88, timestamp: "35m ago", actionRequired: false },
  { id: "AI-006", type: "success", title: "Efficiency Improved",   description: "Zone A02 achieved 98.2% efficiency this week, lowest theft loss at 7.8%. AI-optimized distribution working well.", area: "A02", confidence: 96, timestamp: "1h ago",  actionRequired: false },
];

// ─── Consumer Mix ─────────────────────────────────────────────────────────────
export const consumerMix = [
  { name: "Residential", value: 58, color: "#3B82F6" },
  { name: "Commercial",  value: 26, color: "#10B981" },
  { name: "Industrial",  value: 16, color: "#F59E0B" },
];

// ─── Season Demand ─────────────────────────────────────────────────────────────
export const seasonalDemand = [
  { season: "Winter", avgDemand: 42_000, peakDemand: 51_000, theftRate: 8.2 },
  { season: "Summer", avgDemand: 54_000, peakDemand: 68_000, theftRate: 11.4 },
  { season: "Monsoon", avgDemand: 48_000, peakDemand: 58_000, theftRate: 14.7 },
];

// ─── Voltage Monitoring ───────────────────────────────────────────────────────
export const voltageData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, "0")}:00`,
  A01: 225 + Math.sin(i * 0.4) * 8 + (Math.random() - 0.5) * 4,
  A05: 220 + Math.sin(i * 0.35) * 10 + (Math.random() - 0.5) * 5,
  nominal: 230,
  low: 210,
  high: 250,
}));
