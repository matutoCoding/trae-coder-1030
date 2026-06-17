import { create } from 'zustand';
import type { PumpStation, FloodMaterial, MaintenanceRecord, EmergencyEvent, PumpStationStatus } from '@/types';
import { pumpStations, floodMaterials, maintenanceRecords, emergencyEvents } from '@/mock';

export interface DispatchRecord {
  id: string;
  time: string;
  station: string;
  action: string;
  operator: string;
  status: 'completed' | 'processing';
  pumpName?: string;
}

export interface ReportRecord {
  id: string;
  title: string;
  date: string;
  type: '月报' | '季报' | '年报' | '自定义';
  status: '已发布' | '待生成';
  content?: string;
}

interface AppState {
  pumpStations: PumpStation[];
  materials: FloodMaterial[];
  maintenanceRecords: MaintenanceRecord[];
  emergencyEvents: EmergencyEvent[];
  dispatchRecords: DispatchRecord[];
  reports: ReportRecord[];
  currentUser: string;

  togglePump: (stationId: string, pumpId: string) => void;
  executeDispatchScheme: (stationId: string, schemeId: number) => void;

  updateMaterialStock: (materialId: string, quantity: number, type: 'in' | 'out') => void;
  applyMaterialRestock: (materialIds: string[]) => void;

  addReport: (report: Omit<ReportRecord, 'id' | 'date' | 'status'>) => void;
  downloadReport: (reportId: string) => void;
}

const formatTime = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
};

