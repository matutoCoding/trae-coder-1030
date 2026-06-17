import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; isUp: boolean };
  color?: 'cyan' | 'green' | 'yellow' | 'red' | 'blue' | 'orange';
}

export default function StatCard({ title, value, subtitle, icon: Icon, trend, color = 'cyan' }: StatCardProps) {
  const colorClasses = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 text-cyan-300 border-cyan-500/30',
    green: 'from-emerald-500/20 to-emerald-500/5 text-emerald-300 border-emerald-500/30',
    yellow: 'from-yellow-500/20 to-yellow-500/5 text-yellow-300 border-yellow-500/30',
    red: 'from-red-500/20 to-red-500/5 text-red-300 border-red-500/30',
    blue: 'from-blue-500/20 to-blue-500/5 text-blue-300 border-blue-500/30',
    orange: 'from-orange-500/20 to-orange-500/5 text-orange-300 border-orange-500/30',
  };

  const iconBgClasses = {
    cyan: 'bg-cyan-500/20 text-cyan-300',
    green: 'bg-emerald-500/20 text-emerald-300',
    yellow: 'bg-yellow-500/20 text-yellow-300',
    red: 'bg-red-500/20 text-red-300',
    blue: 'bg-blue-500/20 text-blue-300',
    orange: 'bg-orange-500/20 text-orange-300',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border bg-gradient-to-br p-5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/10',
        colorClasses[color]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-300/80">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white font-mono">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
          {trend && (
            <div className={cn('mt-2 flex items-center gap-1 text-xs', trend.isUp ? 'text-emerald-400' : 'text-red-400')}>
              <span>{trend.isUp ? '↑' : '↓'}</span>
              <span>{trend.value}% 较昨日</span>
            </div>
          )}
        </div>
        <div className={cn('rounded-lg p-3', iconBgClasses[color])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
    </div>
  );
}
