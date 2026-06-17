import { useState } from 'react';
import { Wrench, CircleDot, Calendar, Clock, User, MapPin, AlertTriangle, ChevronRight, CheckCircle2, Plus, FileText, Hammer } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import { maintenanceRecords, manholeCovers } from '@/mock';

const tabs = [
  { id: 'pipeline', label: '管道养护', icon: Wrench },
  { id: 'manhole', label: '井盖管理', icon: CircleDot },
];

export default function Maintenance() {
  const [activeTab, setActiveTab] = useState('pipeline');

  const pipelineMaintenances = maintenanceRecords.filter((r) => r.type === 'pipeline');
  const pumpMaintenances = maintenanceRecords.filter((r) => r.type === 'pump');

  const normalCovers = manholeCovers.filter((m) => m.status === 'normal').length;
  const abnormalCovers = manholeCovers.filter((m) => m.status !== 'normal').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {activeTab === 'pipeline' ? (
          <>
            <StatCard title="本月养护任务" value={maintenanceRecords.length} subtitle="项" icon={Wrench} color="cyan" />
            <StatCard title="已完成" value={maintenanceRecords.filter((r) => r.status === 'completed').length} subtitle="项" icon={CheckCircle2} color="green" />
            <StatCard title="进行中" value={maintenanceRecords.filter((r) => r.status === 'in_progress').length} subtitle="项" icon={Hammer} color="blue" />
            <StatCard title="待处理" value={maintenanceRecords.filter((r) => r.status === 'pending').length} subtitle="项" icon={Calendar} color="yellow" />
          </>
        ) : (
          <>
            <StatCard title="井盖总数" value={manholeCovers.length} subtitle="座" icon={CircleDot} color="cyan" />
            <StatCard title="正常" value={normalCovers} subtitle="座" icon={CheckCircle2} color="green" />
            <StatCard title="异常" value={abnormalCovers} subtitle="座" icon={AlertTriangle} color="red" />
            <StatCard title="待修复" value={manholeCovers.filter((m) => m.status === 'missing' || m.status === 'damaged').length} subtitle="座" icon={Wrench} color="yellow" />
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
          {activeTab === 'pipeline' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-8 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-cyan-400" />
                      养护工作计划
                    </h3>
                    <button className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                      <Plus className="w-4 h-4" />
                      新增计划
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {['一', '二', '三', '四', '五', '六', '日'].map((day, i) => (
                      <div key={i} className="text-center text-xs text-gray-400 py-1">
                        周{day}
                      </div>
                    ))}
                    {Array.from({ length: 35 }, (_, i) => {
                      const day = i - 2;
                      const isCurrentMonth = day > 0 && day <= 30;
                      const hasTask = [5, 8, 12, 15, 18, 22, 25, 28].includes(day);
                      const isToday = day === 17;
                      return (
                        <div
                          key={i}
                          className={`aspect-square flex flex-col items-center justify-center rounded-lg text-xs transition-colors ${
                            isCurrentMonth
                              ? hasTask
                                ? 'bg-cyan-500/20 text-cyan-300 cursor-pointer hover:bg-cyan-500/30'
                                : isToday
                                ? 'bg-white/10 text-white font-bold ring-2 ring-cyan-500'
                                : 'text-gray-400 hover:bg-white/5 cursor-pointer'
                              : 'text-gray-600'
                          }`}
                        >
                          <span>{day > 0 ? day : ''}</span>
                          {hasTask && isCurrentMonth && (
                            <span className="w-1 h-1 rounded-full bg-cyan-400 mt-0.5" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <FileText className="w-5 h-5 text-cyan-400" />
                      养护记录
                    </h3>
                    <div className="flex gap-2">
                      {['全部', '管道', '泵站', '井盖'].map((filter, i) => (
                        <button
                          key={i}
                          className={`px-3 py-1 rounded-md text-xs transition-colors ${
                            i === 0
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {maintenanceRecords.map((record) => (
                      <div
                        key={record.id}
                        className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <StatusBadge status={record.status} size="sm" />
                            <span className="text-white font-medium">{record.targetName}</span>
                          </div>
                          <span className="text-xs text-gray-500 px-2 py-0.5 rounded bg-white/5">
                            {record.type === 'pipeline' ? '管道养护' : record.type === 'pump' ? '泵站维护' : '井盖维修'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">{record.content}</p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1 text-gray-500">
                              <User className="w-3.5 h-3.5" />
                              {record.operator}
                            </span>
                            <span className="flex items-center gap-1 text-gray-500">
                              <Clock className="w-3.5 h-3.5" />
                              {record.startTime}
                            </span>
                          </div>
                          <button className="text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5">
                            详情 <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {record.result && (
                          <div className="mt-3 pt-3 border-t border-white/5">
                            <p className="text-xs text-gray-400">
                              <span className="text-emerald-400">处理结果：</span>
                              {record.result}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-4 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4">管道健康评分</h3>
                  <div className="space-y-4">
                    {[
                      { name: '东干线', score: 85, level: '良好' },
                      { name: '西干线', score: 72, level: '一般' },
                      { name: '南干线', score: 58, level: '较差' },
                      { name: '北干线', score: 90, level: '优秀' },
                      { name: '中心干管', score: 65, level: '一般' },
                      { name: '老城区管网', score: 42, level: '差' },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-300">{item.name}</span>
                          <span className={`text-sm font-mono ${
                            item.score >= 80 ? 'text-emerald-400' :
                            item.score >= 60 ? 'text-yellow-400' : 'text-red-400'
                          }`}>
                            {item.score}分 - {item.level}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              item.score >= 80 ? 'bg-emerald-500' :
                              item.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4">进行中任务</h3>
                  <div className="space-y-3">
                    {maintenanceRecords.filter((r) => r.status === 'in_progress').map((record) => (
                      <div key={record.id} className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{record.targetName}</span>
                          <StatusBadge status="in_progress" size="sm" showDot={false} />
                        </div>
                        <p className="text-xs text-gray-400 mb-2">{record.content}</p>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500 flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {record.operator}
                          </span>
                          <span className="text-cyan-400">进行中</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'manhole' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-8">
                <div className="rounded-xl border border-white/10 bg-white/5">
                  <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <CircleDot className="w-5 h-5 text-cyan-400" />
                      井盖列表
                    </h3>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-sm bg-white/5 text-gray-300 hover:bg-white/10 transition-colors">
                        全部 ({manholeCovers.length})
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-sm bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors">
                        异常 ({abnormalCovers})
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-left text-gray-400">
                          <th className="px-4 py-3 font-medium">编号</th>
                          <th className="px-4 py-3 font-medium">位置</th>
                          <th className="px-4 py-3 font-medium">类型</th>
                          <th className="px-4 py-3 font-medium">状态</th>
                          <th className="px-4 py-3 font-medium">直径</th>
                          <th className="px-4 py-3 font-medium">上次检查</th>
                          <th className="px-4 py-3 font-medium">操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {manholeCovers.map((cover) => (
                          <tr key={cover.id} className="border-b border-white/5 text-white hover:bg-white/5 transition-colors">
                            <td className="px-4 py-3 font-mono">{cover.code}</td>
                            <td className="px-4 py-3 text-gray-400">{cover.location}</td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-0.5 rounded text-xs bg-white/10 text-gray-300">
                                {cover.type}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge status={cover.status} size="sm" />
                            </td>
                            <td className="px-4 py-3 font-mono text-gray-400">{cover.diameter}mm</td>
                            <td className="px-4 py-3 text-gray-400">{cover.lastCheck}</td>
                            <td className="px-4 py-3">
                              {cover.status !== 'normal' ? (
                                <button className="text-xs px-2 py-1 rounded bg-orange-500/20 text-orange-300 hover:bg-orange-500/30 transition-colors">
                                  报修
                                </button>
                              ) : (
                                <button className="text-xs text-cyan-400 hover:text-cyan-300">
                                  详情
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="col-span-4 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    井盖分布
                  </h3>
                  <div className="relative h-48 rounded-lg bg-gradient-to-br from-slate-900/50 to-slate-800/30 overflow-hidden">
                    <div className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(56, 189, 248, 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(56, 189, 248, 0.3) 1px, transparent 1px)
                        `,
                        backgroundSize: '25px 25px',
                      }}
                    />
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
                      {[
                        { x: 30, y: 40, status: 'normal' },
                        { x: 80, y: 60, status: 'missing' },
                        { x: 50, y: 100, status: 'damaged' },
                        { x: 120, y: 30, status: 'normal' },
                        { x: 150, y: 80, status: 'tilted' },
                        { x: 100, y: 120, status: 'normal' },
                        { x: 170, y: 50, status: 'normal' },
                        { x: 60, y: 140, status: 'missing' },
                      ].map((point, i) => {
                        const colors = {
                          normal: '#22c55e',
                          missing: '#ef4444',
                          damaged: '#f97316',
                          tilted: '#eab308',
                        };
                        return (
                          <g key={i}>
                            <circle cx={point.x} cy={point.y} r="6" fill={colors[point.status as keyof typeof colors]} opacity="0.3">
                              {point.status !== 'normal' && (
                                <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
                              )}
                            </circle>
                            <circle cx={point.x} cy={point.y} r="3" fill={colors[point.status as keyof typeof colors]} />
                          </g>
                        );
                      })}
                    </svg>
                    <div className="absolute bottom-2 left-2 flex items-center gap-2 text-xs bg-black/30 rounded px-2 py-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-gray-300">正常</span>
                      <span className="w-2 h-2 rounded-full bg-red-500 ml-2" />
                      <span className="text-gray-300">异常</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <h3 className="text-red-300 font-semibold">异常井盖</h3>
                  </div>
                  <div className="space-y-3">
                    {manholeCovers.filter((m) => m.status !== 'normal').map((cover) => (
                      <div key={cover.id} className="p-3 rounded-lg bg-black/20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{cover.code}</span>
                          <StatusBadge status={cover.status} size="sm" showDot={false} />
                        </div>
                        <p className="text-xs text-gray-400 mb-2">{cover.location}</p>
                        <button className="w-full py-1.5 rounded text-xs bg-orange-500/30 text-orange-300 hover:bg-orange-500/40 transition-colors">
                          安排维修
                        </button>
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
