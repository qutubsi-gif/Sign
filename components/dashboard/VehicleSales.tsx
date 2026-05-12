'use client';
import { Car, TrendingUp, TrendingDown, Zap, AlertCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, FunnelChart, Funnel, LabelList,
} from 'recharts';
import KPICard from '@/components/ui/KPICard';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLang } from '@/contexts/LanguageContext';
import { vehicleModels, salesFunnel, monthlySalesTrend } from '@/lib/data';
import { cn, formatCurrency, achievement } from '@/lib/utils';

const BRAND_COLOR: Record<string, string> = { Toyota: '#CC0000', Lexus: '#8B5CF6' };

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

const FUNNEL_COLORS = ['#CC0000','#e02424','#ef4444','#f87171','#fca5a5'];

export default function VehicleSales() {
  const { t, lang } = useLang();

  const topModels    = [...vehicleModels].sort((a,b) => b.sold - a.sold).slice(0, 5);
  const bottomModels = [...vehicleModels].sort((a,b) => a.sold - b.sold).slice(0, 3);

  const totalSold   = vehicleModels.reduce((s, m) => s + m.sold, 0);
  const totalTarget = vehicleModels.reduce((s, m) => s + m.target, 0);
  const totalProfit = vehicleModels.reduce((s, m) => s + m.profit, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Vehicle Sales Dashboard', 'لوحة مبيعات السيارات')}
        subtitle={t('Track sales performance, models, pipeline', 'تتبع أداء المبيعات، الموديلات، والخط الإنتاجي')}
        icon={<Car size={20} />}
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title={t('Units Sold','الوحدات المباعة')} value={totalSold.toLocaleString()} subtitle={t(`Target: ${totalTarget}`, `الهدف: ${totalTarget}`)}
          trend={8.2} icon={<Car size={18} />} status="yellow" accentColor="from-alj-red to-alj-darkred"
          progress={achievement(totalSold, totalTarget)} />
        <KPICard title={t('Gross Profit','إجمالي الربح')} value={formatCurrency(totalProfit)} trend={5.8}
          icon={<TrendingUp size={18} />} status="green" accentColor="from-emerald-500 to-emerald-700" />
        <KPICard title={t('Conversion Rate','معدل التحويل')} value="15.0%" subtitle={t('Walk-in to delivery','من الزيارة إلى التسليم')}
          trend={2.3} icon={<Zap size={18} />} status="yellow" accentColor="from-amber-500 to-amber-700" />
        <KPICard title={t('Lost Opportunities','الفرص الضائعة')} value="156" subtitle={t('Quotes not converted','عروض غير محولة')}
          trend={-12.4} icon={<AlertCircle size={18} />} status="red" accentColor="from-red-600 to-red-800" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Model performance */}
        <div className="lg:col-span-2 bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Model Performance', 'أداء الموديلات')}</h3>
          <p className="text-xs text-slate-400 mb-4">{t('Actual vs Target units', 'الوحدات الفعلية مقابل الهدف')}</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={vehicleModels.map(m => ({ name: m.model, Actual: m.sold, Target: m.target, brand: m.brand }))}
              margin={{ top: 5, right: 10, left: -10, bottom: 0 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={72} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Actual" fill="#CC0000" radius={[0,4,4,0]} maxBarSize={14} />
              <Bar dataKey="Target" fill="#C9A84C" radius={[0,4,4,0]} maxBarSize={14} fillOpacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Funnel */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Sales Funnel', 'قمع المبيعات')}</h3>
          <p className="text-xs text-slate-400 mb-4">{t('Pipeline conversion', 'تحويل خط الإنتاج')}</p>
          <div className="space-y-2.5 mt-2">
            {salesFunnel.map((stage, i) => {
              const pct = Math.round((stage.value / salesFunnel[0].value) * 100);
              return (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">{lang === 'ar' ? stage.stageAr : stage.stage}</span>
                    <span className="text-slate-400">{stage.value.toLocaleString()} <span className="text-slate-500">({pct}%)</span></span>
                  </div>
                  <div className="h-8 bg-slate-700/50 rounded-lg overflow-hidden relative">
                    <div
                      className="h-full rounded-lg flex items-center justify-end pe-2 text-[10px] font-bold text-white transition-all duration-700"
                      style={{ width: `${pct}%`, background: `rgba(204,0,0,${0.9 - i * 0.15})` }}
                    >
                      {pct}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Model Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Fast movers */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-emerald-400" />
            <h3 className="text-sm font-bold text-white">{t('Fast Moving Models', 'الموديلات سريعة الحركة')}</h3>
          </div>
          <div className="space-y-3">
            {topModels.map((m, i) => (
              <div key={m.model} className="flex items-center gap-3">
                <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0',
                  i === 0 ? 'bg-alj-gold text-slate-900' : 'bg-slate-700 text-slate-300'
                )}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-white">{m.model}</span>
                    <div className="flex items-center gap-2">
                      <span className={cn('text-[10px] px-1.5 py-0.5 rounded font-medium',
                        m.brand === 'Toyota' ? 'bg-alj-red/20 text-alj-red' : 'bg-violet-500/20 text-violet-400'
                      )}>{m.brand}</span>
                      <span className="text-xs font-bold text-white">{m.sold}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-slate-700/80 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                      style={{ width: `${achievement(m.sold, m.target)}%` }} />
                  </div>
                </div>
                <span className={cn('text-[10px] font-semibold', m.trend >= 0 ? 'text-emerald-400' : 'text-red-400')}>
                  {m.trend >= 0 ? '↑' : '↓'}{Math.abs(m.trend)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Slow movers */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown size={16} className="text-red-400" />
            <h3 className="text-sm font-bold text-white">{t('Slow Moving / Below Target', 'الموديلات بطيئة الحركة / دون الهدف')}</h3>
          </div>
          <div className="space-y-3">
            {bottomModels.map((m, i) => (
              <div key={m.model} className="flex items-center gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/15">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-white">{m.model}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">{m.sold}/{m.target}</span>
                      <span className={cn('text-[10px] font-bold', m.trend >= 0 ? 'text-emerald-400' : 'text-red-400')}>
                        {m.trend >= 0 ? '↑' : '↓'}{Math.abs(m.trend)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-slate-700/80 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full"
                      style={{ width: `${Math.min(achievement(m.sold, m.target), 100)}%` }} />
                  </div>
                  <p className="text-[10px] text-red-400 mt-1">
                    {t(`Gap: ${m.target - m.sold} units to target`, `الفجوة: ${m.target - m.sold} وحدة للهدف`)}
                  </p>
                </div>
              </div>
            ))}
            <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15">
              <p className="text-xs text-amber-400 font-medium">
                🤖 {t('AI Insight: Land Cruiser and ES 350 showing consecutive monthly decline. Recommend promotional pricing review.', 'رؤية ذكاء اصطناعي: لاند كروزر و ES 350 يُظهران انخفاضاً متتالياً. يُوصى بمراجعة التسعير الترويجي.')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly trend */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">{t('Monthly Target vs Actual Trend', 'الاتجاه الشهري: الهدف مقابل الفعلي')}</h3>
            <p className="text-xs text-slate-400">{t('With AI Forecast for next 2 months', 'مع توقع الذكاء الاصطناعي لشهرين قادمين')}</p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-lg px-2 py-1">
            <Zap size={12} />
            {t('AI Forecast Active', 'توقع الذكاء الاصطناعي نشط')}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={[...monthlySalesTrend,
            { month: 'Jan*', actual: null, target: 135, forecast: 128 },
            { month: 'Feb*', actual: null, target: 140, forecast: 134 },
          ]} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="actual" stroke="#CC0000" strokeWidth={2.5} dot={{ r: 3, fill: '#CC0000' }} connectNulls={false} name="Actual" />
            <Line type="monotone" dataKey="target" stroke="#C9A84C" strokeWidth={2} strokeDasharray="5 3" dot={false} name="Target" />
            <Line type="monotone" dataKey="forecast" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3, fill: '#8B5CF6', strokeDasharray: '' }} name="AI Forecast" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
