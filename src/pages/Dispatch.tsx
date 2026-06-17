import { useState } from 'react';
import { Settings2, Package, Power, PowerOff, Play, Pause, Clock, MapPin, ArrowUpDown, Warehouse, AlertTriangle, Plus, Minus, FileText, History } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import { pumpStations, floodMaterials } from '@/mock';

const tabs = [
  { id: 'dispatch', label: '泵站调度', icon: Settings2 },
  { id: 'materials', label: '防汛物资', icon: Package },
];

const dispatchSchemes = [
  { id: 1, name: '日常调度方案', description: '正常天气下的泵站运行调度', pumps: 2 },
  { id: 2, name: '强降雨预案', description: '强降雨天气下的排涝调度', pumps: '全开' },
  { id: 3, name: '应急排涝方案', description: '内涝应急情况下的全力排涝', pumps: '全部+备用' },
];

const dispatchRecords = [
  { id: 1, time: '2026-06-17 10:30', station: '城东泵站', action: '启动3号泵', operator: '李调度', status: 'completed' },
  { id: 2, time: '2026-06-17 09:15', station: '中心泵站', action: '启动5号泵', operator: '王调度', status: 'completed' },
  { id: 3, time: '2026-06-17 08:45', station: '城北泵站', action: '切换至应急模式', operator: '张指挥', status: 'completed' },
  { id: 4, time: '2026-06-17 07:20', station: '城西泵站', action: '启动2号泵', operator: '李调度', status: 'completed' },
];

