import { useState, useMemo } from 'react';
import { Gauge, Zap, Waves, ArrowDownUp, Activity, Power, PowerOff, MapPin, Clock } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import Chart from '@/components/Chart/Chart';
import { useAppStore } from '@/store/useAppStore';
import type { PumpStation } from '@/types';

export default function PumpStation() {
  const pumpStations = useAppStore((state) => state.pumpStations);
  const togglePump = useAppStore((state) => state.togglePump);

  const [selectedStationId, setSelectedStationId] = useState(pumpStations[0]?.id || '');

  const selectedStation = useMemo(
    () => pumpStations.find((s) => s.id === selectedStationId) || pumpStations[0],
    [pumpStations, selectedStationId]
  );

  const stats = useMemo(() => {
    const running = pumpStations.filter((s) => s.status === 'running').length;
    const standby = pumpStations.filter((s) => s.status === 'standby').length;
    const fault = pumpStations.filter((s) => s.status === 'fault').length;
    const runningPumps = pumpStations.reduce((sum, s) => sum + s.runningPumps, 0);
    return { running, standby, fault, runningPumps };
  }, [pumpStations]);

  const handleTogglePump = (stationId: string, pumpId: string) => {
    togglePump(stationId, pumpId);
  };

  const waterLevelGauge = useMemo(
    () => ({
      series: [
        {
          type: 'gauge',
          startAngle: 200,
          endAngle: -20,
          min: 0,
          max: 5,
          progress: { show: true, width: 18, itemStyle: { color: '#3E92CC' } },
          axisLine: { lineStyle: { width: 18, color: [[1, 'rgba(255,255,255,0.1)']] } },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          pointer: { show: false },
          anchor: { show: false },
          title: { show: false },
          detail: {
            valueAnimation: true,
            fontSize: 32,
            fontWeight: 'bold',
            offsetCenter: [0, '10%'],
            formatter: '{value} m',
            color: '#fff',
          },
          data: [{ value: selectedStation?.waterLevel || 0 }],
        },
      ],
    }),
    [selectedStation?.waterLevel]
  );

  const flowChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { data: ['进水流量', '出水流量'], textStyle: { color: '#9ca3af' }, top: 0 },
    xAxis: {
      type: 'category',
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
    },
    yAxis: {
      type: 'value',
      name: 'm³/h',
      nameTextStyle: { color: '#9ca3af' },
      axisLine: { show: false },
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [
      {
        name: '进水流量',
        type: 'line',
        smooth: true,
        data: [8.2, 7.5, 9.8, 12.5, 15.2, 13.8, 11.2],
        lineStyle: { color: '#3E92CC', width: 2 },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(62, 146, 204, 0.3)' }, { offset: 1, color: 'rgba(62, 146, 204, 0)' }] } },
        itemStyle: { color: '#3E92CC' },
      },
      {
        name: '出水流量',
        type: 'line',
        smooth: true,
        data: [7.8, 7.2, 9.5, 11.8, 14.5, 13.2, 10.8],
        lineStyle: { color: '#2E933C', width: 2 },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(46, 147, 60, 0.3)' }, { offset: 1, color: 'rgba(46, 147, 60, 0)' }] } },
        itemStyle: { color: '#2E933C' },
      },
    ],
  };

  const currentChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { data: ['电流', '电压'], textStyle: { color: '#9ca3af' }, top: 0 },
    xAxis: {
      type: 'category',
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
    },
    yAxis: [
      {
        type: 'value',
        name: 'A',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      },
      {
        type: 'value',
        name: 'V',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '电流',
        type: 'line',
        smooth: true,
        data: [65, 58, 72, 88, 95, 82, 70],
        lineStyle: { color: '#FFD700', width: 2 },
        itemStyle: { color: '#FFD700' },
      },
      {
        name: '电压',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        data: [380, 378, 382, 375, 370, 376, 380],
        lineStyle: { color: '#D62828', width: 2 },
        itemStyle: { color: '#D62828' },
      },
    ],
  };

  if (!selectedStation) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="运行中泵站" value={stats.running} subtitle="座" icon={Waves} color="green" />
        <StatCard title="备用泵站" value={stats.standby} subtitle="座" icon={Activity} color="blue" />
        <StatCard title="故障泵站" value={stats.fault} subtitle="座" icon={Zap} color="red" />
        <StatCard title="运行水泵" value={stats.runningPumps} subtitle="台" icon={Gauge} color="cyan" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              泵站列表
            </h3>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {pumpStations.map((station) => (
                <button
                  key={station.id}
                  onClick={() => setSelectedStationId(station.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedStation.id === station.id
                      ? 'bg-cyan-500/20 border border-cyan-500/40'
                      : 'bg-white/5 border border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium text-sm">{station.name}</span>
                    <StatusBadge status={station.status} size="sm" showDot={false} />
                  </div>
                  <p className="text-xs text-gray-400 truncate">{station.location}</p>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-gray-400">
                      <span className="text-cyan-300 font-mono">{station.runningPumps}</span>/{station.pumpCount} 运行
                    </span>
                    <span className="text-gray-400">
                      水位 <span className="text-cyan-300 font-mono">{station.waterLevel}m</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-9 space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedStation.name}</h2>
                <p className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedStation.location}
                </p>
              </div>
              <StatusBadge status={selectedStation.status} />
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-gray-400 text-xs mb-1">进水流量</p>
                <p className="text-2xl font-bold text-cyan-300 font-mono">{selectedStation.inflow}<span className="text-sm text-gray-400 ml-1">m³/h</span></p>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-gray-400 text-xs mb-1">出水流量</p>
                <p className="text-2xl font-bold text-emerald-300 font-mono">{selectedStation.outflow}<span className="text-sm text-gray-400 ml-1">m³/h</span></p>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-gray-400 text-xs mb-1">电流</p>
                <p className="text-2xl font-bold text-yellow-300 font-mono">{selectedStation.current}<span className="text-sm text-gray-400 ml-1">A</span></p>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-gray-400 text-xs mb-1">电压</p>
                <p className="text-2xl font-bold text-blue-300 font-mono">{selectedStation.voltage}<span className="text-sm text-gray-400 ml-1">V</span></p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-1">
                <h4 className="text-white text-sm font-medium mb-2">集水井水位</h4>
                <Chart option={waterLevelGauge} height={180} />
              </div>
              <div className="col-span-2">
                <h4 className="text-white text-sm font-medium mb-2">水泵运行状态</h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedStation.pumps.map((pump) => (
                    <div key={pump.id} className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white text-sm font-medium">{pump.name}</span>
                        <StatusBadge status={pump.status} size="sm" />
                      </div>
                      {pump.status === 'running' && (
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between text-gray-400">
                            <span>流量</span>
                            <span className="text-cyan-300 font-mono">{pump.flowRate} m³/h</span>
                          </div>
                          <div className="flex justify-between text-gray-400">
                            <span>功率</span>
                            <span className="text-yellow-300 font-mono">{pump.power} kW</span>
                          </div>
                          <div className="flex justify-between text-gray-400">
                            <span>运行时长</span>
                            <span className="text-emerald-300 font-mono">{pump.runtime} h</span>
                          </div>
                        </div>
                      )}
                      {pump.status === 'standby' && (
                        <div className="text-xs text-gray-500 py-2">
                          待机中，可随时启动
                        </div>
                      )}
                      {pump.status === 'fault' && (
                        <div className="text-xs text-red-400 py-2">
                          设备故障，正在维修
                        </div>
                      )}
                      <div className="mt-3 flex gap-2">
                        {pump.status === 'running' ? (
                          <button
                            onClick={() => handleTogglePump(selectedStation.id, pump.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-md bg-red-500/20 text-red-300 text-xs hover:bg-red-500/30 transition-colors"
                          >
                            <PowerOff className="w-3 h-3" />
                            停止
                          </button>
                        ) : pump.status === 'standby' ? (
                          <button
                            onClick={() => handleTogglePump(selectedStation.id, pump.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-md bg-emerald-500/20 text-emerald-300 text-xs hover:bg-emerald-500/30 transition-colors"
                          >
                            <Power className="w-3 h-3" />
                            启动
                          </button>
                        ) : (
                          <button
                            disabled
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-md bg-gray-500/10 text-gray-500 text-xs cursor-not-allowed"
                          >
                            <Zap className="w-3 h-3" />
                            故障中
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
              <Clock className="w-3.5 h-3.5" />
              数据更新时间：{selectedStation.updateTime}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <ArrowDownUp className="w-4 h-4 text-cyan-400" />
                进出水流量趋势
              </h3>
              <Chart option={flowChart} height={250} />
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                电气参数趋势
              </h3>
              <Chart option={currentChart} height={250} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
