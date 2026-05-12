'use client';
import { Package, TrendingUp, DollarSign, Percent } from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import KPICard from '@/components/ui/KPICard';
import { useLang } from '@/contexts/LanguageContext';
import { accessoriesData, accessoriesRevTrend, salesAssociates } from '@/lib/data';
import { cn, formatCurrency } from '@/lib/utils';

const COLORS = ['#CC0000','#C9A84C','#3B82F6','#8B5CF6','#10B981','#F59E0B','#EC4899','#6366F1'];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-white">{payload[0].name}</p>
      <p className="text-xs text-slate-300">{formatCurrency(payload[0].value)}</p>
    </div>
  );
};

const BarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">{typeof p.value === 'number' ? formatCurrency(p.value) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function AccessoriesSales() {
  const { t, lang } = useLang();

  const totalRevenue   = accessoriesData.reduce((s, a) => s + a.revenue, 0);
  const avgAttach      = (accessoriesData.reduce((s, a) => s + a.attach, 0) / accessoriesData.length).toFixed(1);
  const revenuePerVeh  = Math.round(totalRevenue / 1284);
  const topAccessory   = [...accessoriesData].sort((a, b) => b.revenue - a.revenue)[0];

  const pieData = accessoriesData.map(a => ({
    name: lang === 'ar' ? a.nameAr : a.name,
    value: a.revenue,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Accessories Sales Dashboard','لوحة مبيعات الملحقات')}
        subtitle={t('Revenue, attachment rates, and associate upsell performance','الإيرادات ومعدلات الربط وأداء المندوبين')}
        icon={<Package size={20} />}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title={t('Total Acc. Revenue','إجمالي إيرادات الملحقات')} value={formatCurrency(totalRevenue)} trend={12.4}
          icon={<DollarSign size={18} />} status="green" accentColor="from-blue-500 to-blue-700" />
        <KPICard title={t('Avg Attachment Rate','متوسط معدل الربط')} value={`${avgAttach}%`}
          subtitle={t('Target: 65%','الهدف: 65%')} trend={3.2}
          icon={<Percent size={18} />} status={Number(avgAttach) >= 65 ? 'green' : 'yellow'}
          accentColor="from-amber-500 to-amber-700"
          progress={(Number(avgAttach) / 65) * 100} progressLabel={t('Target Progress','تقدم الهدف')} />
        <KPICard title={t('Revenue / Vehicle','الإيرادات / السيارة')} value={`SAR ${revenuePerVeh.toLocaleString()}`}
          trend={5.6} icon={<TrendingUp size={18} />} status="green" accentColor="from-emerald-500 to-emerald-700" />
        <KPICard title={t('Top Accessory','أفضل ملحق')} value={lang === 'ar' ? topAccessory.nameAr : topAccessory.name}
          subtitle={formatCurrency(topAccessory.revenue)} icon={<Package size={18} />}
          accentColor="from-violet-500 to-violet-700" status="green" />
      </div>

      {/* Donut + Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Revenue by Accessory Category','الإيرادات حسب فئة الملحقات')}</h3>
          <p className="text-xs text-slate-400 mb-2">{t('Share of total accessories revenue','حصة الإيرادات الإجمالية للملحقات')}</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                  paddingAngle={3} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5">
              {accessoriesData.map((a, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-[11px] text-slate-300 flex-1 truncate">{lang === 'ar' ? a.nameAr : a.name}</span>
                  <span className="text-[11px] font-semibold text-white whitespace-nowrap">{((a.revenue / totalRevenue) * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attachment rate bar */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Attachment Rate by Product','معدل الربط حسب المنتج')}</h3>
          <p className="text-xs text-slate-400 mb-4">{t('% of vehicles sold with accessory','% السيارات المباعة مع الملحق')}</p>
          <div className="space-y-2.5">
            {accessoriesData.map((a, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 w-32 truncate flex-shrink-0">{lang === 'ar' ? a.nameAr : a.name}</span>
                <div className="flex-1 h-4 bg-slate-700/50 rounded overflow-hidden">
                  <div className="h-full flex items-center justify-end pe-1.5 text-[10px] font-bold text-white transition-all duration-700"
                    style={{ width: `${a.attach}%`, background: COLORS[i % COLORS.length] }}>
                    {a.attach}%
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-amber-400">
            <span className="w-3 h-0.5 bg-amber-500 rounded inline-block" />
            {t('65% target line','خط هدف 65%')}
          </div>
        </div>
      </div>

      {/* Monthly Revenue Trend */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-1">{t('Monthly Accessories Revenue by Center','الإيرادات الشهرية للملحقات حسب المركز')}</h3>
        <p className="text-xs text-slate-400 mb-4">{t('SAR comparison 2026','مقارنة بالريال السعودي 2026')}</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={accessoriesRevTrend} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
            <Tooltip content={<BarTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="madinah" name="Madinah" fill="#CC0000" radius={[2,2,0,0]} />
            <Bar dataKey="salam"   name="Al Salam" fill="#C9A84C" radius={[2,2,0,0]} />
            <Bar dataKey="yanbu"   name="Yanbu"    fill="#3B82F6" radius={[2,2,0,0]} />
            <Bar dataKey="wajh"    name="Al Wajh"  fill="#8B5CF6" radius={[2,2,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Associate upsell performance */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">{t('Associate Upsell Performance','أداء مندوبي المبيعات الإضافية')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {salesAssociates.map(a => (
            <div key={a.id} className={cn(
              'p-3 rounded-xl border transition-colors',
              a.accUpsell >= 70 ? 'bg-emerald-500/10 border-emerald-500/20' :
              a.accUpsell >= 55 ? 'bg-amber-500/10 border-amber-500/20' :
              'bg-red-500/10 border-red-500/20',
            )}>
              <p className="text-[11px] font-semibold text-white truncate">{lang === 'ar' ? a.nameAr : a.nameEn}</p>
              <p className="text-[10px] text-slate-400 mb-2 capitalize">{a.center}</p>
              <p className={cn('text-lg font-black', a.accUpsell >= 70 ? 'text-emerald-400' : a.accUpsell >= 55 ? 'text-amber-400' : 'text-red-400')}>
                {a.accUpsell}%
              </p>
              <div className="h-1 bg-slate-700/50 rounded-full mt-1 overflow-hidden">
                <div className={cn('h-full rounded-full', a.accUpsell >= 70 ? 'bg-emerald-500' : a.accUpsell >= 55 ? 'bg-amber-500' : 'bg-red-500')}
                  style={{ width: `${Math.min((a.accUpsell / 65) * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