export default function Dispatch() {
  const [activeTab, setActiveTab] = useState('dispatch');
  const [selectedStation, setSelectedStation] = useState(pumpStations[0]);
  const [selectedScheme, setSelectedScheme] = useState(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {activeTab === 'dispatch' ? (
          <>
            <StatCard title="可调度泵站" value="10" subtitle="座" icon={Settings2} color="cyan" />
            <StatCard title="运行水泵" value="18" subtitle="台" icon={Power} color="green" />
            <StatCard title="备用泵组" value="8" subtitle="台" icon={Pause} color="blue" />
            <StatCard title="今日调度" value="12" subtitle="次" icon={History} color="yellow" />
          </>
        ) : (
          <>
            <StatCard title="物资类别" value="8" subtitle="类" icon={Package} color="cyan" />
            <StatCard title="仓库数量" value="5" subtitle="个" icon={Warehouse} color="blue" />
            <StatCard title="库存充足" value="6" subtitle="类" icon={Package} color="green" />
            <StatCard title="库存预警" value="2" subtitle="类" icon={AlertTriangle} color="red" />
          </>
        )}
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
          {activeTab === 'dispatch' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-3 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-white font-semibold mb-3 text-sm">选择泵站</h3>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto">
                    {pumpStations.map((station) => (
                      <button
                        key={station.id}
                        onClick={() => setSelectedStation(station)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedStation.id === station.id
                            ? 'bg-cyan-500/20 border border-cyan-500/40'
                            : 'bg-white/5 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{station.name}</span>
                          <StatusBadge status={station.status} size="sm" showDot={false} />
                        </div>
                        <div className="text-xs text-gray-400">
                          {station.runningPumps}/{station.pumpCount} 运行中
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-white font-semibold mb-3 text-sm">调度方案</h3>
                  <div className="space-y-2">
                    {dispatchSchemes.map((scheme) => (
                      <button
                        key={scheme.id}
                        onClick={() => setSelectedScheme(scheme.id)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedScheme === scheme.id
                            ? 'bg-cyan-500/20 border border-cyan-500/40'
                            : 'bg-white/5 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <div className="text-white text-sm font-medium mb-1">{scheme.name}</div>
                        <div className="text-xs text-gray-400 mb-1">{scheme.description}</div>
                        <div className="text-xs text-cyan-400">运行水泵: {scheme.pumps}</div>
                      </button>
                    ))}
                  </div>
                  <button className="w-full mt-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 text-sm font-medium hover:bg-cyan-500/30 transition-colors flex items-center justify-center gap-1">
                    <Play className="w-4 h-4" />
                    执行方案
                  </button>
                </div>
              </div>

              <div className="col-span-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-bold text-white">{selectedStation.name}</h2>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        {selectedStation.location}
                      </p>
                    </div>
                    <StatusBadge status={selectedStation.status} />
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className="p-3 rounded-lg bg-white/5 text-center">
                      <p className="text-gray-400 text-xs mb-1">当前水位</p>
                      <p className="text-xl font-bold text-cyan-300 font-mono">{selectedStation.waterLevel}m</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 text-center">
                      <p className="text-gray-400 text-xs mb-1">进水流量</p>
                      <p className="text-xl font-bold text-blue-300 font-mono">{selectedStation.inflow}m³/h</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 text-center">
                      <p className="text-gray-400 text-xs mb-1">出水流量</p>
                      <p className="text-xl font-bold text-emerald-300 font-mono">{selectedStation.outflow}m³/h</p>
                    </div>
                  </div>

                  <h4 className="text-white text-sm font-medium mb-3">水泵控制</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedStation.pumps.map((pump) => (
                      <div key={pump.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium">{pump.name}</span>
                          <StatusBadge status={pump.status} size="sm" />
                        </div>
                        {pump.status !== 'fault' ? (
                          <>
                            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                              <div className="text-gray-400">
                                流量: <span className="text-cyan-300 font-mono">{pump.flowRate}m³/h</span>
                              </div>
                              <div className="text-gray-400">
                                功率: <span className="text-yellow-300 font-mono">{pump.power}kW</span>
                              </div>
                            </div>
                            <button
                              className={`w-full py-2 rounded-md text-sm font-medium flex items-center justify-center gap-1 transition-colors ${
                                pump.status === 'running'
                                  ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
                                  : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                              }`}
                            >
                              {pump.status === 'running' ? (
                                <><PowerOff className="w-4 h-4" /> 停止</>
                              ) : (
                                <><Power className="w-4 h-4" /> 启动</>
                              )}
                            </button>
                          </>
                        ) : (
                          <div className="text-center">
                            <p className="text-xs text-red-400 mb-2">设备故障，维修中</p>
                            <button className="text-xs text-cyan-400 hover:text-cyan-300">查看详情</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span className="text-yellow-300 text-sm font-medium">调度提醒</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      当前水位 {selectedStation.waterLevel}m，接近警戒水位，建议增加运行水泵数量。
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <History className="w-4 h-4 text-cyan-400" />
                    调度记录
                  </h3>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto">
                    {dispatchRecords.map((record) => (
                      <div key={record.id} className="p-3 rounded-lg bg-white/5 border-l-2 border-cyan-500/50">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{record.station}</span>
                          <StatusBadge status={record.status as any} size="sm" showDot={false} />
                        </div>
                        <p className="text-xs text-cyan-300 mb-1">{record.action}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {record.time}
                          </span>
                          <span>{record.operator}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-6">
              <div className="grid grid-cols-5 gap-4">
                {['抢险物资', '设备', '防护用品', '工具', '其他'].map((category, index) => (
                  <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors cursor-pointer">
                    <p className="text-gray-400 text-sm">{category}</p>
                    <p className="text-2xl font-bold text-white mt-2">
                      {floodMaterials.filter((m) =>
                        category === '抢险物资' ? m.category === '抢险物资' :
                        category === '设备' ? m.category === '设备' :
                        category === '防护用品' ? m.category === '防护用品' :
                        category === '工具' ? m.category === '工具' : true
                      ).length}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">个品类</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8">
                  <div className="rounded-xl border border-white/10 bg-white/5">
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                      <h3 className="text-white font-semibold flex items-center gap-2">
                        <Package className="w-5 h-5 text-cyan-400" />
                        物资库存列表
                      </h3>
                      <div className="flex gap-2">
                        <button className="px-3 py-1.5 rounded-lg text-sm bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          入库
                        </button>
                        <button className="px-3 py-1.5 rounded-lg text-sm bg-orange-500/20 text-orange-300 hover:bg-orange-500/30 transition-colors flex items-center gap-1">
                          <Minus className="w-4 h-4" />
                          出库
                        </button>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-left text-gray-400">
                            <th className="px-4 py-3 font-medium">物资名称</th>
                            <th className="px-4 py-3 font-medium">类别</th>
                            <th className="px-4 py-3 font-medium">库存数量</th>
                            <th className="px-4 py-3 font-medium">存放仓库</th>
                            <th className="px-4 py-3 font-medium">状态</th>
                            <th className="px-4 py-3 font-medium">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {floodMaterials.map((material) => (
                            <tr key={material.id} className="border-b border-white/5 text-white hover:bg-white/5 transition-colors">
                              <td className="px-4 py-3 font-medium">{material.name}</td>
                              <td className="px-4 py-3 text-gray-400">{material.category}</td>
                              <td className="px-4 py-3 font-mono">
                                {material.quantity} {material.unit}
                              </td>
                              <td className="px-4 py-3 text-gray-400">{material.warehouse}</td>
                              <td className="px-4 py-3">
                                <StatusBadge status={material.status} size="sm" />
                              </td>
                              <td className="px-4 py-3">
                                <button className="text-cyan-400 hover:text-cyan-300 text-xs flex items-center gap-0.5">
                                  <FileText className="w-3.5 h-3.5" />
                                  详情
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="col-span-4 space-y-6">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-cyan-400" />
                      仓库分布
                    </h3>
                    <div className="space-y-3">
                      {[
                        { name: '中心仓库', count: 15, status: 'normal' },
                        { name: '东区仓库', count: 8, status: 'normal' },
                        { name: '西区仓库', count: 6, status: 'insufficient' },
                        { name: '南区仓库', count: 10, status: 'normal' },
                        { name: '北区仓库', count: 5, status: 'out_of_stock' },
                      ].map((warehouse, index) => (
                        <div key={index} className="p-3 rounded-lg bg-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Warehouse className="w-4 h-4 text-gray-400" />
                            <span className="text-white text-sm">{warehouse.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400 text-xs">{warehouse.count}类</span>
                            <StatusBadge status={warehouse.status as any} size="sm" showDot={false} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      <h3 className="text-red-300 font-semibold">库存预警</h3>
                    </div>
                    <div className="space-y-2">
                      {floodMaterials.filter((m) => m.status !== 'normal').map((material) => (
                        <div key={material.id} className="p-2 rounded-md bg-black/20 flex items-center justify-between">
                          <span className="text-white text-sm">{material.name}</span>
                          <span className={`text-xs ${
                            material.status === 'out_of_stock' ? 'text-red-400' : 'text-yellow-400'
                          }`}>
                            {material.quantity} {material.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-3 py-2 rounded-md bg-red-500/20 text-red-300 text-sm hover:bg-red-500/30 transition-colors">
                      申请补充物资
                    </button>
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
