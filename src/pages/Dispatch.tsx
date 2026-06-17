import { useState } from 'react';
import { Settings2, Package, Power, PowerOff, Play, Pause, Clock, MapPin, ArrowUpDown, Warehouse, AlertTriangle, Plus, Minus, FileText, History, X, Check, User } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import { useAppStore } from '@/store/useAppStore';
import type { FloodMaterial } from '@/types';

const tabs = [
  { id: 'dispatch', label: '泵站调度', icon: Settings2 },
  { id: 'materials', label: '防汛物资', icon: Package },
];

const dispatchSchemes = [
  { id: 1, name: '日常调度方案', description: '正常天气下的泵站运行调度', pumps: '运行2台' },
  { id: 2, name: '强降雨预案', description: '强降雨天气下的排涝调度', pumps: '水泵全开' },
  { id: 3, name: '应急排涝方案', description: '内涝应急情况下的全力排涝', pumps: '全部+备用' },
];

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#0a1929] p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Dispatch() {
  const [activeTab, setActiveTab] = useState('dispatch');
  const [selectedStationId, setSelectedStationId] = useState('ps001');
  const [selectedScheme, setSelectedScheme] = useState(1);
  const [inboundModal, setInboundModal] = useState(false);
  const [outboundModal, setOutboundModal] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<FloodMaterial | null>(null);
  const [quantity, setQuantity] = useState(100);

  const { pumpStations, materials, dispatchRecords, currentUser, togglePump, executeDispatchScheme, updateMaterialStock, applyMaterialRestock } = useAppStore();

  const selectedStation = pumpStations.find(s => s.id === selectedStationId) || pumpStations[0];
  const runningPumps = pumpStations.reduce((sum, s) => sum + s.runningPumps, 0);
  const totalPumps = pumpStations.reduce((sum, s) => sum + s.pumpCount, 0);
  const todayRecords = dispatchRecords.filter(r => r.time.startsWith('2026-06-17')).length;
  const abnormalMaterials = materials.filter(m => m.status !== 'normal');

  const handleTogglePump = (pumpId: string) => {
    togglePump(selectedStationId, pumpId);
  };

  const handleExecuteScheme = () => {
    executeDispatchScheme(selectedStationId, selectedScheme);
  };

  const openInboundModal = (material: FloodMaterial) => {
    setSelectedMaterial(material);
    setQuantity(100);
    setInboundModal(true);
  };

  const openOutboundModal = (material: FloodMaterial) => {
    setSelectedMaterial(material);
    setQuantity(50);
    setOutboundModal(true);
  };

  const handleInbound = () => {
    if (selectedMaterial && quantity > 0) {
      updateMaterialStock(selectedMaterial.id, quantity, 'in');
      setInboundModal(false);
    }
  };

  const handleOutbound = () => {
    if (selectedMaterial && quantity > 0 && quantity <= selectedMaterial.quantity) {
      updateMaterialStock(selectedMaterial.id, quantity, 'out');
      setOutboundModal(false);
    }
  };

  const handleApplyRestock = () => {
    const ids = abnormalMaterials.map(m => m.id);
    applyMaterialRestock(ids);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {activeTab === 'dispatch' ? (
          <>
            <StatCard title="可调度泵站" value={pumpStations.length} subtitle="座" icon={Settings2} color="cyan" />
            <StatCard title="运行水泵" value={runningPumps} subtitle={`/ ${totalPumps} 台`} icon={Power} color="green" />
            <StatCard title="备用泵组" value={totalPumps - runningPumps - pumpStations.reduce((s, st) => s + st.pumps.filter(p => p.status === 'fault').length, 0)} subtitle="台" icon={Pause} color="blue" />
            <StatCard title="今日调度" value={todayRecords} subtitle="次" icon={History} color="yellow" />
          </>
        ) : (
          <>
            <StatCard title="物资类别" value={new Set(materials.map(m => m.category)).size} subtitle="类" icon={Package} color="cyan" />
            <StatCard title="仓库数量" value="5" subtitle="个" icon={Warehouse} color="blue" />
            <StatCard title="库存充足" value={materials.filter(m => m.status === 'normal').length} subtitle="类" icon={Package} color="green" />
            <StatCard title="库存预警" value={abnormalMaterials.length} subtitle="类" icon={AlertTriangle} color="red" />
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
                        onClick={() => setSelectedStationId(station.id)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedStationId === station.id
                            ? 'bg-cyan-500/20 border border-cyan-500/40'
                            : 'bg-white/5 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{station.name}</span>
                          <StatusBadge status={station.status} size="sm" showDot={false} />
                        </div>
                        <div className="text-xs text-gray-400">
                          <span className="text-cyan-300 font-mono">{station.runningPumps}</span>/{station.pumpCount} 运行中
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
                        <div className="text-xs text-cyan-400">{scheme.pumps}</div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleExecuteScheme}
                    className="w-full mt-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 text-sm font-medium hover:bg-cyan-500/30 transition-colors flex items-center justify-center gap-1"
                  >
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
                        {pump.status === 'fault' ? (
                          <div className="text-center">
                            <p className="text-xs text-red-400 mb-2">设备故障，维修中</p>
                            <button className="text-xs text-cyan-400 hover:text-cyan-300">查看详情</button>
                          </div>
                        ) : (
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
                              onClick={() => handleTogglePump(pump.id)}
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
                      当前水位 {selectedStation.waterLevel}m，{selectedStation.waterLevel > 2.5 ? '已超过警戒水位，建议立即增加运行水泵。' : '接近警戒水位，建议增加运行水泵数量。'}
                    </p>
                  </div>

                  <div className="mt-3 text-xs text-gray-500 flex items-center gap-1">
                    <User className="w-3 h-3" />
                    当前操作人：<span className="text-cyan-400">{currentUser}</span>
                    <span className="mx-2">·</span>
                    <Clock className="w-3 h-3" />
                    最后更新：{selectedStation.updateTime}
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
                        <p className="text-xs text-cyan-300 mb-1 font-medium">{record.action}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {record.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {record.operator}
                          </span>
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
                      {materials.filter((m) =>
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
                          {materials.map((material) => (
                            <tr key={material.id} className="border-b border-white/5 text-white hover:bg-white/5 transition-colors">
                              <td className="px-4 py-3 font-medium">{material.name}</td>
                              <td className="px-4 py-3 text-gray-400">{material.category}</td>
                              <td className="px-4 py-3 font-mono">
                                <span className={material.quantity === 0 ? 'text-red-400' : material.status === 'insufficient' ? 'text-yellow-400' : 'text-emerald-400'}>
                                  {material.quantity}
                                </span> {material.unit}
                              </td>
                              <td className="px-4 py-3 text-gray-400">{material.warehouse}</td>
                              <td className="px-4 py-3">
                                <StatusBadge status={material.status} size="sm" />
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => openInboundModal(material)}
                                    className="p-1.5 rounded text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                                    title="入库"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => openOutboundModal(material)}
                                    disabled={material.quantity === 0}
                                    className="p-1.5 rounded text-orange-400 hover:bg-orange-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="出库"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <button className="p-1.5 rounded text-gray-400 hover:bg-white/10 transition-colors" title="详情">
                                    <FileText className="w-4 h-4" />
                                  </button>
                                </div>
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
                        { name: '中心仓库', count: materials.filter(m => m.warehouse === '中心仓库').length, status: 'normal' },
                        { name: '东区仓库', count: 4, status: 'normal' },
                        { name: '西区仓库', count: 2, status: 'insufficient' },
                        { name: '南区仓库', count: 3, status: 'normal' },
                        { name: '北区仓库', count: 1, status: 'out_of_stock' },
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

                  <div className={`rounded-xl border p-4 ${abnormalMaterials.length > 0 ? 'border-red-500/30 bg-red-500/10' : 'border-emerald-500/30 bg-emerald-500/10'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      {abnormalMaterials.length > 0 ? (
                        <AlertTriangle className="w-5 h-5 text-red-400" />
                      ) : (
                        <Check className="w-5 h-5 text-emerald-400" />
                      )}
                      <h3 className={`font-semibold ${abnormalMaterials.length > 0 ? 'text-red-300' : 'text-emerald-300'}`}>
                        {abnormalMaterials.length > 0 ? '库存预警' : '库存正常'}
                      </h3>
                    </div>
                    {abnormalMaterials.length > 0 ? (
                      <>
                        <div className="space-y-2 mb-3">
                          {abnormalMaterials.map((material) => (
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
                        <button
                          onClick={handleApplyRestock}
                          className="w-full py-2 rounded-md bg-cyan-500/20 text-cyan-300 text-sm hover:bg-cyan-500/30 transition-colors flex items-center justify-center gap-1"
                        >
                          <Plus className="w-4 h-4" />
                          申请补充物资
                        </button>
                      </>
                    ) : (
                      <p className="text-sm text-emerald-300">所有物资库存充足</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={inboundModal} onClose={() => setInboundModal(false)} title="物资入库">
        {selectedMaterial && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white font-medium">{selectedMaterial.name}</p>
              <p className="text-sm text-gray-400 mt-1">当前库存：<span className="text-cyan-300 font-mono">{selectedMaterial.quantity} {selectedMaterial.unit}</span></p>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">入库数量</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 50))}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                  className="flex-1 h-10 rounded-lg border border-white/10 bg-white/5 px-4 text-center text-white font-mono focus:outline-none focus:border-cyan-500/50"
                />
                <button
                  onClick={() => setQuantity(quantity + 50)}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-gray-400 text-sm w-10">{selectedMaterial.unit}</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <p className="text-sm text-cyan-300">
                入库后库存：<span className="font-mono font-bold">{selectedMaterial.quantity + quantity}</span> {selectedMaterial.unit}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setInboundModal(false)}
                className="flex-1 py-2.5 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleInbound}
                className="flex-1 py-2.5 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors flex items-center justify-center gap-1"
              >
                <Check className="w-4 h-4" />
                确认入库
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={outboundModal} onClose={() => setOutboundModal(false)} title="物资出库">
        {selectedMaterial && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white font-medium">{selectedMaterial.name}</p>
              <p className="text-sm text-gray-400 mt-1">当前库存：<span className="text-cyan-300 font-mono">{selectedMaterial.quantity} {selectedMaterial.unit}</span></p>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">出库数量</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 50))}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(selectedMaterial.quantity, parseInt(e.target.value) || 0)))}
                  className="flex-1 h-10 rounded-lg border border-white/10 bg-white/5 px-4 text-center text-white font-mono focus:outline-none focus:border-cyan-500/50"
                />
                <button
                  onClick={() => setQuantity(Math.min(selectedMaterial.quantity, quantity + 50))}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-gray-400 text-sm w-10">{selectedMaterial.unit}</span>
              </div>
              {quantity > selectedMaterial.quantity && (
                <p className="text-xs text-red-400 mt-2">出库数量不能超过当前库存</p>
              )}
            </div>
            <div className={`p-3 rounded-lg border ${
              selectedMaterial.quantity - quantity === 0
                ? 'bg-red-500/10 border-red-500/20'
                : selectedMaterial.quantity - quantity < 50 && selectedMaterial.unit === '袋'
                ? 'bg-yellow-500/10 border-yellow-500/20'
                : 'bg-emerald-500/10 border-emerald-500/20'
            }`}>
              <p className={`text-sm ${
                selectedMaterial.quantity - quantity === 0 ? 'text-red-300' :
                selectedMaterial.quantity - quantity < 50 && selectedMaterial.unit === '袋' ? 'text-yellow-300' : 'text-emerald-300'
              }`}>
                出库后库存：<span className="font-mono font-bold">{selectedMaterial.quantity - quantity}</span> {selectedMaterial.unit}
                {selectedMaterial.quantity - quantity === 0 && '（库存将清空）'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setOutboundModal(false)}
                className="flex-1 py-2.5 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleOutbound}
                disabled={quantity > selectedMaterial.quantity}
                className="flex-1 py-2.5 rounded-lg bg-orange-500/20 text-orange-300 hover:bg-orange-500/30 transition-colors flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check className="w-4 h-4" />
                确认出库
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
