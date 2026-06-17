import { useState } from 'react';
import { BarChart3, AlertTriangle, FileText, Clock, MapPin, User, Users, Package, ChevronRight, TrendingUp, Calendar, Download } from 'lucide-react';
import StatCard from '@/components/Card/StatCard';
import StatusBadge from '@/components/Status/StatusBadge';
import Chart from '@/components/Chart/Chart';
import { useAppStore } from '@/store/useAppStore';
import { emergencyEvents, monthlyStatistics } from '@/mock';

const tabs = [
  { id: 'emergency', label: '应急抢险', icon: AlertTriangle },
  { id: 'report', label: '防汛报告', icon: FileText },
];

const reportTypeMap: Record<string, string> = {
  monthly: '月报',
  quarterly: '季报',
  yearly: '年报',
  custom: '自定义',
};

export default function Statistics() {
  const reports = useAppStore((state) => state.reports);
  const addReport = useAppStore((state) => state.addReport);
  const downloadReport = useAppStore((state) => state.downloadReport);

  const [activeTab, setActiveTab] = useState('emergency');
  const [reportType, setReportType] = useState('monthly');
  const [reportPeriod, setReportPeriod] = useState('');

  const activeEvents = emergencyEvents.filter((e) => e.status !== 'resolved');
  const resolvedEvents = emergencyEvents.filter((e) => e.status === 'resolved');

  const rainfallChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { data: ['降雨量', '内涝事件'], textStyle: { color: '#9ca3af' }, top: 0 },
    xAxis: {
      type: 'category',
      data: monthlyStatistics.months,
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
    },
    yAxis: [
      {
        type: 'value',
        name: 'mm',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      },
      {
        type: 'value',
        name: '次',
        nameTextStyle: { color: '#9ca3af' },
        axisLine: { show: false },
        axisLabel: { color: '#9ca3af' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '降雨量',
        type: 'bar',
        data: monthlyStatistics.rainfall,
        barWidth: 20,
        itemStyle: {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#3E92CC' }, { offset: 1, color: '#1e40af' }] },
          borderRadius: [4, 4, 0, 0],
        },
      },
      {
        name: '内涝事件',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        data: monthlyStatistics.floodEvents,
        lineStyle: { color: '#ef4444', width: 2 },
        itemStyle: { color: '#ef4444' },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(239, 68, 68, 0.3)' }, { offset: 1, color: 'rgba(239, 68, 68, 0)' }] } },
      },
    ],
  };

  const maintenanceChart = {
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: monthlyStatistics.months,
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
    },
    yAxis: {
      type: 'value',
      name: '次',
      nameTextStyle: { color: '#9ca3af' },
      axisLine: { show: false },
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [
      {
        name: '养护次数',
        type: 'bar',
        data: monthlyStatistics.maintenanceCount,
        barWidth: 20,
        itemStyle: {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#22c55e' }, { offset: 1, color: '#15803d' }] },
          borderRadius: [4, 4, 0, 0],
        },
      },
    ],
  };

  const pieData = [
    { value: 2, name: '内涝灾害', color: '#ef4444' },
    { value: 1, name: '泵站故障', color: '#f97316' },
    { value: 1, name: '管道泄漏', color: '#eab308' },
    { value: 1, name: '井盖缺失', color: '#3E92CC' },
  ];

  const eventTypePie = {
    tooltip: { trigger: 'item', formatter: '{b}: {c}次 ({d}%)' },
    legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#9ca3af', fontSize: 12 } },
    series: [
      {
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 4, borderColor: 'rgba(0,0,0,0)', borderWidth: 2 },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' },
        },
        labelLine: { show: false },
        data: pieData.map((item) => ({ value: item.value, name: item.name, itemStyle: { color: item.color } })),
      },
    ],
  };

  const handleGenerateReport = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const typeName = reportTypeMap[reportType] || '月报';
    
    let title = '';
    let period = '';
    
    if (reportType === 'monthly') {
      period = `${year}年${month}月`;
      title = `${period}防汛工作月报`;
    } else if (reportType === 'quarterly') {
      const quarter = Math.ceil(month / 3);
      period = `${year}年第${quarter}季度`;
      title = `${period}防汛工作报告`;
    } else if (reportType === 'yearly') {
      period = `${year}年度`;
      title = `${period}防汛工作总结报告`;
    } else {
      period = reportPeriod || '自定义周期';
      title = `${period}防汛工作报告`;
    }

    addReport({
      title,
      type: typeName as any,
    });
  };

  const handleExportAllReports = () => {
    const publishedReports = reports.filter((r) => r.status === '已发布');
    if (publishedReports.length === 0) return;

    const allContent = publishedReports
      .map((r) => `=========================================\n${r.title}\n=========================================\n${r.content || ''}\n\n`)
      .join('\n');

    const blob = new Blob([allContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `防汛报告汇总_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadReport = (reportId: string) => {
    downloadReport(reportId);
  };

  const publishedCount = reports.filter((r) => r.status === '已发布').length;
  const pendingCount = reports.filter((r) => r.status === '待生成').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {activeTab === 'emergency' ? (
          <>
            <StatCard title="本月应急事件" value={emergencyEvents.length} subtitle="起" icon={AlertTriangle} color="red" />
            <StatCard title="处置中" value={activeEvents.length} subtitle="起" icon={Clock} color="yellow" />
            <StatCard title="已处置" value={resolvedEvents.length} subtitle="起" icon={BarChart3} color="green" />
            <StatCard title="投入人员" value="69" subtitle="人次" icon={Users} color="blue" />
          </>
        ) : (
          <>
            <StatCard title="累计降雨量" value="210" subtitle="mm" icon={TrendingUp} color="cyan" />
            <StatCard title="内涝事件" value="8" subtitle="起" icon={AlertTriangle} color="red" />
            <StatCard title="已发布报告" value={publishedCount} subtitle="份" icon={FileText} color="green" />
            <StatCard title="待生成报告" value={pendingCount} subtitle="份" icon={Package} color="yellow" />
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
          {activeTab === 'emergency' && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-8 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    应急事件列表
                  </h3>
                  <div className="space-y-4">
                    {emergencyEvents.map((event) => (
                      <div
                        key={event.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <StatusBadge status={event.level} size="sm" />
                            <h4 className="text-white font-medium">{event.title}</h4>
                          </div>
                          <StatusBadge status={event.status} size="sm" showDot={false} />
                        </div>
                        <p className="text-sm text-gray-400 mb-3">{event.description}</p>
                        <div className="flex items-center gap-6 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {event.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {event.startTime}
                          </span>
                          {event.team && (
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              {event.team}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            {event.personnel}人
                          </span>
                        </div>
                        {event.materials && (
                          <div className="mt-3 pt-3 border-t border-white/5">
                            <p className="text-xs text-gray-400 mb-2">使用物资：</p>
                            <div className="flex flex-wrap gap-1.5">
                              {event.materials.map((material, i) => (
                                <span key={i} className="px-2 py-0.5 rounded text-xs bg-cyan-500/10 text-cyan-300">
                                  {material}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="mt-3 flex justify-end">
                          <button className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5">
                            查看详情 <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-4 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4">事件类型分布</h3>
                  <Chart option={eventTypePie} height={200} />
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    抢险队伍
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: '抢险一队', members: 20, status: '待命' },
                      { name: '抢险二队', members: 18, status: '执行任务' },
                      { name: '抢险三队', members: 15, status: '执行任务' },
                      { name: '维修班组', members: 8, status: '执行任务' },
                      { name: '运维班组', members: 12, status: '待命' },
                    ].map((team, index) => (
                      <div key={index} className="p-3 rounded-lg bg-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                            <Users className="w-4 h-4 text-cyan-400" />
                          </div>
                          <div>
                            <p className="text-white text-sm">{team.name}</p>
                            <p className="text-xs text-gray-400">{team.members}人</p>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          team.status === '待命'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {team.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-yellow-300 font-semibold">处置时间统计</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">平均响应时间</span>
                      <span className="text-white font-mono">15 分钟</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">平均处置时间</span>
                      <span className="text-white font-mono">2.5 小时</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">处置成功率</span>
                      <span className="text-emerald-400 font-mono">92%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'report' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    降雨量与内涝事件趋势
                  </h3>
                  <Chart option={rainfallChart} height={280} />
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-emerald-400" />
                    设施养护统计
                  </h3>
                  <Chart option={maintenanceChart} height={280} />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-semibold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-cyan-400" />
                        防汛报告列表
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-sm text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <select className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-cyan-500/50">
                            <option value="month">本月</option>
                            <option value="quarter">本季度</option>
                            <option value="year">本年度</option>
                          </select>
                        </div>
                        <button
                          onClick={handleExportAllReports}
                          className="px-3 py-1.5 rounded-lg text-sm bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors flex items-center gap-1"
                        >
                          <Download className="w-4 h-4" />
                          导出报告
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {reports.map((report) => (
                        <div
                          key={report.id}
                          className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-cyan-500/20">
                              <FileText className="w-5 h-5 text-cyan-400" />
                            </div>
                            <div>
                              <p className="text-white font-medium">{report.title}</p>
                              <p className="text-xs text-gray-400 mt-0.5">
                                {report.type} · {report.date}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              report.status === '已发布'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-yellow-500/20 text-yellow-300'
                            }`}>
                              {report.status}
                            </span>
                            {report.status === '已发布' && (
                              <button
                                onClick={() => handleDownloadReport(report.id)}
                                className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-cyan-300 transition-colors"
                                title="下载报告"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-4 space-y-6">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-white font-semibold mb-4">关键指标</h3>
                    <div className="space-y-4">
                      {[
                        { label: '降雨量', value: '210 mm', change: '+35%', trend: 'up' },
                        { label: '内涝事件', value: '8 起', change: '+60%', trend: 'up' },
                        { label: '应急响应', value: '100%', change: '持平', trend: 'flat' },
                        { label: '处置完成率', value: '92%', change: '+5%', trend: 'up' },
                        { label: '设施完好率', value: '94%', change: '-2%', trend: 'down' },
                        { label: '群众满意度', value: '96%', change: '+3%', trend: 'up' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                          <span className="text-gray-400 text-sm">{item.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-white font-mono font-medium">{item.value}</span>
                            <span className={`text-xs ${
                              item.trend === 'up'
                                ? 'text-emerald-400'
                                : item.trend === 'down'
                                ? 'text-red-400'
                                : 'text-gray-400'
                            }`}>
                              {item.change}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="w-5 h-5 text-cyan-400" />
                      <h3 className="text-cyan-300 font-semibold">生成报告</h3>
                    </div>
                    <p className="text-sm text-gray-300 mb-4">
                      可根据选择的时间范围和内容，自动生成防汛工作报告。
                    </p>
                    <div className="space-y-3 mb-4">
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">报告类型</label>
                        <select
                          value={reportType}
                          onChange={(e) => setReportType(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                        >
                          <option value="monthly">月报</option>
                          <option value="quarterly">季报</option>
                          <option value="yearly">年报</option>
                          <option value="custom">自定义</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">统计周期</label>
                        <input
                          type="text"
                          value={reportPeriod}
                          onChange={(e) => setReportPeriod(e.target.value)}
                          placeholder={reportType === 'monthly' ? '如：2026年6月' : reportType === 'quarterly' ? '如：2026年第二季度' : reportType === 'yearly' ? '如：2026年度' : '选择时间范围'}
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleGenerateReport}
                      className="w-full py-2.5 rounded-lg bg-cyan-500/30 text-cyan-200 text-sm font-medium hover:bg-cyan-500/40 transition-colors flex items-center justify-center gap-1"
                    >
                      <FileText className="w-4 h-4" />
                      生成报告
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
