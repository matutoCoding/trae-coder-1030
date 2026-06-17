import { useState } from 'react';
import { Building2, Waves, CircleDot, MapPin, Search, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import { facilityStats, pumpStations, manholeCovers, pipelineMonitors, floodPoints } from '@/mock';

const tabs = [
  { id: 'pump', label: '泵站', icon: Waves },
  { id: 'pipeline', label: '管网', icon: CircleDot },
  { id: 'manhole', label: '井盖', icon: CircleDot },
  { id: 'flood', label: '易涝点', icon: MapPin },
];

export default function Facilities() {
  const [activeTab, setActiveTab] = useState('pump');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          title="泵站总数"
          value={facilityStats.pumpStations}
          subtitle="座"
          icon={Waves}
          color="cyan"
          trend={{ value: 0, isUp: true }}
        />
        <StatCard
          title="管网长度"
          value={facilityStats.pipelines}
          subtitle="公里"
          icon={CircleDot}
          color="blue"
          trend={{ value: 2.5, isUp: true }}
        />
        <StatCard
          title="井盖数量"
          value={facilityStats.manholeCovers}
          subtitle="座"
          icon={Building2}
          color="green"
          trend={{ value: 5, isUp: true }}
        />
        <StatCard
          title="易涝点"
          value={facilityStats.floodPoints}
          subtitle="处"
          icon={MapPin}
          color="yellow"
          trend={{ value: 0, isUp: true }}
        />
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <div className="flex gap-1">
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

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索设施名称..."
                className="h-9 w-56 rounded-lg border border-white/10 bg-white/5 pl-9 pr-4 text-sm text-white placeholder-gray-500 focus:border-cyan-500/50 focus:outline-none"
              />
            </div>
            <button className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 transition-colors">
              <Filter className="h-4 w-4" />
              筛选
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {activeTab === 'pump' && (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">泵站名称</th>
                  <th className="px-4 py-3 font-medium">位置</th>
                  <th className="px-4 py-3 font-medium">状态</th>
                  <th className="px-4 py-3 font-medium">水泵数</th>
                  <th className="px-4 py-3 font-medium">运行中</th>
                  <th className="px-4 py-3 font-medium">水位(m)</th>
                  <th className="px-4 py-3 font-medium">流量(m³/h)</th>
                  <th className="px-4 py-3 font-medium">更新时间</th>
                  <th className="px-4 py-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {pumpStations.map((station) => (
                  <tr
                    key={station.id}
                    className="border-b border-white/5 text-white transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3 font-medium">{station.name}</td>
                    <td className="px-4 py-3 text-gray-400">{station.location}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={station.status} />
                    </td>
                    <td className="px-4 py-3 font-mono">{station.pumpCount}</td>
                    <td className="px-4 py-3 font-mono text-cyan-300">{station.runningPumps}</td>
                    <td className="px-4 py-3 font-mono">{station.waterLevel.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono">{station.inflow.toFixed(1)}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{station.updateTime}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-300 hover:bg-red-500/10 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'pipeline' && (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">监测点名称</th>
                  <th className="px-4 py-3 font-medium">位置</th>
                  <th className="px-4 py-3 font-medium">状态</th>
                  <th className="px-4 py-3 font-medium">液位(m)</th>
                  <th className="px-4 py-3 font-medium">流量(m³/h)</th>
                  <th className="px-4 py-3 font-medium">压力(MPa)</th>
                  <th className="px-4 py-3 font-medium">更新时间</th>
                  <th className="px-4 py-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {pipelineMonitors.map((monitor) => (
                  <tr
                    key={monitor.id}
                    className="border-b border-white/5 text-white transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3 font-medium">{monitor.name}</td>
                    <td className="px-4 py-3 text-gray-400">{monitor.location}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={monitor.status} />
                    </td>
                    <td className="px-4 py-3 font-mono">{monitor.liquidLevel.toFixed(2)}</td>
                    <td className="px-4 py-3 font-mono">{monitor.flowRate.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono">{monitor.pressure.toFixed(2)}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{monitor.updateTime}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'manhole' && (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">编号</th>
                  <th className="px-4 py-3 font-medium">位置</th>
                  <th className="px-4 py-3 font-medium">类型</th>
                  <th className="px-4 py-3 font-medium">状态</th>
                  <th className="px-4 py-3 font-medium">直径(mm)</th>
                  <th className="px-4 py-3 font-medium">安装日期</th>
                  <th className="px-4 py-3 font-medium">上次检查</th>
                  <th className="px-4 py-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {manholeCovers.map((cover) => (
                  <tr
                    key={cover.id}
                    className="border-b border-white/5 text-white transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3 font-mono font-medium">{cover.code}</td>
                    <td className="px-4 py-3 text-gray-400">{cover.location}</td>
                    <td className="px-4 py-3 text-gray-300">{cover.type}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={cover.status} />
                    </td>
                    <td className="px-4 py-3 font-mono">{cover.diameter}</td>
                    <td className="px-4 py-3 text-gray-400">{cover.installDate}</td>
                    <td className="px-4 py-3 text-gray-400">{cover.lastCheck}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'flood' && (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">易涝点名称</th>
                  <th className="px-4 py-3 font-medium">位置</th>
                  <th className="px-4 py-3 font-medium">风险等级</th>
                  <th className="px-4 py-3 font-medium">当前水深(m)</th>
                  <th className="px-4 py-3 font-medium">更新时间</th>
                  <th className="px-4 py-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {floodPoints.map((point) => (
                  <tr
                    key={point.id}
                    className="border-b border-white/5 text-white transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3 font-medium">{point.name}</td>
                    <td className="px-4 py-3 text-gray-400">{point.location}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={point.riskLevel} />
                    </td>
                    <td className="px-4 py-3 font-mono">{point.waterDepth.toFixed(2)}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{point.updateTime}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 p-4">
          <p className="text-sm text-gray-400">
            共 {activeTab === 'pump' ? pumpStations.length : activeTab === 'pipeline' ? pipelineMonitors.length : activeTab === 'manhole' ? manholeCovers.length : floodPoints.length} 条记录
          </p>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 transition-colors">
              ‹
            </button>
            <button className="h-8 w-8 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              1
            </button>
            <button className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 transition-colors">
              2
            </button>
            <button className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 transition-colors">
              3
            </button>
            <button className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 transition-colors">
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
