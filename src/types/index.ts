export type PumpStationStatus = 'running' | 'standby' | 'fault' | 'offline';
export type MonitorStatus = 'normal' | 'warning' | 'alarm';
export type RiskLevel = 'low' | 'medium' | 'high' | 'severe';
export type WarningType = 'rain' | 'flood' | 'pump' | 'pipeline';
export type WarningLevel = 'blue' | 'yellow' | 'orange' | 'red';
export type WarningStatus = 'active' | 'resolved';
export type MaterialStatus = 'normal' | 'insufficient' | 'out_of_stock';
export type MaintenanceStatus = 'pending' | 'in_progress' | 'completed';
export type MaintenanceType = 'pipeline' | 'manhole' | 'pump';
export type ManholeStatus = 'normal' | 'missing' | 'damaged' | 'tilted';
export type EmergencyLevel = 'general' | 'major' | 'severe';
export type EmergencyType = 'flood' | 'pump_fault' | 'pipeline_leak' | 'manhole_missing';
export type EmergencyStatus = 'responding' | 'processing' | 'resolved';

export interface PumpStation {
  id: string;
  name: string;
  location: string;
  status: PumpStationStatus;
  pumpCount: number;
  runningPumps: number;
  inflow: number;
  outflow: number;
  waterLevel: number;
  current: number;
  voltage: number;
  updateTime: string;
  pumps: Pump[];
}

export interface Pump {
  id: string;
  name: string;
  status: 'running' | 'standby' | 'fault';
  flowRate: number;
  power: number;
  runtime: number;
}

export interface PipelineMonitor {
  id: string;
  name: string;
  location: string;
  liquidLevel: number;
  flowRate: number;
  pressure: number;
  status: MonitorStatus;
  updateTime: string;
  history: { time: string; level: number; flow: number }[];
}

export interface FloodPoint {
  id: string;
  name: string;
  location: string;
  waterDepth: number;
  riskLevel: RiskLevel;
  historyDepth: number[];
  historyTimes: string[];
  updateTime: string;
}

export interface Warning {
  id: string;
  title: string;
  type: WarningType;
  level: WarningLevel;
  content: string;
  publishTime: string;
  status: WarningStatus;
  handler?: string;
  resolveTime?: string;
}

export interface FloodMaterial {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  warehouse: string;
  status: MaterialStatus;
  updateTime: string;
}

export interface MaintenanceRecord {
  id: string;
  type: MaintenanceType;
  targetName: string;
  content: string;
  operator: string;
  startTime: string;
  endTime?: string;
  status: MaintenanceStatus;
  result?: string;
}

export interface ManholeCover {
  id: string;
  code: string;
  location: string;
  status: ManholeStatus;
  type: string;
  diameter: number;
  installDate: string;
  lastCheck: string;
}

export interface EmergencyEvent {
  id: string;
  title: string;
  type: EmergencyType;
  level: EmergencyLevel;
  location: string;
  startTime: string;
  endTime?: string;
  status: EmergencyStatus;
  description: string;
  team?: string;
  personnel: number;
  materials?: string[];
}

export interface RainForecast {
  time: string;
  rainfall: number;
  level: 'light' | 'moderate' | 'heavy' | 'storm' | 'severe_storm';
}

export interface FacilityStats {
  pumpStations: number;
  pipelines: number;
  manholeCovers: number;
  floodPoints: number;
  runningPumps: number;
  warningCount: number;
}
