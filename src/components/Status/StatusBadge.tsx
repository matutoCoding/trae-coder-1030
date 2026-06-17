import { cn } from '@/lib/utils';

type StatusType =
  | 'running'
  | 'standby'
  | 'fault'
  | 'offline'
  | 'normal'
  | 'warning'
  | 'alarm'
  | 'low'
  | 'medium'
  | 'high'
  | 'severe'
  | 'blue'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'active'
  | 'resolved'
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'insufficient'
  | 'out_of_stock'
  | 'missing'
  | 'damaged'
  | 'tilted'
  | 'general'
  | 'major'
  | 'responding'
  | 'processing';

const statusConfig: Record<StatusType, { label: string; color: string; dot: string }> = {
  running: { label: '运行中', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-400' },
  standby: { label: '备用', color: 'bg-blue-500/15 text-blue-300 border-blue-500/30', dot: 'bg-blue-400' },
  fault: { label: '故障', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  offline: { label: '离线', color: 'bg-gray-500/15 text-gray-400 border-gray-500/30', dot: 'bg-gray-400' },
  normal: { label: '正常', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-400' },
  warning: { label: '预警', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400 animate-pulse' },
  alarm: { label: '告警', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  low: { label: '低风险', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-400' },
  medium: { label: '中风险', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400' },
  high: { label: '高风险', color: 'bg-orange-500/15 text-orange-300 border-orange-500/30', dot: 'bg-orange-400 animate-pulse' },
  severe: { label: '严重', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  blue: { label: '蓝色预警', color: 'bg-blue-500/15 text-blue-300 border-blue-500/30', dot: 'bg-blue-400' },
  yellow: { label: '黄色预警', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400' },
  orange: { label: '橙色预警', color: 'bg-orange-500/15 text-orange-300 border-orange-500/30', dot: 'bg-orange-400 animate-pulse' },
  red: { label: '红色预警', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  active: { label: '进行中', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  resolved: { label: '已解除', color: 'bg-gray-500/15 text-gray-400 border-gray-500/30', dot: 'bg-gray-400' },
  pending: { label: '待处理', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400' },
  in_progress: { label: '进行中', color: 'bg-blue-500/15 text-blue-300 border-blue-500/30', dot: 'bg-blue-400 animate-pulse' },
  completed: { label: '已完成', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-400' },
  insufficient: { label: '库存不足', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400' },
  out_of_stock: { label: '缺货', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400' },
  missing: { label: '缺失', color: 'bg-red-500/15 text-red-300 border-red-500/30', dot: 'bg-red-400 animate-pulse' },
  damaged: { label: '损坏', color: 'bg-orange-500/15 text-orange-300 border-orange-500/30', dot: 'bg-orange-400' },
  tilted: { label: '倾斜', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400' },
  general: { label: '一般', color: 'bg-blue-500/15 text-blue-300 border-blue-500/30', dot: 'bg-blue-400' },
  major: { label: '重大', color: 'bg-orange-500/15 text-orange-300 border-orange-500/30', dot: 'bg-orange-400' },
  responding: { label: '响应中', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30', dot: 'bg-yellow-400 animate-pulse' },
  processing: { label: '处置中', color: 'bg-blue-500/15 text-blue-300 border-blue-500/30', dot: 'bg-blue-400 animate-pulse' },
};

interface StatusBadgeProps {
  status: StatusType;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, showDot = true, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.normal;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium',
        size === 'sm' ? 'text-xs' : 'text-sm',
        config.color
      )}
    >
      {showDot && <span className={cn('h-2 w-2 rounded-full', config.dot)} />}
      {config.label}
    </span>
  );
}