export const useAppStore = create<AppState>((set, get) => ({
  pumpStations: JSON.parse(JSON.stringify(pumpStations)),
  materials: JSON.parse(JSON.stringify(floodMaterials)),
  maintenanceRecords: JSON.parse(JSON.stringify(maintenanceRecords)),
  emergencyEvents: JSON.parse(JSON.stringify(emergencyEvents)),
  dispatchRecords: [
    { id: '1', time: '2026-06-17 10:30', station: '城东泵站', action: '启动3号泵', operator: '李调度', status: 'completed', pumpName: '3号泵' },
    { id: '2', time: '2026-06-17 09:15', station: '中心泵站', action: '启动5号泵', operator: '王调度', status: 'completed', pumpName: '5号泵' },
    { id: '3', time: '2026-06-17 08:45', station: '城北泵站', action: '切换至应急模式', operator: '张指挥', status: 'completed' },
    { id: '4', time: '2026-06-17 07:20', station: '城西泵站', action: '启动2号泵', operator: '李调度', status: 'completed', pumpName: '2号泵' },
  ],
  reports: [
    { id: '1', title: '2026年6月防汛工作月报', date: '2026-06-17', type: '月报', status: '已发布', content: '本月降雨量210mm，发生内涝事件8起，均已妥善处置。' },
    { id: '2', title: '2026年第二季度防汛工作报告', date: '2026-06-30', type: '季报', status: '待生成' },
    { id: '3', title: '2026年5月防汛工作月报', date: '2026-05-31', type: '月报', status: '已发布', content: '本月降雨量156mm，发生内涝事件5起，设施养护20次。' },
    { id: '4', title: '2026年4月防汛工作月报', date: '2026-04-30', type: '月报', status: '已发布', content: '本月降雨量125mm，发生内涝事件3起，设施养护22次。' },
    { id: '5', title: '2026年第一季度防汛工作报告', date: '2026-03-31', type: '季报', status: '已发布', content: '本季度累计降雨量195mm，发生内涝事件3起，设施养护45次。' },
    { id: '6', title: '2025年度防汛工作总结报告', date: '2025-12-31', type: '年报', status: '已发布', content: '2025年度降雨量890mm，发生内涝事件28起，设施养护152次。' },
  ],
  currentUser: '当前操作员',

  togglePump: (stationId: string, pumpId: string) => {
    set((state) => {
      const newStations = state.pumpStations.map((station) => {
        if (station.id !== stationId) return station;

        const newPumps = station.pumps.map((pump) => {
          if (pump.id !== pumpId) return pump;
          if (pump.status === 'fault') return pump;

          const newStatus = pump.status === 'running' ? 'standby' : 'running';
          return {
            ...pump,
            status: newStatus as 'running' | 'standby' | 'fault',
            flowRate: newStatus === 'running' ? Math.round((2.5 + Math.random() * 1.5) * 10) / 10 : 0,
            power: newStatus === 'running' ? Math.round(90 + Math.random() * 50) : 0,
            runtime: newStatus === 'running' ? pump.runtime + 1 : pump.runtime,
          };
        });

        const runningPumps = newPumps.filter((p) => p.status === 'running').length;
        const totalInflow = runningPumps * 3 + Math.random() * 2;
        const totalOutflow = newPumps.filter((p) => p.status === 'running').reduce((sum, p) => sum + p.flowRate, 0);

        const pump = newPumps.find((p) => p.id === pumpId);
        const action = pump?.status === 'running' ? `启动${pump.name}` : pump?.status === 'standby' ? `停止${pump.name}` : '';

        if (action) {
          const newRecord: DispatchRecord = {
            id: Date.now().toString(),
            time: formatTime(),
            station: station.name,
            action,
            operator: state.currentUser,
            status: 'completed',
            pumpName: pump?.name,
          };

          state.dispatchRecords = [newRecord, ...state.dispatchRecords];
        }

        return {
          ...station,
          pumps: newPumps,
          runningPumps,
          inflow: Math.round(totalInflow * 10) / 10,
          outflow: Math.round(totalOutflow * 10) / 10,
          status: (runningPumps > 0 ? 'running' : newPumps.some((p) => p.status === 'fault') ? 'fault' : 'standby') as PumpStationStatus,
          updateTime: formatTime(),
        };
      });

      return { pumpStations: newStations };
    });
  },

  executeDispatchScheme: (stationId: string, schemeId: number) => {
    set((state) => {
      const newStations = state.pumpStations.map((station) => {
        if (station.id !== stationId) return station;

        let targetRunning = 0;
        let schemeName = '';

        switch (schemeId) {
          case 1:
            targetRunning = 2;
            schemeName = '日常调度方案';
            break;
          case 2:
            targetRunning = station.pumpCount;
            schemeName = '强降雨预案';
            break;
          case 3:
            targetRunning = station.pumpCount;
            schemeName = '应急排涝方案';
            break;
        }

        const newPumps = station.pumps.map((pump, index) => {
          if (pump.status === 'fault') return pump;
          const shouldRun = index < targetRunning;
          return {
            ...pump,
            status: shouldRun ? ('running' as const) : ('standby' as const),
            flowRate: shouldRun ? Math.round((2.5 + Math.random() * 1.5) * 10) / 10 : 0,
            power: shouldRun ? Math.round(90 + Math.random() * 50) : 0,
            runtime: shouldRun ? pump.runtime + 1 : pump.runtime,
          };
        });

        const runningPumps = newPumps.filter((p) => p.status === 'running').length;
        const totalInflow = runningPumps * 3 + Math.random() * 2;
        const totalOutflow = newPumps.filter((p) => p.status === 'running').reduce((sum, p) => sum + p.flowRate, 0);

        const newRecord: DispatchRecord = {
          id: Date.now().toString(),
          time: formatTime(),
          station: station.name,
          action: `执行「${schemeName}」`,
          operator: state.currentUser,
          status: 'completed',
        };

        state.dispatchRecords = [newRecord, ...state.dispatchRecords];

        return {
          ...station,
          pumps: newPumps,
          runningPumps,
          inflow: Math.round(totalInflow * 10) / 10,
          outflow: Math.round(totalOutflow * 10) / 10,
          status: (runningPumps > 0 ? 'running' : newPumps.some((p) => p.status === 'fault') ? 'fault' : 'standby') as PumpStationStatus,
          updateTime: formatTime(),
        };
      });

      return { pumpStations: newStations };
    });
  },

  updateMaterialStock: (materialId: string, quantity: number, type: 'in' | 'out') => {
    set((state) => {
      const newMaterials = state.materials.map((mat) => {
        if (mat.id !== materialId) return mat;
        const newQuantity = type === 'in' ? mat.quantity + quantity : Math.max(0, mat.quantity - quantity);
        let newStatus: FloodMaterial['status'] = 'normal';
        if (newQuantity === 0) newStatus = 'out_of_stock';
        else if (newQuantity < 50 && mat.unit === '袋') newStatus = 'insufficient';
        else if (newQuantity < 5 && mat.unit === '台') newStatus = 'insufficient';
        else if (newQuantity < 20 && mat.unit === '件') newStatus = 'insufficient';

        return {
          ...mat,
          quantity: newQuantity,
          status: newStatus,
          updateTime: formatTime(),
        };
      });

      return { materials: newMaterials };
    });
  },

  applyMaterialRestock: (materialIds: string[]) => {
    set((state) => {
      const newMaterials = state.materials.map((mat) => {
        if (!materialIds.includes(mat.id)) return mat;
        let targetQuantity = mat.quantity;
        if (mat.unit === '袋') targetQuantity = 5000;
        else if (mat.unit === '条') targetQuantity = 8000;
        else if (mat.unit === '台') targetQuantity = 15;
        else if (mat.unit === '件') targetQuantity = 200;
        else if (mat.unit === '把') targetQuantity = 150;
        else if (mat.unit === '米') targetQuantity = 2000;
        else if (mat.unit === '艘') targetQuantity = 5;
        else if (mat.unit === '盏') targetQuantity = 50;

        return {
          ...mat,
          quantity: targetQuantity,
          status: 'normal' as const,
          updateTime: formatTime(),
        };
      });

      return { materials: newMaterials };
    });
  },

  addReport: (report) => {
    set((state) => {
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      const typeNames: Record<string, string> = { monthly: '月报', quarterly: '季报', yearly: '年报', custom: '自定义' };
      const typeName = typeNames[report.type] || report.type;

      const content = `${report.title}\n\n报告类型：${typeName}\n生成时间：${dateStr}\n\n一、雨情概况\n本月（季/年度）累计降雨量210mm，较去年同期增加15%。\n\n二、内涝事件统计\n共发生内涝事件8起，其中一般事件5起，重大事件2起，严重事件1起。\n\n三、应急处置情况\n出动抢险人员69人次，调用移动泵车12台次，消耗防汛物资12类。\n\n四、设施运行情况\n12座泵站全部正常运行，累计运行时长12560小时。\n管网整体畅通率96%，发现管道缺陷18处，已修复15处。\n\n五、下月工作计划\n1. 加强降雨预报预警工作\n2. 完成剩余3处管道缺陷修复\n3. 组织防汛应急演练\n4. 补充防汛物资库存`;

      const newReport: ReportRecord = {
        id: Date.now().toString(),
        title: report.title,
        date: dateStr,
        type: typeName as ReportRecord['type'],
        status: '已发布',
        content,
      };

      return { reports: [newReport, ...state.reports] };
    });
  },

  downloadReport: (reportId: string) => {
    const state = get();
    const report = state.reports.find((r) => r.id === reportId);
    if (!report || !report.content) return;

    const blob = new Blob([report.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.title}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },
}));
