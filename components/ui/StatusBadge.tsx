'use client';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'green' | 'yellow' | 'red' | 'info';
  label: string;
  size?: 'sm' | 'md';
}

const styles = {
  green:  { bg: 'bg-emerald-500/15 border-emerald-500/30', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  yellow: { bg: 'bg-amber-500/15 border-amber-500/30',     text: 'text-amber-400',   dot: 'bg-amber-400'   },
  red:    { bg: 'bg-red-500/15 border-red-500/30',         text: 'text-red-400',     dot: 'bg-red-400'     },
  info:   { bg: 'bg-blue-500/15 border-blue-500/30',       text: 'text-blue-400',    dot: 'bg-blue-400'    },
};

export default function StatusBadge({ status, label, size = 'md' }: StatusBadgeProps) {
  const s = styles[status];
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full border font-medium',
      s.bg, s.text,
      size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
    )}>
      <span className={cn('rounded-full animate-pulse-slow', s.dot, size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2')} />
      {label}
    </span>
  );
}
