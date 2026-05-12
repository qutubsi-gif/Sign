'use client';
import { useState } from 'react';
import {
  LayoutDashboard, Globe, Car, Users, Package, Star, Truck,
  Bell, Brain, FileText, ChevronLeft, ChevronRight, Settings, LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLang } from '@/contexts/LanguageContext';

export type ActiveSection =
  | 'executive' | 'regional' | 'vehicles' | 'associates'
  | 'accessories' | 'nps' | 'delivery' | 'alerts' | 'ai' | 'reports';

interface NavItem {
  id: ActiveSection;
  labelEn: string;
  labelAr: string;
  icon: React.ElementType;
  badge?: number;
  badgeColor?: string;
}

const navItems: NavItem[] = [
  { id: 'executive',   labelEn: 'Executive Summary',    labelAr: 'الملخص التنفيذي',       icon: LayoutDashboard },
  { id: 'regional',    labelEn: 'Regional Overview',    labelAr: 'نظرة إقليمية',           icon: Globe },
  { id: 'vehicles',    labelEn: 'Vehicle Sales',        labelAr: 'مبيعات السيارات',         icon: Car },
  { id: 'associates',  labelEn: 'Sales Associates',     labelAr: 'مندوبو المبيعات',         icon: Users },
  { id: 'accessories', labelEn: 'Accessories Sales',    labelAr: 'مبيعات الملحقات',         icon: Package },
  { id: 'nps',         labelEn: 'NPS Dashboard',        labelAr: 'مؤشر رضا العملاء',        icon: Star },
  { id: 'delivery',    labelEn: 'Delivery Tracking',    labelAr: 'تتبع التسليم',            icon: Truck },
  { id: 'alerts',      labelEn: 'Smart Alerts',         labelAr: 'التنبيهات الذكية',        icon: Bell,  badge: 4, badgeColor: 'bg-red-500' },
  { id: 'ai',          labelEn: 'AI Insights',          labelAr: 'تحليلات الذكاء الاصطناعي', icon: Brain, badge: 2, badgeColor: 'bg-amber-500' },
  { id: 'reports',     labelEn: 'Reports & Export',     labelAr: 'التقارير والتصدير',       icon: FileText },
];

interface SidebarProps {
  active: ActiveSection;
  onNavigate: (s: ActiveSection) => void;
}

export default function Sidebar({ active, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { lang, t } = useLang();

  return (
    <aside className={cn(
      'relative flex flex-col bg-alj-navy border-e border-slate-800/80',
      'transition-all duration-300 ease-in-out z-20',
      collapsed ? 'w-16' : 'w-64',
    )}>
      {/* Logo */}
      <div className={cn('flex items-center gap-3 p-4 border-b border-slate-800/80', collapsed ? 'justify-center' : '')}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-alj-red to-alj-darkred flex items-center justify-center flex-shrink-0 shadow-glow-red">
          <span className="text-white font-black text-sm">ALJ</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight whitespace-nowrap">ALJ Motors</p>
            <p className="text-slate-400 text-[10px] whitespace-nowrap">
              {t('Region Management', 'الإدارة الإقليمية')}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-alj-red/15 text-white border border-alj-red/30 shadow-glow-red'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60',
                collapsed ? 'justify-center' : '',
              )}
              title={collapsed ? (lang === 'ar' ? item.labelAr : item.labelEn) : undefined}
            >
              <Icon size={18} className={isActive ? 'text-alj-red' : ''} />
              {!collapsed && (
                <>
                  <span className="flex-1 text-start truncate">
                    {lang === 'ar' ? item.labelAr : item.labelEn}
                  </span>
                  {item.badge !== undefined && (
                    <span className={cn('text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full min-w-[18px] text-center', item.badgeColor || 'bg-slate-600')}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-2 border-t border-slate-800/80 space-y-0.5">
        <button className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors', collapsed ? 'justify-center' : '')}>
          <Settings size={18} />
          {!collapsed && <span>{t('Settings', 'الإعدادات')}</span>}
        </button>
        <button className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors', collapsed ? 'justify-center' : '')}>
          <LogOut size={18} />
          {!collapsed && <span>{t('Sign Out', 'تسجيل خروج')}</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -end-3 top-20 w-6 h-6 bg-slate-700 border border-slate-600 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-600 transition-colors z-10"
      >
        {collapsed
          ? (lang === 'ar' ? <ChevronLeft size={12} /> : <ChevronRight size={12} />)
          : (lang === 'ar' ? <ChevronRight size={12} /> : <ChevronLeft size={12} />)
        }
      </button>
    </aside>
  );
}
