'use client';
import { Users, Medal, Trophy, Star, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import KPICard from '@/components/ui/KPICard';
import { useLang } from '@/contexts/LanguageContext';
import { salesAssociates } from '@/lib/data';
import { cn, formatCurrency, achievement } from '@/lib/utils';

const BADGE_CONFIG: Record<string, { label: string; labelAr: string; color: string; icon: string }> = {
  'top-performer':   { label: 'Top Performer',   labelAr: 'أفضل أداء',      color: 'from-alj-gold to-amber-600',  icon: '🏆' },
  'nps-champion':    { label: 'NPS Champion',     labelAr: 'بطل رضا العملاء', color: 'from-blue-500 to-blue-700',   icon: '⭐' },
  'accessories-ace': { label: 'Accessories Ace',  labelAr: 'خبير الملحقات',   color: 'from-emerald-500 to-teal-600', icon: '🎯' },
};

const ATTENDANCE_STYLE: Record<string, string> = {
  present: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  late:    'bg-amber-500/15 text-amber-400 border-amber-500/30',
  absent:  'bg-red-500/15 text-red-400 border-red-500/30',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function SalesAssociates() {
  const { t, lang } = useLang();

  const totalSales   = salesAssociates.reduce((s, a) => s + a.sales, 0);
  const avgNPS       = Math.round(salesAssociates.reduce((s, a) => s + a.nps, 0) / salesAssociates.length);
  const avgUpsell    = (salesAssociates.reduce((s, a) => s + a.accUpsell, 0) / salesAssociates.length).toFixed(1);
  const top          = salesAssociates[0];

  const chartData = salesAssociates.map(a => ({
    name: (lang === 'ar' ? a.nameAr : a.nameEn).split(' ')[0],
    Sales: a.sales,
    Target: a.target,
    NPS: a.nps,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Sales Associates Performance', 'أداء مندوبي المبيعات')}
        subtitle={t('Leaderboard, gamification, and coaching insights', 'لوحة المتصدرين والتحفيز والرؤى التدريبية')}
        icon={<Users size={20} />}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title={t('Total Associates','إجمالي المندوبين')} value={salesAssociates.length} trend={0}
          icon={<Users size={18} />} accentColor="from-alj-red to-alj-darkred" status="neutral" />
        <KPICard title={t('Team Sales Total','إجمالي مبيعات الفريق')} value={totalSales} trend={8.2}
          icon={<TrendingUp size={18} />} accentColor="from-emerald-500 to-emerald-700" status="green" />
        <KPICard title={t('Team Avg NPS','متوسط NPS الفريق')} value={avgNPS} trend={-1.2}
          icon={<Star size={18} />} accentColor="from-amber-500 to-amber-700" status="yellow" />
        <KPICard title={t('Avg Accessories Upsell','متوسط ملحقات الإضافية')} value={`${avgUpsell}%`} trend={3.4}
          icon={<CheckCircle size={18} />} accentColor="from-blue-500 to-blue-700" status="green" />
      </div>

      {/* Top performer spotlight */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-alj-navy via-alj-slate to-alj-steel border border-alj-gold/30 p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-alj-gold/5 to-transparent" />
        <div className="absolute top-0 right-0 w-40 h-40 bg-alj-gold/5 rounded-full blur-3xl" />
        <div className="relative flex items-center gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-alj-gold to-amber-600 flex items-center justify-center text-2xl shadow-glow-gold">
              🏆
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-alj-gold rounded-full flex items-center justify-center text-[10px] font-black text-slate-900">1</div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-semibold text-alj-gold uppercase tracking-widest">{t('Top Performer This Month','أفضل أداء هذا الشهر')}</span>
            </div>
            <h3 className="text-xl font-black text-white">{lang === 'ar' ? top.nameAr : top.nameEn}</h3>
            <p className="text-sm text-slate-300">{t('Madinah Main Center','مركز المدينة الرئيسي')}</p>
          </div>
          <div className="hidden md:grid grid-cols-4 gap-6">
            {[
              { label: t('Sales','مبيعات'), value: top.sales },
              { label: t('NPS','NPS'), value: top.nps },
              { label: t('Upsell','ملحقات'), value: `${top.accUpsell}%` },
              { label: t('Revenue','الإيرادات'), value: `${(top.revenue/1000000).toFixed(1)}M` },
            ].map(m => (
              <div key={m.label} className="text-center">
                <p className="text-2xl font-black text-white">{m.value}</p>
                <p className="text-[10px] text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart + Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Sales vs Target', 'المبيعات مقابل الهدف')}</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Sales" fill="#CC0000" radius={[4,4,0,0]} maxBarSize={32} />
              <Bar dataKey="Target" fill="#C9A84C" radius={[4,4,0,0]} maxBarSize={32} fillOpacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Leaderboard */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Leaderboard', 'لوحة المتصدرين')}</h3>
          <div className="space-y-2">
            {salesAssociates.slice(0, 5).map((a, i) => {
              const ach = achievement(a.sales, a.target);
              return (
                <div key={a.id} className={cn(
                  'flex items-center gap-3 p-2.5 rounded-xl transition-colors',
                  i === 0 ? 'bg-alj-gold/10 border border-alj-gold/20' : 'hover:bg-slate-700/30',
                )}>
                  <span className={cn('w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0',
                    i === 0 ? 'bg-alj-gold text-slate-900' :
                    i === 1 ? 'bg-slate-400 text-slate-900' :
                    i === 2 ? 'bg-amber-700 text-white' : 'bg-slate-700 text-slate-300'
                  )}>{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white truncate">{lang === 'ar' ? a.nameAr : a.nameEn}</span>
                      {a.badge && <span className="text-[10px]">{BADGE_CONFIG[a.badge].icon}</span>}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div className={cn('h-full rounded-full', ach >= 100 ? 'bg-emerald-500' : ach >= 80 ? 'bg-amber-500' : 'bg-red-500')}
                          style={{ width: `${Math.min(ach, 100)}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{a.sales} {t('sold','مباع')}</span>
                    </div>
                  </div>
                  <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded border',
                    ATTENDANCE_STYLE[a.attendance]
                  )}>
                    {a.attendance === 'present' ? t('✓ In','✓ حاضر') : a.attendance === 'late' ? t('Late','متأخر') : t('✗ Absent','✗ غائب')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full Associate Table */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">{t('Associate Detail Table', 'جدول تفاصيل المندوبين')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700/50">
                {[t('Rank','الترتيب'), t('Associate','المندوب'), t('Center','المركز'), t('Sales','المبيعات'), t('Revenue','الإيرادات'), t('Upsell%','ملحقات%'), t('NPS','NPS'), t('Close Time','وقت الإغلاق'), t('Del. Follow','متابعة التسليم'), t('Attendance','الحضور'), t('Badge','الشارة')].map(h => (
                  <th key={h} className="text-start text-[11px] text-slate-400 font-medium pb-3 pe-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {salesAssociates.map(a => {
                const b = a.badge ? BADGE_CONFIG[a.badge] : null;
                return (
                  <tr key={a.id} className="border-b border-slate-700/20 hover:bg-slate-700/20 transition-colors">
                    <td className="py-2.5 pe-3">
                      <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black',
                        a.rank === 1 ? 'bg-alj-gold text-slate-900' :
                        a.rank === 2 ? 'bg-slate-400 text-slate-900' :
                        a.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-700 text-slate-300'
                      )}>
                        {a.rank}
                      </span>
                    </td>
                    <td className="py-2.5 pe-3 font-semibold text-white">{lang === 'ar' ? a.nameAr : a.nameEn}</td>
                    <td className="py-2.5 pe-3 text-slate-400 capitalize">{a.center}</td>
                    <td className="py-2.5 pe-3">
                      <span className="font-bold text-white">{a.sales}</span>
                      <span className="text-slate-500">/{a.target}</span>
                    </td>
                    <td className="py-2.5 pe-3 text-white">{formatCurrency(a.revenue)}</td>
                    <td className="py-2.5 pe-3">
                      <span className={cn('font-semibold', a.accUpsell >= 70 ? 'text-emerald-400' : a.accUpsell >= 55 ? 'text-amber-400' : 'text-red-400')}>{a.accUpsell}%</span>
                    </td>
                    <td className="py-2.5 pe-3">
                      <span className={cn('font-semibold', a.nps >= 70 ? 'text-emerald-400' : a.nps >= 55 ? 'text-amber-400' : 'text-red-400')}>{a.nps}</span>
                    </td>
                    <td className="py-2.5 pe-3 text-slate-300">{a.closingDays}d</td>
                    <td className="py-2.5 pe-3">
                      <span className={cn('font-semibold', a.deliveryFollow >= 90 ? 'text-emerald-400' : a.deliveryFollow >= 75 ? 'text-amber-400' : 'text-red-400')}>{a.deliveryFollow}%</span>
                    </td>
                    <td className="py-2.5 pe-3">
                      <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-semibold border', ATTENDANCE_STYLE[a.attendance])}>
                        {a.attendance}
                      </span>
                    </td>
                    <td className="py-2.5">
                      {b ? (
                        <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r', b.color)}>
                          {b.icon} {lang === 'ar' ? b.labelAr : b.label}
                        </span>
                      ) : <span className="text-slate-600">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Coaching insights */}
        <div className="mt-4 p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <div className="flex items-start gap-2">
            <span className="text-sm mt-0.5">🤖</span>
            <div>
              <p className="text-xs font-semibold text-violet-400 mb-1">{t('Smart Coaching Insights','رؤى التدريب الذكي')}</p>
              <p className="text-xs text-slate-300">
                {t(
                  'Saad Al-Mutairi and Hassan Al-Bishi at Al Wajh show critical underperformance across all KPIs. Recommend 1-on-1 coaching sessions, accessories training, and delivery process refresher within the next 7 days.',
                  'سعد المطيري وحسن البيشي في مركز الوجه يُظهران أداءً حرجاً عبر جميع المؤشرات. يُنصح بجلسات تدريب فردية وتدريب على الملحقات وتحديث إجراءات التسليم خلال 7 أيام.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
