'use client';
import { useState } from 'react';
import {
  Bell, AlertTriangle, Clock, TrendingDown, Package, User, Star,
  Mail, MessageSquare, Smartphone, Check, X, ChevronRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLang } from '@/contexts/LanguageContext';
import { alertsData } from '@/lib/data';
import { cn } from '@/lib/utils';

const ALERT_ICONS: Record<string, React.ElementType> = {
  AlertTriangle, Clock, TrendingDown, Package, User, Star,
};

const ALERT_STYLES = {
  critical: {
    border: 'border-red-500/30',
    bg:     'bg-red-500/8',
    icon:   'bg-red-500/20 text-red-400',
    badge:  'bg-red-500/15 text-red-400 border-red-500/30',
    dot:    'bg-red-500',
    label:  { en: 'Critical', ar: 'حرج' },
  },
  warning: {
    border: 'border-amber-500/30',
    bg:     'bg-amber-500/8',
    icon:   'bg-amber-500/20 text-amber-400',
    badge:  'bg-amber-500/15 text-amber-400 border-amber-500/30',
    dot:    'bg-amber-500',
    label:  { en: 'Warning', ar: 'تحذير' },
  },
  info: {
    border: 'border-blue-500/30',
    bg:     'bg-blue-500/8',
    icon:   'bg-blue-500/20 text-blue-400',
    badge:  'bg-blue-500/15 text-blue-400 border-blue-500/30',
    dot:    'bg-blue-500',
    label:  { en: 'Info', ar: 'معلومة' },
  },
};

interface AlertItemProps {
  alert: typeof alertsData[0];
  onDismiss: (id: number) => void;
}

