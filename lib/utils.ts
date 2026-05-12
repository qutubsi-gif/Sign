import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency = 'SAR'): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M ${currency}`;
  if (value >= 1_000)     return `${(value / 1_000).toFixed(0)}K ${currency}`;
  return `${value} ${currency}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'green':  return { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/40', dot: 'bg-emerald-500' };
    case 'yellow': return { bg: 'bg-amber-500/20',   text: 'text-amber-400',   border: 'border-amber-500/40',   dot: 'bg-amber-500'   };
    case 'red':    return { bg: 'bg-red-500/20',      text: 'text-red-400',     border: 'border-red-500/40',     dot: 'bg-red-500'     };
    default:       return { bg: 'bg-slate-500/20',    text: 'text-slate-400',   border: 'border-slate-500/40',   dot: 'bg-slate-500'   };
  }
}

export function getAchievementColor(pct: number) {
  if (pct >= 100) return 'text-emerald-400';
  if (pct >= 85)  return 'text-amber-400';
  return 'text-red-400';
}

export function trendIcon(trend: number) {
  return trend >= 0 ? '↑' : '↓';
}

export function trendColor(trend: number) {
  return trend >= 0 ? 'text-emerald-400' : 'text-red-400';
}

export function achievement(actual: number, target: number) {
  return Math.round((actual / target) * 1000) / 10;
}
