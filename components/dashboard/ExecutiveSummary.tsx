'use client';
import {
  Car, DollarSign, Star, Clock, Target, TrendingUp, Percent, Activity,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, LineChart, Line,
} from 'recharts';
import KPICard from '@/components/ui/KPICard';
import SectionHeader from '@/components/ui/SectionHeader';
import FilterBar from '@/components/ui/FilterBar';
import { useLang } from '@/contexts/LanguageContext';
import { kpiData, monthlySalesTrend, dailySalesThisWeek } from '@/lib/data';
import { formatCurrency, achievement } from '@/lib/utils';

const CHART_COLORS = {
  actual:      '#CC0000',
  target:      '#C9A84C',
  accessories: '#3B82F6',
  gradient1:   '#CC0000',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400 capitalize">{p.name}:</span>
          <span className="text-white font-semibold">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function ExecutiveSummary() {
  const { t } = useLang();
  const ach = achievement(kpiData.totalVehicleSales.value, kpiData.totalVehicleSales.target);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header + Filters */}
      <div className="flex flex-col gap-4">
        <SectionHeader
          title={t('Executive Summary', 'الملخص التنفيذي')}
          subtitle={t('ALJ Motors Region — May 2026 Performance Overview', 'إقليم مبيعات ALJ موتورز — مراجعة أداء مايو 2026')}
          icon={<Activity size={20} />}
        />
        <FilterBar />
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title={t('Total Vehicle Sales', 'إجمالي مبيعات السيارات')}
          value={`${kpiData.totalVehicleSales.value.toLocaleString()} units`}
          subtitle={t(`Target: ${kpiData.totalVehicleSales.target}`, `الهدف: ${kpiData.totalVehicleSales.target}`)}
          trend={kpiData.totalVehicleSales.trend}
          trendLabel={t('MoM', 'شهرياً')}
          icon={<Car size={18} />}
          status={ach >= 100 ? 'green' : ach >= 85 ? 'yellow' : 'red'}
          accentColor="from-alj-red to-alj-darkred"
          progress={ach}
          progressLabel={t('Target Achievement', 'تحقيق الهدف')}
        />
        <KPICard
          title={t('Accessories Revenue', 'إيرادات الملحقات')}
          value={formatCurrency(kpiData.totalAccessoriesRev.value)}
          subtitle={t(`Target: ${formatCurrency(kpiData.totalAccessoriesRev.target)}`, `الهدف: ${formatCurrency(kpiData.totalAccessoriesRev.target)}`)}
          trend={kpiData.totalAccessoriesRev.trend}
          icon={<DollarSign size={18} />}
          status="green"
          accentColor="from-blue-500 to-blue-700"
          progress={achievement(kpiData.totalAccessoriesRev.value, kpiData.totalAccessoriesRev.target)}
        />
        <KPICard
          title={t('NPS Score', 'مؤشر رضا العملاء')}
          value={`${kpiData.npsScore.value} pts`}
          subtitle={t('Target: 70 pts', 'الهدف: 70 نقطة')}
          trend={kpiData.npsScore.trend}
          icon={<Star size={18} />}
          status={kpiData.npsScore.value >= 70 ? 'green' : kpiData.npsScore.value >= 50 ? 'yellow' : 'red'}
          accentColor="from-amber-500 to-amber-700"
          progress={achievement(kpiData.npsScore.value, kpiData.npsScore.target)}
        />
        <KPICard
          title={t('Avg Delivery Days', 'متوسط أيام التسليم')}
          value={`${kpiData.avgDeliveryDays.value} days`}
          subtitle={t('Target: 7.0 days', 'الهدف: 7 أيام')}
          trend={-kpiData.avgDeliveryDays.trend}
          icon={<Clock size={18} />}
          status={kpiData.avgDeliveryDays.value <= 7 ? 'green' : kpiData.avgDeliveryDays.value <= 10 ? 'yellow' : 'red'}
          accentColor="from-violet-500 to-violet-700"
        />
        <KPICard
          title={t('Target Achievement', 'تحقيق الهدف')}
          value={`${kpiData.targetAchievement.value}%`}
          subtitle={t('vs Last Month: +3.5%', 'مقارنة بالشهر الماضي: +3.5%')}
          trend={kpiData.targetAchievement.trend}
          icon={<Target size={18} />}
          status={kpiData.targetAchievement.value >= 100 ? 'green' : kpiData.targetAchievement.value >= 85 ? 'yellow' : 'red'}
          accentColor="from-emerald-500 to-emerald-700"
        />
        <KPICard
          title={t('Gross Profit', 'إجمالي الربح')}
          value={formatCurrency(kpiData.grossProfit.value)}
          subtitle={t(`Target: ${formatCurrency(kpiData.grossProfit.target)}`, `الهدف: ${formatCurrency(kpiData.grossProfit.target)}`)}
          trend={kpiData.grossProfit.trend}
          icon={<TrendingUp size={18} />}
          status="yellow"
          accentColor="from-teal-500 to-teal-700"
          progress={achievement(kpiData.grossProfit.value, kpiData.grossProfit.target)}
        />
        <KPICard
          title={t('Absorption Ratio', 'نسبة الامتصاص')}
          value={`${kpiData.absorptionRatio.value}%`}
          subtitle={t('Target: 80%', 'الهدف: 80%')}
          trend={kpiData.absorptionRatio.trend}
          icon={<Percent size={18} />}
          status={kpiData.absorptionRatio.value >= 80 ? 'green' : kpiData.absorptionRatio.value >= 65 ? 'yellow' : 'red'}
          accentColor="from-cyan-500 to-cyan-700"
          progress={achievement(kpiData.absorptionRatio.value, 80)}
        />
        <KPICard
          title={t('Monthly Trend', 'الاتجاه الشهري')}
          value="+8.2%"
          subtitle={t('vs Same Month Last Year', 'مقارنة بنفس الشهر العام الماضي')}
          trend={8.2}
          icon={<Activity size={18} />}
          status="green"
          accentColor="from-pink-500 to-pink-700"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly Sales Trend */}
        <div className="lg:col-span-2 bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">{t('Monthly Sales Trend', 'الاتجاه الشهري للمبيعات')}</h3>
              <p className="text-xs text-slate-400">{t('Actual vs Target — 2026', 'الفعلي مقابل الهدف — 2026')}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1 text-alj-red"><span className="w-3 h-0.5 bg-alj-red rounded inline-block"/>Actual</span>
              <span className="flex items-center gap-1 text-alj-gold"><span className="w-3 h-0.5 bg-alj-gold rounded inline-block"/>Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlySalesTrend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#CC0000" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#CC0000" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="actual" stroke="#CC0000" strokeWidth={2.5} fill="url(#actualGrad)" dot={{ r: 3, fill: '#CC0000' }} activeDot={{ r: 5 }} />
              <Area type="monotone" dataKey="target" stroke="#C9A84C" strokeWidth={2} strokeDasharray="5 3" fill="url(#targetGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Daily this week */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-white">{t('Daily Sales This Week', 'المبيعات اليومية هذا الأسبوع')}</h3>
            <p className="text-xs text-slate-400">{t('Units sold per day', 'الوحدات المباعة يومياً')}</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailySalesThisWeek} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sales" fill="#CC0000" radius={[6, 6, 0, 0]} maxBarSize={40}
                label={{ position: 'top', fontSize: 10, fill: '#94a3b8' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Accessories Revenue Trend */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">{t('Accessories Revenue by Center', 'إيرادات الملحقات حسب المركز')}</h3>
            <p className="text-xs text-slate-400">{t('Monthly comparison — SAR', 'المقارنة الشهرية — ريال')}</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlySalesTrend.map((m, i) => ({
            ...m,
            madinah: 140_000 + Math.round(Math.sin(i * 0.6) * 20_000),
            salam:   110_000 + Math.round(Math.sin(i * 0.7 + 1) * 15_000),
            yanbu:   85_000  + Math.round(Math.sin(i * 0.5 + 2) * 12_000),
            wajh:    45_000  + Math.round(Math.sin(i * 0.8 + 3) * 8_000),
          }))} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Bar dataKey="madinah" name="Madinah" stackId="a" fill="#CC0000" radius={[0,0,0,0]} />
            <Bar dataKey="salam"   name="Al Salam" stackId="a" fill="#C9A84C" />
            <Bar dataKey="yanbu"   name="Yanbu"    stackId="a" fill="#3B82F6" />
            <Bar dataKey="wajh"    name="Al Wajh"  stackId="a" fill="#8B5CF6" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
