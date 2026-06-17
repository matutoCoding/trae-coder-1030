import { useState } from 'react';
import { Droplets, CloudRain, AlertTriangle, MapPin, Clock, TrendingUp, Thermometer, Wind, Cloud, ChevronRight, User, CheckCircle } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import Chart from '@/components/Chart/Chart';
import { floodPoints, rainForecasts, warnings } from '@/mock';
import type { FloodPoint } from '@/types';

const tabs = [
  { id: 'flood', label: '积水监测', icon: Droplets },
  { id: 'rain', label: '降雨预报', icon: CloudRain },
  { id: 'warning', label: '内涝预警', icon: AlertTriangle },
];

export default function Warning() {
  const [activeTab, setActiveTab] = useState('flood');
  const [selectedFlood, setSelectedFlood] = useState<FloodPoint>(floodPoints[2]);

  const depthChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: selectedFlood.historyTimes,
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af', fontSize: 10 },
    },
    yAxis: {
      type: 'value',
      name: 'm',
      nameTextStyle: { color: '#9ca3af' },
      axisLine: { show: false },
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [
      {
        type: 'line',
        smooth: true,
        data: selectedFlood.historyDepth,
        lineStyle: { color: '#3E92CC', width: 2 },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(62, 146, 204, 0.4)' }, { offset: 1, color: 'rgba(62, 146, 204, 0.05)' }] } },
        itemStyle: { color: '#3E92CC' },
      },
      {
        type: 'line',
        data: Array(selectedFlood.historyTimes.length).fill(0.5),
        lineStyle: { color: '#eab308', type: 'dashed', width: 1 },
        symbol: 'none',
      },
    ],
  };

  const rainChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    tooltip: { trigger: 'axis', formatter: '{b}<br/>降雨量: {c}mm' },
    xAxis: {
      type: 'category',
      data: rainForecasts.map((r) => r.time),
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af', fontSize: 10, rotate: 45 },
    },
    yAxis: {
      type: 'value',
      name: 'mm',
      nameTextStyle: { color: '#9ca3af' },
      axisLine: { show: false },
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [
      {
        type: 'bar',
        data: rainForecasts.map((r) => ({
          value: r.rainfall.toFixed(1),
          itemStyle: {
            color:
              r.level === 'severe_storm'
                ? '#7c3aed'
                : r.level === 'storm'
                ? '#dc2626'
                : r.level === 'heavy'
                ? '#ea580c'
                : r.level === 'moderate'
                ? '#eab308'
                : '#22c55e',
            borderRadius: [4, 4, 0, 0],
          },
        })),
        barWidth: 14,
      },
    ],
  };

  const activeWarnings = warnings.filter((w) => w.status === 'active');
  const resolvedWarnings = warnings.filter((w) => w.status === 'resolved');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="易涝点总数" value={floodPoints.length} subtitle="处" icon={MapPin} color="cyan" />
        <StatCard title="高风险点" value={floodPoints.filter((f) => f.riskLevel === 'high' || f.riskLevel === 'severe').length} subtitle="处" icon={AlertTriangle} color="red" />
        <StatCard title="最大水深" value={Math.max(...floodPoints.map((f) => f.waterDepth)).toFixed(2)} subtitle="米" icon={Droplets} color="yellow" />
        <StatCard title="活动预警" value={activeWarnings.length} subtitle="条" icon={TrendingUp} color="orange" />
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-1 border-b border-white/10 p-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-5">
          {activeTab === 'flood' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-8 space-y-6">
                <div className="relative h-80 rounded-xl border border-white/10 overflow-hidden bg-gradient-to-br from-slate-900/50 to-slate-800/30">
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(56, 189, 248, 0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(56, 189, 248, 0.3) 1px, transparent 1px)
                      `,
                      backgroundSize: '30px 30px',
                    }}
                  />
                  <div className="absolute top-4 left-4 text-white font-semibold flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-400" />
                    易涝点分布图
                  </div>

                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 320">
                    {floodPoints.map((point, index) => {
                      const positions = [
                        { x: 120, y: 100 },
                        { x: 300, y: 150 },
                        { x: 200, y: 250 },
                        { x: 500, y: 80 },
                        { x: 600, y: 200 },
                        { x: 450, y: 280 },
                      ];
                      const pos = positions[index];
                      const colors = {
                        low: '#22c55e',
                        medium: '#eab308',
                        high: '#f97316',
                        severe: '#ef4444',
                      };
                      const sizes = {
                        low: 10,
                        medium: 14,
                        high: 18,
                        severe: 24,
                      };
                      return (
                        <g
                          key={point.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedFlood(point)}
                        >
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r={sizes[point.riskLevel] * 2}
                            fill={colors[point.riskLevel]}
                            opacity="0.2"
                          >
                            <animate
                              attributeName="r"
                              values={`${sizes[point.riskLevel]};${sizes[point.riskLevel] * 2.5};${sizes[point.riskLevel]}`}
                              dur="2s"
                              repeatCount="indefinite"
                            />
                          </circle>
                          <circle cx={pos.x} cy={pos.y} r={sizes[point.riskLevel]} fill={colors[point.riskLevel]} />
                          <text x={pos.x} y={pos.y + sizes[point.riskLevel] + 16} textAnchor="middle" fill="#d1d5db" fontSize="10">
                            {point.name.substring(0, 6)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <div className="absolute bottom-3 left-3 flex items-center gap-3 text-xs bg-black/30 rounded-lg px-3 py-2">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="text-gray-300">低</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <span className="text-gray-300">中</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                      <span className="text-gray-300">高</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <span className="text-gray-300">严重</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">
                      {selectedFlood.name} - 积水深度趋势
                    </h3>
                    <StatusBadge status={selectedFlood.riskLevel} />
                  </div>
                  <p className="text-sm text-gray-400 mb-3 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedFlood.location}
                  </p>
                  <Chart option={depthChart} height={220} />
                  <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    更新时间: {selectedFlood.updateTime}
                  </p>
                </div>
              </div>

              <div className="col-span-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4">易涝点列表</h3>
                  <div className="space-y-2 max-h-[540px] overflow-y-auto">
                    {floodPoints.map((point) => (
                      <button
                        key={point.id}
                        onClick={() => setSelectedFlood(point)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedFlood.id === point.id
                            ? 'bg-cyan-500/20 border border-cyan-500/40'
                            : 'bg-white/5 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white font-medium text-sm">{point.name}</span>
                          <StatusBadge status={point.riskLevel} size="sm" showDot={false} />
                        </div>
                        <p className="text-xs text-gray-400 truncate mb-2">{point.location}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">水深</span>
                          <span className={`text-sm font-mono font-bold ${
                            point.waterDepth > 0.5 ? 'text-red-300' : point.waterDepth > 0.3 ? 'text-yellow-300' : 'text-emerald-300'
                          }`}>
                            {point.waterDepth.toFixed(2)} m
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rain' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-8 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <CloudRain className="w-5 h-5 text-blue-400" />
                    24小时降雨量预报
                  </h3>
                  <Chart option={rainChart} height={300} />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-blue-500/20">
                        <Thermometer className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs">气温</p>
                        <p className="text-white text-lg font-bold">26°C</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">体感温度 28°C</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-cyan-500/20">
                        <Wind className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs">风力</p>
                        <p className="text-white text-lg font-bold">3-4级</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">东北风</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-indigo-500/20">
                        <Cloud className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs">湿度</p>
                        <p className="text-white text-lg font-bold">85%</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">相对湿度</p>
                  </div>
                </div>
              </div>

              <div className="col-span-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4">降雨等级说明</h3>
                  <div className="space-y-3">
                    {[
                      { level: '小雨', color: 'emerald', range: '0.1-9.9mm/24h' },
                      { level: '中雨', color: 'yellow', range: '10-24.9mm/24h' },
                      { level: '大雨', color: 'orange', range: '25-49.9mm/24h' },
                      { level: '暴雨', color: 'red', range: '50-99.9mm/24h' },
                      { level: '大暴雨', color: 'purple', range: '100-249.9mm/24h' },
                      { level: '特大暴雨', color: 'rose', range: '≥250mm/24h' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full bg-${item.color}-500`} style={{ backgroundColor: item.color === 'emerald' ? '#22c55e' : item.color === 'yellow' ? '#eab308' : item.color === 'orange' ? '#f97316' : item.color === 'red' ? '#ef4444' : item.color === 'purple' ? '#a855f7' : '#f43f5e' }} />
                          <span className="text-white text-sm">{item.level}</span>
                        </div>
                        <span className="text-gray-400 text-xs">{item.range}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-orange-500/30 bg-orange-500/10 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                    <h3 className="text-orange-300 font-semibold">气象预警</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">
                    预计未来6小时内，我市将出现强降雨天气，累计降雨量可达80-120毫米，请注意防范城市内涝。
                  </p>
                  <p className="text-xs text-gray-400">发布时间: 2026-06-17 08:00</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'warning' && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-center">
                  <p className="text-blue-300 text-sm">蓝色预警</p>
                  <p className="text-2xl font-bold text-white mt-1">{warnings.filter((w) => w.level === 'blue').length}</p>
                </div>
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-center">
                  <p className="text-yellow-300 text-sm">黄色预警</p>
                  <p className="text-2xl font-bold text-white mt-1">{warnings.filter((w) => w.level === 'yellow').length}</p>
                </div>
                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 text-center">
                  <p className="text-orange-300 text-sm">橙色预警</p>
                  <p className="text-2xl font-bold text-white mt-1">{warnings.filter((w) => w.level === 'orange').length}</p>
                </div>
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-center">
                  <p className="text-red-300 text-sm">红色预警</p>
                  <p className="text-2xl font-bold text-white mt-1">{warnings.filter((w) => w.level === 'red').length}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    进行中预警 ({activeWarnings.length})
                  </h3>
                  <div className="space-y-3">
                    {activeWarnings.map((warning) => (
                      <div
                        key={warning.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <StatusBadge status={warning.level} size="sm" />
                            <span className="text-white font-medium">{warning.title}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400 mb-3 line-clamp-2">{warning.content}</p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="w-3.5 h-3.5" />
                            {warning.publishTime}
                          </div>
                          {warning.handler && (
                            <div className="flex items-center gap-1 text-cyan-400">
                              <User className="w-3.5 h-3.5" />
                              {warning.handler}
                            </div>
                          )}
                        </div>
                        <div className="mt-3 pt-3 border-t border-white/5 flex justify-end">
                          <button className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5">
                            查看详情 <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    已解除预警 ({resolvedWarnings.length})
                  </h3>
                  <div className="space-y-3">
                    {resolvedWarnings.map((warning) => (
                      <div
                        key={warning.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <StatusBadge status={warning.level} size="sm" />
                            <span className="text-white font-medium">{warning.title}</span>
                          </div>
                          <StatusBadge status="resolved" size="sm" showDot={false} />
                        </div>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-1">{warning.content}</p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="w-3.5 h-3.5" />
                            解除: {warning.resolveTime}
                          </div>
                          {warning.handler && (
                            <div className="flex items-center gap-1 text-gray-400">
                              <User className="w-3.5 h-3.5" />
                              {warning.handler}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
