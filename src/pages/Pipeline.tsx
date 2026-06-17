import { useState } from 'react';
import { Activity, TrendingUp, AlertTriangle, Network, Droplets, Gauge, Clock, ChevronRight } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import Chart from '@/components/Chart/Chart';
import { pipelineMonitors, warnings } from '@/mock';
import type { PipelineMonitor } from '@/types';

export default function Pipeline() {
  const [selectedMonitor, setSelectedMonitor] = useState<PipelineMonitor>(pipelineMonitors[4]);

  const levelFlowChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { data: ['液位', '流量'], textStyle: { color: '#9ca3af' }, top: 0 },
    xAxis: {
      type: 'category',
      data: selectedMonitor.history.map((h) => h.time),
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
    },
    yAxis: [
      {
        type: 'value',
        name: '液位(m)',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      },
      {
        type: 'value',
        name: '流量(m³/h)',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '液位',
        type: 'line',
        smooth: true,
        data: selectedMonitor.history.map((h) => h.level),
        lineStyle: { color: '#3E92CC', width: 2 },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(62, 146, 204, 0.3)' }, { offset: 1, color: 'rgba(62, 146, 204, 0)' }] } },
        itemStyle: { color: '#3E92CC' },
      },
      {
        name: '流量',
        type: 'bar',
        yAxisIndex: 1,
        data: selectedMonitor.history.map((h) => h.flow),
        barWidth: 12,
        itemStyle: { color: 'rgba(46, 147, 60, 0.6)', borderRadius: [4, 4, 0, 0] },
      },
    ],
  };

  const pipelineAlarms = warnings.filter((w) => w.type === 'pipeline');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="监测点总数" value={pipelineMonitors.length} subtitle="个" icon={Network} color="cyan" />
        <StatCard title="正常运行" value={pipelineMonitors.filter((m) => m.status === 'normal').length} subtitle="个" icon={Activity} color="green" />
        <StatCard title="预警状态" value={pipelineMonitors.filter((m) => m.status === 'warning').length} subtitle="个" icon={TrendingUp} color="yellow" />
        <StatCard title="告警状态" value={pipelineMonitors.filter((m) => m.status === 'alarm').length} subtitle="个" icon={AlertTriangle} color="red" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Network className="w-5 h-5 text-cyan-400" />
              管网拓扑图
            </h3>
            <div className="relative h-80 rounded-lg bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/5 overflow-hidden">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 320">
                <defs>
                  <linearGradient id="pipeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1e40af" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#3E92CC" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#1e40af" stopOpacity="0.6" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <line x1="50" y1="160" x2="750" y2="160" stroke="url(#pipeGradient)" strokeWidth="8" strokeLinecap="round" filter="url(#glow)" />
                <line x1="200" y1="160" x2="200" y2="60" stroke="url(#pipeGradient)" strokeWidth="6" strokeLinecap="round" />
                <line x1="400" y1="160" x2="400" y2="260" stroke="url(#pipeGradient)" strokeWidth="6" strokeLinecap="round" />
                <line x1="600" y1="160" x2="600" y2="80" stroke="url(#pipeGradient)" strokeWidth="6" strokeLinecap="round" />
                <line x1="100" y1="160" x2="100" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5" />
                <line x1="500" y1="160" x2="500" y2="40" stroke="rgba(255,255,255,0.2)" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5" />
                <line x1="700" y1="160" x2="700" y2="280" stroke="rgba(255,255,255,0.2)" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5" />

                {pipelineMonitors.map((monitor, index) => {
                  const positions = [
                    { x: 100, y: 240 },
                    { x: 200, y: 60 },
                    { x: 400, y: 260 },
                    { x: 500, y: 40 },
                    { x: 600, y: 80 },
                    { x: 700, y: 280 },
                  ];
                  const pos = positions[index] || { x: 100, y: 100 };
                  const colors = {
                    normal: '#22c55e',
                    warning: '#eab308',
                    alarm: '#ef4444',
                  };
                  return (
                    <g
                      key={monitor.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedMonitor(monitor)}
                    >
                      <circle cx={pos.x} cy={pos.y} r="12" fill={colors[monitor.status]} opacity="0.2">
                        <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.2;0.1;0.2" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx={pos.x} cy={pos.y} r="8" fill={colors[monitor.status]} />
                      <text x={pos.x} y={pos.y + 28} textAnchor="middle" fill="#9ca3af" fontSize="11">
                        {monitor.name.substring(0, 5)}
                      </text>
                    </g>
                  );
                })}

                <circle cx="50" cy="160" r="15" fill="#3E92CC" opacity="0.3" />
                <circle cx="50" cy="160" r="10" fill="#3E92CC" />
                <text x="50" y="185" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold">
                  起点
                </text>

                <circle cx="750" cy="160" r="15" fill="#2E933C" opacity="0.3" />
                <circle cx="750" cy="160" r="10" fill="#2E933C" />
                <text x="750" y="185" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="bold">
                  终点
                </text>
              </svg>

              <div className="absolute bottom-3 left-3 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-gray-400">正常</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-gray-400">预警</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-gray-400">告警</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Droplets className="w-5 h-5 text-cyan-400" />
                监测点详情 - {selectedMonitor.name}
              </h3>
              <StatusBadge status={selectedMonitor.status} />
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="p-4 rounded-lg bg-white/5 text-center">
                <p className="text-gray-400 text-xs mb-1">当前液位</p>
                <p className="text-2xl font-bold text-cyan-300 font-mono">{selectedMonitor.liquidLevel.toFixed(2)}<span className="text-sm text-gray-400 ml-1">m</span></p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 text-center">
                <p className="text-gray-400 text-xs mb-1">瞬时流量</p>
                <p className="text-2xl font-bold text-emerald-300 font-mono">{selectedMonitor.flowRate.toFixed(1)}<span className="text-sm text-gray-400 ml-1">m³/h</span></p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 text-center">
                <p className="text-gray-400 text-xs mb-1">管道压力</p>
                <p className="text-2xl font-bold text-yellow-300 font-mono">{selectedMonitor.pressure.toFixed(2)}<span className="text-sm text-gray-400 ml-1">MPa</span></p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 text-center">
                <p className="text-gray-400 text-xs mb-1">警戒液位</p>
                <p className="text-2xl font-bold text-orange-300 font-mono">3.00<span className="text-sm text-gray-400 ml-1">m</span></p>
              </div>
            </div>

            <Chart option={levelFlowChart} height={260} />
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Gauge className="w-5 h-5 text-cyan-400" />
              监测点列表
            </h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {pipelineMonitors.map((monitor) => (
                <button
                  key={monitor.id}
                  onClick={() => setSelectedMonitor(monitor)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedMonitor.id === monitor.id
                      ? 'bg-cyan-500/20 border border-cyan-500/40'
                      : 'bg-white/5 border border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium text-sm">{monitor.name}</span>
                    <StatusBadge status={monitor.status} size="sm" showDot={false} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>液位: <span className="text-cyan-300 font-mono">{monitor.liquidLevel.toFixed(2)}m</span></span>
                    <span>流量: <span className="text-emerald-300 font-mono">{monitor.flowRate.toFixed(1)}</span></span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              管网告警
            </h3>
            <div className="space-y-3">
              {pipelineAlarms.map((alarm) => (
                <div
                  key={alarm.id}
                  className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-white text-sm font-medium">{alarm.title}</span>
                    <StatusBadge status={alarm.level} size="sm" showDot={false} />
                  </div>
                  <p className="text-xs text-gray-400 line-clamp-2 mb-2">{alarm.content}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alarm.publishTime}
                    </span>
                    <span className="text-cyan-400 flex items-center gap-0.5">
                      详情 <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
