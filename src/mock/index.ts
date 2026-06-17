import type {
  PumpStation,
  PipelineMonitor,
  FloodPoint,
  Warning,
  FloodMaterial,
  MaintenanceRecord,
  ManholeCover,
  EmergencyEvent,
  RainForecast,
  FacilityStats,
} from '@/types';

const now = new Date();
const formatTime = (d: Date) => d.toISOString().slice(0, 19).replace('T', ' ');

export const pumpStations: PumpStation[] = [
  {
    id: 'ps001',
    name: '城东泵站',
    location: '东环路与建设大道交叉口',
    status: 'running',
    pumpCount: 4,
    runningPumps: 3,
    inflow: 12.5,
    outflow: 11.8,
    waterLevel: 2.3,
    current: 85.6,
    voltage: 380,
    updateTime: formatTime(now),
    pumps: [
      { id: 'p1', name: '1号泵', status: 'running', flowRate: 3.2, power: 120, runtime: 1560 },
      { id: 'p2', name: '2号泵', status: 'running', flowRate: 3.0, power: 115, runtime: 1420 },
      { id: 'p3', name: '3号泵', status: 'running', flowRate: 2.8, power: 108, runtime: 980 },
      { id: 'p4', name: '4号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
    ],
  },
  {
    id: 'ps002',
    name: '城西泵站',
    location: '西环路与科技路交叉口',
    status: 'running',
    pumpCount: 3,
    runningPumps: 2,
    inflow: 8.2,
    outflow: 7.9,
    waterLevel: 1.8,
    current: 62.3,
    voltage: 380,
    updateTime: formatTime(now),
    pumps: [
      { id: 'p1', name: '1号泵', status: 'running', flowRate: 2.5, power: 95, runtime: 2100 },
      { id: 'p2', name: '2号泵', status: 'running', flowRate: 2.3, power: 88, runtime: 1850 },
      { id: 'p3', name: '3号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
    ],
  },
  {
    id: 'ps003',
    name: '城南泵站',
    location: '南环路与滨湖路交叉口',
    status: 'standby',
    pumpCount: 2,
    runningPumps: 0,
    inflow: 0.5,
    outflow: 0,
    waterLevel: 0.8,
    current: 0,
    voltage: 380,
    updateTime: formatTime(now),
    pumps: [
      { id: 'p1', name: '1号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
      { id: 'p2', name: '2号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
    ],
  },
  {
    id: 'ps004',
    name: '城北泵站',
    location: '北环路与工业大道交叉口',
    status: 'fault',
    pumpCount: 3,
    runningPumps: 1,
    inflow: 5.6,
    outflow: 2.1,
    waterLevel: 3.5,
    current: 45.2,
    voltage: 375,
    updateTime: formatTime(now),
    pumps: [
      { id: 'p1', name: '1号泵', status: 'running', flowRate: 2.1, power: 82, runtime: 720 },
      { id: 'p2', name: '2号泵', status: 'fault', flowRate: 0, power: 0, runtime: 0 },
      { id: 'p3', name: '3号泵', status: 'fault', flowRate: 0, power: 0, runtime: 0 },
    ],
  },
  {
    id: 'ps005',
    name: '中心泵站',
    location: '市中心人民广场地下',
    status: 'running',
    pumpCount: 6,
    runningPumps: 4,
    inflow: 18.6,
    outflow: 17.2,
    waterLevel: 2.1,
    current: 125.8,
    voltage: 380,
    updateTime: formatTime(now),
    pumps: [
      { id: 'p1', name: '1号泵', status: 'running', flowRate: 3.5, power: 135, runtime: 3200 },
      { id: 'p2', name: '2号泵', status: 'running', flowRate: 3.3, power: 128, runtime: 2980 },
      { id: 'p3', name: '3号泵', status: 'running', flowRate: 3.2, power: 125, runtime: 2650 },
      { id: 'p4', name: '4号泵', status: 'running', flowRate: 3.0, power: 118, runtime: 2400 },
      { id: 'p5', name: '5号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
      { id: 'p6', name: '6号泵', status: 'standby', flowRate: 0, power: 0, runtime: 0 },
    ],
  },
];

const generateHistory = (baseLevel: number, baseFlow: number) => {
  const history = [];
  for (let i = 23; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 3600000);
    history.push({
      time: d.getHours() + ':00',
      level: +(baseLevel + (Math.random() - 0.5) * 1.5).toFixed(2),
      flow: +(baseFlow + (Math.random() - 0.5) * 2).toFixed(2),
    });
  }
  return history;
};

export const pipelineMonitors: PipelineMonitor[] = [
  {
    id: 'pl001',
    name: '东干线监测点',
    location: '东环路K3+500',
    liquidLevel: 2.15,
    flowRate: 12.8,
    pressure: 0.32,
    status: 'normal',
    updateTime: formatTime(now),
    history: generateHistory(2.0, 12.0),
  },
  {
    id: 'pl002',
    name: '西干线监测点',
    location: '西环路K2+800',
    liquidLevel: 1.68,
    flowRate: 8.5,
    pressure: 0.28,
    status: 'normal',
    updateTime: formatTime(now),
    history: generateHistory(1.5, 8.0),
  },
  {
    id: 'pl003',
    name: '南干线监测点',
    location: '南环路K4+200',
    liquidLevel: 3.25,
    flowRate: 15.2,
    pressure: 0.45,
    status: 'warning',
    updateTime: formatTime(now),
    history: generateHistory(2.8, 14.0),
  },
  {
    id: 'pl004',
    name: '北干线监测点',
    location: '北环路K1+600',
    liquidLevel: 1.22,
    flowRate: 6.3,
    pressure: 0.22,
    status: 'normal',
    updateTime: formatTime(now),
    history: generateHistory(1.0, 6.0),
  },
  {
    id: 'pl005',
    name: '中心干管监测点',
    location: '人民路与建设路交叉口',
    liquidLevel: 3.85,
    flowRate: 22.5,
    pressure: 0.52,
    status: 'alarm',
    updateTime: formatTime(now),
    history: generateHistory(3.2, 20.0),
  },
  {
    id: 'pl006',
    name: '开发区干线',
    location: '科技大道K5+000',
    liquidLevel: 2.55,
    flowRate: 10.2,
    pressure: 0.38,
    status: 'normal',
    updateTime: formatTime(now),
    history: generateHistory(2.3, 9.5),
  },
];

const generateFloodHistory = () => {
  const depths: number[] = [];
  const times: string[] = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 300000);
    times.push(d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'));
    depths.push(+(Math.random() * 0.8).toFixed(2));
  }
  return { depths, times };
};

export const floodPoints: FloodPoint[] = [
  {
    id: 'fp001',
    name: '火车站前广场',
    location: '站前街与站前路交叉口',
    waterDepth: 0.15,
    riskLevel: 'low',
    historyDepth: generateFloodHistory().depths,
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
  {
    id: 'fp002',
    name: '中心医院门口',
    location: '健康路与医学街交叉口',
    waterDepth: 0.32,
    riskLevel: 'medium',
    historyDepth: generateFloodHistory().depths.map(d => d + 0.2),
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
  {
    id: 'fp003',
    name: '地下桥涵洞',
    location: '解放路下穿隧道',
    waterDepth: 0.68,
    riskLevel: 'high',
    historyDepth: generateFloodHistory().depths.map(d => d + 0.5),
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
  {
    id: 'fp004',
    name: '工业园低洼区',
    location: '工业大道南段',
    waterDepth: 0.12,
    riskLevel: 'low',
    historyDepth: generateFloodHistory().depths,
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
  {
    id: 'fp005',
    name: '市民广场',
    location: '政府大街市民广场',
    waterDepth: 0.25,
    riskLevel: 'medium',
    historyDepth: generateFloodHistory().depths.map(d => d + 0.15),
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
  {
    id: 'fp006',
    name: '老城区低洼带',
    location: '古城路与文庙街交叉口',
    waterDepth: 1.05,
    riskLevel: 'severe',
    historyDepth: generateFloodHistory().depths.map(d => d + 0.8),
    historyTimes: generateFloodHistory().times,
    updateTime: formatTime(now),
  },
];

export const warnings: Warning[] = [
  {
    id: 'w001',
    title: '老城区严重内涝预警',
    type: 'flood',
    level: 'red',
    content: '老城区低洼带积水深度已达1米以上，预计未来2小时降雨量将持续增加，请立即组织人员疏散和抢险。',
    publishTime: formatTime(new Date(now.getTime() - 1800000)),
    status: 'active',
    handler: '张指挥',
  },
  {
    id: 'w002',
    title: '中心干管液位超高预警',
    type: 'pipeline',
    level: 'orange',
    content: '中心干管监测点液位已达3.85米，超过警戒水位，存在溢流风险，请密切关注并做好排涝准备。',
    publishTime: formatTime(new Date(now.getTime() - 3600000)),
    status: 'active',
    handler: '李调度',
  },
  {
    id: 'w003',
    title: '城北泵站设备故障',
    type: 'pump',
    level: 'orange',
    content: '城北泵站2号、3号水泵出现故障，无法正常运行，当前仅1号泵运行，排涝能力不足。',
    publishTime: formatTime(new Date(now.getTime() - 7200000)),
    status: 'active',
    handler: '王运维',
  },
  {
    id: 'w004',
    title: '暴雨橙色预警',
    type: 'rain',
    level: 'orange',
    content: '市气象局发布暴雨橙色预警，预计未来6小时累计降雨量将达100毫米以上，请做好防汛准备。',
    publishTime: formatTime(new Date(now.getTime() - 14400000)),
    status: 'active',
  },
  {
    id: 'w005',
    title: '南干线液位预警',
    type: 'pipeline',
    level: 'yellow',
    content: '南干线监测点液位持续上升，已达3.25米，接近警戒水位，请注意观察。',
    publishTime: formatTime(new Date(now.getTime() - 28800000)),
    status: 'resolved',
    handler: '赵班长',
    resolveTime: formatTime(new Date(now.getTime() - 10800000)),
  },
];

export const floodMaterials: FloodMaterial[] = [
  { id: 'm001', name: '防汛沙袋', category: '抢险物资', quantity: 5200, unit: '袋', warehouse: '中心仓库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm002', name: '编织袋', category: '抢险物资', quantity: 8500, unit: '条', warehouse: '中心仓库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm003', name: '移动排水泵', category: '设备', quantity: 12, unit: '台', warehouse: '设备库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm004', name: '发电机', category: '设备', quantity: 6, unit: '台', warehouse: '设备库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm005', name: '救生衣', category: '防护用品', quantity: 150, unit: '件', warehouse: '防护用品库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm006', name: '雨衣雨鞋', category: '防护用品', quantity: 85, unit: '套', warehouse: '防护用品库', status: 'insufficient', updateTime: formatTime(now) },
  { id: 'm007', name: '冲锋舟', category: '设备', quantity: 3, unit: '艘', warehouse: '设备库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm008', name: '应急照明灯', category: '设备', quantity: 0, unit: '盏', warehouse: '设备库', status: 'out_of_stock', updateTime: formatTime(now) },
  { id: 'm009', name: '铁锹', category: '工具', quantity: 120, unit: '把', warehouse: '工具库', status: 'normal', updateTime: formatTime(now) },
  { id: 'm010', name: '警戒带', category: '防护用品', quantity: 2000, unit: '米', warehouse: '防护用品库', status: 'normal', updateTime: formatTime(now) },
];

export const maintenanceRecords: MaintenanceRecord[] = [
  {
    id: 'mr001',
    type: 'pipeline',
    targetName: '东干线K2-K4段',
    content: '管道清淤疏通，清理沉积物约2.5立方米',
    operator: '李师傅班组',
    startTime: '2026-06-15 08:00:00',
    endTime: '2026-06-15 16:30:00',
    status: 'completed',
    result: '管道疏通完毕，过流能力恢复至设计值的95%',
  },
  {
    id: 'mr002',
    type: 'pump',
    targetName: '城东泵站1号泵',
    content: '例行维护保养，更换润滑油，检查叶轮',
    operator: '王工',
    startTime: '2026-06-14 09:00:00',
    endTime: '2026-06-14 14:00:00',
    status: 'completed',
    result: '维护完成，运行参数正常',
  },
  {
    id: 'mr003',
    type: 'manhole',
    targetName: '建设路井盖更换',
    content: '更换破损井盖5座，加固井盖底座',
    operator: '张师傅班组',
    startTime: '2026-06-16 07:30:00',
    endTime: '2026-06-16 17:00:00',
    status: 'completed',
    result: '全部更换完成，井盖稳固',
  },
  {
    id: 'mr004',
    type: 'pipeline',
    targetName: '西干线全段检测',
    content: 'CCTV管道检测，排查管道缺陷',
    operator: '第三方检测公司',
    startTime: '2026-06-17 08:00:00',
    status: 'in_progress',
  },
  {
    id: 'mr005',
    type: 'pump',
    targetName: '城北泵站故障维修',
    content: '2号、3号泵故障检修',
    operator: '维修班组',
    startTime: '2026-06-17 10:00:00',
    status: 'in_progress',
  },
  {
    id: 'mr006',
    type: 'pipeline',
    targetName: '老城区管网改造',
    content: '老旧管道更换，扩大管径',
    operator: '市政工程队',
    startTime: '2026-06-20 08:00:00',
    status: 'pending',
  },
];

export const manholeCovers: ManholeCover[] = [
  { id: 'mc001', code: 'JD-001', location: '东环路K1+200', status: 'normal', type: '雨水', diameter: 700, installDate: '2022-03-15', lastCheck: '2026-06-10' },
  { id: 'mc002', code: 'JD-002', location: '东环路K2+500', status: 'normal', type: '污水', diameter: 700, installDate: '2022-03-15', lastCheck: '2026-06-10' },
  { id: 'mc003', code: 'JD-003', location: '建设路与人民路交叉口', status: 'missing', type: '雨水', diameter: 700, installDate: '2021-08-20', lastCheck: '2026-06-08' },
  { id: 'mc004', code: 'JD-004', location: '西环路K3+100', status: 'damaged', type: '污水', diameter: 800, installDate: '2020-11-10', lastCheck: '2026-06-12' },
  { id: 'mc005', code: 'JD-005', location: '南环路K1+800', status: 'normal', type: '雨水', diameter: 700, installDate: '2023-05-22', lastCheck: '2026-06-14' },
  { id: 'mc006', code: 'JD-006', location: '北环路K2+300', status: 'tilted', type: '合流', diameter: 700, installDate: '2019-09-05', lastCheck: '2026-06-11' },
  { id: 'mc007', code: 'JD-007', location: '科技大道K4+600', status: 'normal', type: '雨水', diameter: 800, installDate: '2024-01-18', lastCheck: '2026-06-15' },
  { id: 'mc008', code: 'JD-008', location: '工业大道南段', status: 'missing', type: '污水', diameter: 700, installDate: '2021-06-30', lastCheck: '2026-06-09' },
];

export const emergencyEvents: EmergencyEvent[] = [
  {
    id: 'ee001',
    title: '老城区严重内涝',
    type: 'flood',
    level: 'severe',
    location: '古城路与文庙街交叉口周边',
    startTime: '2026-06-17 08:30:00',
    status: 'processing',
    description: '受强降雨影响，老城区低洼地带积水深度已达1米以上，多处房屋进水，需要紧急转移群众。',
    team: '抢险一队、抢险二队',
    personnel: 45,
    materials: ['移动排水泵6台', '沙袋2000袋', '冲锋舟2艘', '救生衣50件'],
  },
  {
    id: 'ee002',
    title: '城北泵站设备故障',
    type: 'pump_fault',
    level: 'major',
    location: '北环路工业大道交叉口泵站',
    startTime: '2026-06-17 06:15:00',
    status: 'processing',
    description: '城北泵站2号、3号水泵同时出现故障，排涝能力下降67%，目前正在紧急抢修。',
    team: '维修班组',
    personnel: 8,
    materials: ['备用泵配件2套', '发电机1台'],
  },
  {
    id: 'ee003',
    title: '井盖缺失险情',
    type: 'manhole_missing',
    level: 'general',
    location: '建设路与人民路交叉口',
    startTime: '2026-06-17 09:45:00',
    status: 'responding',
    description: '市民反映建设路井盖被水冲走，存在安全隐患，已通知运维人员前往处置。',
    team: '运维班组',
    personnel: 4,
  },
  {
    id: 'ee004',
    title: '中心医院门口积水',
    type: 'flood',
    level: 'major',
    location: '健康路中心医院门口',
    startTime: '2026-06-17 07:20:00',
    status: 'resolved',
    endTime: '2026-06-17 10:30:00',
    description: '中心医院门口积水严重，影响救护车通行，已部署移动泵车进行强排。',
    team: '抢险三队',
    personnel: 12,
    materials: ['移动泵车2台', '沙袋500袋'],
  },
  {
    id: 'ee005',
    title: '管道泄漏',
    type: 'pipeline_leak',
    level: 'general',
    location: '西环路K2+300',
    startTime: '2026-06-16 14:30:00',
    status: 'resolved',
    endTime: '2026-06-16 18:45:00',
    description: '污水管道接口渗漏，已完成抢修。',
    team: '维修班组',
    personnel: 6,
  },
];

export const rainForecasts: RainForecast[] = Array.from({ length: 24 }, (_, i) => {
  const hour = (now.getHours() + i) % 24;
  const baseRain = [5, 8, 12, 18, 25, 35, 42, 38, 30, 22, 15, 10, 8, 6, 4, 3, 2, 2, 3, 5, 7, 10, 12, 15][i];
  let level: RainForecast['level'] = 'light';
  if (baseRain >= 50) level = 'severe_storm';
  else if (baseRain >= 30) level = 'storm';
  else if (baseRain >= 15) level = 'heavy';
  else if (baseRain >= 5) level = 'moderate';
  return {
    time: String(hour).padStart(2, '0') + ':00',
    rainfall: baseRain + Math.random() * 5,
    level,
  };
});

export const facilityStats: FacilityStats = {
  pumpStations: 12,
  pipelines: 356,
  manholeCovers: 2847,
  floodPoints: 48,
  runningPumps: 18,
  warningCount: 4,
};

export const monthlyStatistics = {
  months: ['1月', '2月', '3月', '4月', '5月', '6月'],
  rainfall: [45, 62, 88, 125, 156, 210],
  floodEvents: [0, 1, 2, 3, 5, 8],
  maintenanceCount: [12, 15, 18, 22, 20, 28],
};
