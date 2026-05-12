'use client';
import { ReactNode } from 'react';
import { cn, trendColor, trendIcon } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  trendLabel?: string;
  icon?: ReactNode;
  status?: 'green' | 'yellow' | 'red' | 'neutral';
  accentColor?: string;
  className?: string;
  badge?: string;
  progress?: number;
  progressLabel?: string;
}

const statusRing: Record<string, string> = {
  green:   'ring-1 ring-emerald-500/30',
  yellow:  'ring-1 ring-amber-500/30',
  red:     'ring-1 ring-red-500/30',
  neutral: 'ring-1 ring-slate-700/50',
};

const statusGlow: Record<string, string> = {
  green:   'shadow-[0_0_24px_rgba(34,197,94,0.12)]',
  yellow:  'shadow-[0_0_24px_rgba(245,158,11,0.12)]',
  red:     'shadow-[0_0_24px_rgba(239,68,68,0.15)]',
  neutral: 'shadow-card',
};

export default function KPICard({
  title, value, subtitle, trend, trendLabel, icon, status = 'neutral',
  accentColor = 'from-slate-700 to-slate-800', className, badge, progress, progressLabel,
}: KPICardProps) {
  return (
    <div className={cn(
      'relative overflow-hidden rounded-2xl p-5',
      'bg-gradient-to-br from-slate-800/80 to-slate-900/80',
      'dark:from-slate-800/80 dark:to-slate-900/80',
      'backdrop-blur-sm border border-slate-700/50',
      statusRing[status], statusGlow[status],
      'transition-all duration-300 hover:scale-[1.02] hover:shadow-card-hover group',
      'animate-fade-in',
      className
    )}>
      {/* Accent bar */}
      <div className={cn('absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r', accentColor)} />

      {/* Glass highlight */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          {badge && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-alj-red/20 text-alj-red border border-alj-red/30 mb-1">
              {badge}
            </span>
          )}
        </div>
        {icon && (
          <div className="p-2 rounded-xl bg-slate-700/60 text-slate-300 group-hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        {trend !== undefined && (
          <div className={cn('flex items-center gap-1 text-sm font-semibold', trendColor(trend))}>
            <span>{trendIcon(trend)}</span>
            <span>{Math.abs(trend)}%</span>
            {trendLabel && <span className="text-xs text-slate-400 font-normal">{trendLabel}</span>}
          </div>
        )}
      </div>

      {progress !== undefined && (
        <div className="mt-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] text-slate-400">{progressLabel || 'Target Progress'}</span>
            <span className={cn('text-[11px] font-semibold',
              progress >= 100 ? 'text-emerald-400' : progress >= 80 ? 'text-amber-400' : 'text-red-400'
            )}>{progress}%</span>
          </div>
          <div className="h-1.5 bg-slate-700/80 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-700',
                progress >= 100 ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' :
                progress >= 80  ? 'bg-gradient-to-r from-amber-500 to-amber-400' :
                'bg-gradient-to-r from-red-500 to-red-400'
              )}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