function AlertItem({ alert, onDismiss }: AlertItemProps) {
  const { t, lang } = useLang();
  const [expanded, setExpanded] = useState(false);
  const style = ALERT_STYLES[alert.type as keyof typeof ALERT_STYLES];
  const Icon = ALERT_ICONS[alert.icon] || Bell;

  return (
    <div className={cn(
      'relative rounded-2xl border p-4 transition-all duration-300',
      style.border, style.bg,
      'hover:scale-[1.005]',
    )}>
      <div className="flex items-start gap-3">
        <div className={cn('p-2 rounded-xl flex-shrink-0', style.icon)}>
          <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm font-bold text-white">
                {lang === 'ar' ? alert.titleAr : alert.titleEn}
              </p>
              <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full border', style.badge)}>
                {style.label[lang as 'en' | 'ar']}
              </span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{alert.time}</span>
              <button
                onClick={() => onDismiss(alert.id)}
                className="p-1 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' ? alert.messageAr : alert.messageEn}
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-[10px] text-slate-500 capitalize">
              📍 {alert.center.replace('madinah','Madinah').replace('salam','Al Salam').replace('yanbu','Yanbu').replace('wajh','Al Wajh')}
            </span>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-[11px] text-alj-red hover:underline flex items-center gap-0.5"
            >
              {t('View Actions', 'عرض الإجراءات')} <ChevronRight size={10} />
            </button>
          </div>
          {expanded && (
            <div className="mt-3 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 space-y-2">
              <p className="text-[11px] font-semibold text-slate-300">{t('Recommended Actions:', 'الإجراءات الموصى بها:')}</p>
              <div className="space-y-1">
                {alert.type === 'critical' && [
                  t('Schedule urgent management visit within 24h', 'جدولة زيارة إدارية عاجلة خلال 24 ساعة'),
                  t('Assign senior coach to center', 'تعيين مدرب أول للمركز'),
                  t('Review all pending deliveries', 'مراجعة جميع التسليمات المعلقة'),
                ].map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                    <Check size={10} className="text-emerald-400 flex-shrink-0" />
                    {action}
                  </div>
                ))}
                {alert.type === 'warning' && [
                  t('Review current pipeline and accelerate closings', 'مراجعة الخط الإنتاجي وتسريع الإغلاق'),
                  t('Launch targeted promotional offers', 'إطلاق عروض ترويجية مستهدفة'),
                ].map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                    <Check size={10} className="text-amber-400 flex-shrink-0" />
                    {action}
                  </div>
                ))}
                {alert.type === 'info' && [
                  t('Acknowledge and share with team as motivation', 'الإقرار ومشاركته مع الفريق كتحفيز'),
                ].map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                    <Check size={10} className="text-blue-400 flex-shrink-0" />
                    {action}
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-2">
                <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[11px] font-medium hover:bg-emerald-500/25 transition-colors">
                  <Check size={10} /> {t('Acknowledge', 'إقرار')}
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[11px] font-medium hover:bg-blue-500/25 transition-colors">
                  <MessageSquare size={10} /> {t('Notify', 'إشعار')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SmartAlerts() {
  const { t } = useLang();
  const [alerts, setAlerts] = useState(alertsData);
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [notifEnabled, setNotifEnabled] = useState({ whatsapp: true, email: true, push: false });

  const dismiss = (id: number) => setAlerts(prev => prev.filter(a => a.id !== id));

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.type === filter);
  const criticalCount = alerts.filter(a => a.type === 'critical').length;
  const warningCount  = alerts.filter(a => a.type === 'warning').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Smart Alerts & Notifications','التنبيهات الذكية والإشعارات')}
        subtitle={t('Intelligent monitoring with automated alerts','مراقبة ذكية مع تنبيهات تلقائية')}
        icon={<Bell size={20} />}
        action={
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">{alerts.length} {t('active','نشط')}</span>
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          </div>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { type: 'critical', label: { en: 'Critical', ar: 'حرجة' }, count: criticalCount, color: 'from-red-600 to-red-800', border: 'border-red-500/30' },
          { type: 'warning',  label: { en: 'Warnings', ar: 'تحذيرات' }, count: warningCount, color: 'from-amber-500 to-amber-700', border: 'border-amber-500/30' },
          { type: 'info',     label: { en: 'Info', ar: 'معلومات' }, count: alerts.filter(a => a.type === 'info').length, color: 'from-blue-500 to-blue-700', border: 'border-blue-500/30' },
        ].map(s => (
          <button
            key={s.type}
            onClick={() => setFilter(filter === s.type as any ? 'all' : s.type as any)}
            className={cn(
              'p-4 rounded-2xl border text-center transition-all duration-200',
              'bg-slate-800/60 hover:scale-[1.02]',
              s.border,
              filter === s.type ? 'ring-2 ring-offset-0 ring-offset-transparent' : '',
              filter === s.type && s.type === 'critical' ? 'ring-red-500/50' :
              filter === s.type && s.type === 'warning'  ? 'ring-amber-500/50' : 'ring-blue-500/50',
            )}
          >
            <p className={cn('text-3xl font-black bg-gradient-to-r bg-clip-text text-transparent', s.color)}>{s.count}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label[t('en','ar') as 'en' | 'ar']}</p>
          </button>
        ))}
      </div>

      {/* Notification settings */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4">
        <p className="text-sm font-bold text-white mb-3">{t('Notification Channels','قنوات الإشعارات')}</p>
        <div className="flex flex-wrap gap-3">
          {[
            { key: 'whatsapp', icon: MessageSquare, label: 'WhatsApp', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
            { key: 'email',    icon: Mail,          label: 'Email',     color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
            { key: 'push',     icon: Smartphone,    label: t('Push Notifications','إشعارات فورية'), color: 'text-violet-400 border-violet-500/30 bg-violet-500/10' },
          ].map(ch => {
            const Icon = ch.icon;
            const enabled = notifEnabled[ch.key as keyof typeof notifEnabled];
            return (
              <button
                key={ch.key}
                onClick={() => setNotifEnabled(prev => ({ ...prev, [ch.key]: !prev[ch.key as keyof typeof prev] }))}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all',
                  enabled ? ch.color : 'text-slate-500 border-slate-700 bg-transparent hover:bg-slate-700/30',
                )}
              >
                <Icon size={14} />
                {ch.label}
                <span className={cn('w-4 h-4 rounded-full border flex items-center justify-center',
                  enabled ? 'bg-current border-transparent' : 'border-current'
                )}>
                  {enabled && <Check size={9} className="text-white" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {['all','critical','warning','info'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize',
              filter === f ? 'bg-alj-red/15 text-white border border-alj-red/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/60',
            )}
          >
            {f === 'all' ? t('All Alerts','كل التنبيهات') : f}
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Check size={40} className="text-emerald-500 mx-auto mb-3" />
            <p className="text-white font-semibold">{t('No active alerts','لا توجد تنبيهات نشطة')}</p>
            <p className="text-sm text-slate-400">{t('All systems operating normally','جميع الأنظمة تعمل بشكل طبيعي')}</p>
          </div>
        ) : (
          filtered.map(a => <AlertItem key={a.id} alert={a} onDismiss={dismiss} />)
        )}
      </div>
    </div>
  );
}
