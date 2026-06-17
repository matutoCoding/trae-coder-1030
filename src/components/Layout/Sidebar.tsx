import { Link, useLocation } from 'react-router-dom';
import {
  Building2,
  Waves,
  Network,
  AlertTriangle,
  Settings2,
  Wrench,
  BarChart3,
  Droplets,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const menuItems = [
  { path: '/facilities', label: '排水设施', icon: Building2 },
  { path: '/pump-station', label: '泵站监控', icon: Waves },
  { path: '/pipeline', label: '管网监测', icon: Network },
  { path: '/warning', label: '积水预警', icon: AlertTriangle },
  { path: '/dispatch', label: '调度指挥', icon: Settings2 },
  { path: '/maintenance', label: '设施维护', icon: Wrench },
  { path: '/statistics', label: '防汛统计', icon: BarChart3 },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        'h-screen flex flex-col bg-gradient-to-b from-[#0A2463] to-[#061539] text-white transition-all duration-300 flex-shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="h-16 flex items-center justify-center border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-400 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-[#0A2463]" />
          </div>
          {!collapsed && <span className="text-lg font-bold">智慧水务</span>}
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border-l-2 border-cyan-400'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  )}
                >
                  <Icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-cyan-300' : 'group-hover:text-cyan-300')} />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-2 border-t border-white/10">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
}
