'use client';
import { Globe, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import StatusBadge from '@/components/ui/StatusBadge';
import { useLang } from '@/contexts/LanguageContext';
import { regionalData, centerRadarData, monthlySalesTrend } from '@/lib/data';
import { cn, formatCurrency, achievement } from '@/lib/utils';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

function RankCell({ rank }: { rank: number }) {
  const colors = ['text-alj-gold', 'text-slate-300', 'text-amber-600', 'text-slate-500'];
  return <span className={cn('font-bold text-sm', colors[rank - 1] || 'text-slate-500')}>#{rank}</span>;
}

function TrendIcon({ value, target }: { value: number; target: number }) {
  const pct = (value / target) * 100;
  if (pct >= 100) return <TrendingUp size={14} className="text-emerald-400" />;
  if (pct >= 85)  return <Minus size={14} className="text-amber-400" />;
  return <TrendingDown size={14} className="text-red-400" />;
}

export default function RegionalPerformance() {
  const { t, lang } = useLang();

  const radarColors = ['#CC0000', '#C9A84C', '#3B82F6', '#8B5CF6'];

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Regional Performance Overview', 'نظرة عامة على الأداء الإقليمي')}
        subtitle={t('Compare all centers: Madinah, Al Salam, Yanbu, Al Wajh', 'مقارنة جميع المراكز')}
        icon={<Globe size={20} />}
      />

      {/* Center Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {regionalData.map(c => {
          const ach = achievement(c.salesActual, c.salesTarget);
          return (
            <div key={c.id} className={cn(
              'relative rounded-2xl p-5 border transition-all duration-300 hover:scale-[1.02]',
              'bg-slate-800/60 backdrop-blur-sm',
              c.status === 'green' ? 'border-emerald-500/30 shadow-[0_0_20px_rgba(34,197,94,0.08)]' :
              c.status === 'yellow' ? 'border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.08)]' :
              'border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]',
            )}>
              {/* Status indicator bar */}
              <div className={cn('absolute top-0 left-0 right-0 h-1 rounded-t-2xl',
                c.status === 'green' ? 'bg-emerald-500' : c.status === 'yellow' ? 'bg-amber-500' : 'bg-red-500'
              )} />

              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white text-sm">{lang === 'ar' ? c.nameAr : c.nameEn}</h3>
                  <p className="text-[11px] text-slate-400">{c.region}</p>
                </div>
                <StatusBadge
                  status={c.status as 'green' | 'yellow' | 'red'}
                  label={c.status === 'green' ? t('On Track','في المسار') : c.status === 'yellow' ? t('Attention','تنبيه') : t('Critical','حرج')}
                  size="sm"
                />
              </div>

              {/* Key metrics */}
              <div className="space-y-2.5">
                <MetricRow label={t('Sales','المبيعات')} value={`${c.salesActual}/${c.salesTarget}`} pct={ach} />
                <MetricRow label={t('NPS','مؤشر NPS')} value={`${c.npsScore}`} pct={(c.npsScore/70)*100} />
                <MetricRow label={t('Acc. Pen.','ملحقات')} value={`${c.accessoriesPen}%`} pct={(c.accessoriesPen/65)*100} />
                <MetricRow label={t('Delivery','التسليم')} value={`${c.deliveryDays}d`} pct={Math.max(0, 100 - ((c.deliveryDays - 7)/7)*100)} invert />
              </div>

              <div className="mt-3 pt-3 border-t border-slate-700/50 flex justify-between items-center">
                <span className="text-xs text-slate-400">{t('Revenue Share','حصة الإيرادات')}</span>
                <span className="text-sm font-bold text-white">{c.revenueShare}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Radar Chart */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Performance Radar', 'رادار الأداء')}</h3>
          <p className="text-xs text-slate-400 mb-4">{t('Multi-dimensional center comparison', 'مقارنة متعددة الأبعاد')}</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={centerRadarData}>
              <PolarGrid stroke="rgba(148,163,184,0.15)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              {['madinah','salam','yanbu','wajh'].map((k, i) => (
                <Radar key={k} name={k === 'madinah' ? 'Madinah' : k === 'salam' ? 'Al Salam' : k === 'yanbu' ? 'Yanbu' : 'Al Wajh'}
                  dataKey={k} stroke={radarColors[i]} fill={radarColors[i]} fillOpacity={0.08} strokeWidth={2}
                />
              ))}
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Comparison */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-1">{t('Sales vs Target by Center', 'المبيعات مقابل الهدف')}</h3>
          <p className="text-xs text-slate-400 mb-4">{t('YTD unit comparison', 'مقارنة الوحدات حتى تاريخه')}</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={regionalData.map(c => ({
              name: lang === 'ar' ? c.nameAr : c.nameEn.replace(' Center','').replace(' Showroom',''),
              Actual: c.salesActual, Target: c.salesTarget,
            }))} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Actual" fill="#CC0000" radius={[4,4,0,0]} maxBarSize={40} />
              <Bar dataKey="Target" fill="#C9A84C" radius={[4,4,0,0]} maxBarSize={40} fillOpacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ranking Table */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">{t('Center Performance Ranking', 'ترتيب أداء المراكز')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50">
                {[t('Center','المركز'), t('Sales Rank','ترتيب المبيعات'), t('NPS Rank','ترتيب NPS'), t('Accessories Rank','ترتيب الملحقات'), t('Delivery Rank','ترتيب التسليم'), t('Revenue','الإيرادات'), t('Achievement','الإنجاز'), t('Status','الحالة')].map(h => (
                  <th key={h} className="text-left text-[11px] text-slate-400 font-medium pb-3 pe-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="space-y-1">
              {regionalData.map(c => {
                const ach = achievement(c.salesActual, c.salesTarget);
                return (
                  <tr key={c.id} className="border-b border-slate-700/20 hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 pe-4">
                      <div className="font-semibold text-white text-xs">{lang === 'ar' ? c.nameAr : c.nameEn}</div>
                    </td>
                    <td className="py-3 pe-4"><RankCell rank={c.salesRank} /></td>
                    <td className="py-3 pe-4"><RankCell rank={c.npsRank} /></td>
                    <td className="py-3 pe-4"><RankCell rank={c.accessoriesRank} /></td>
                    <td className="py-3 pe-4"><RankCell rank={c.deliveryRank} /></td>
                    <td className="py-3 pe-4 text-white font-medium text-xs">{formatCurrency(c.revenue)}</td>
                    <td className="py-3 pe-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className={cn('h-full rounded-full',
                            ach >= 100 ? 'bg-emerald-500' : ach >= 85 ? 'bg-amber-500' : 'bg-red-500'
                          )} style={{ width: `${Math.min(ach, 100)}%` }} />
                        </div>
                        <span className={cn('text-xs font-semibold',
                          ach >= 100 ? 'text-emerald-400' : ach >= 85 ? 'text-amber-400' : 'text-red-400'
                        )}>{ach}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <StatusBadge status={c.status as 'green'|'yellow'|'red'} size="sm"
                        label={c.status === 'green' ? t('On Track','في المسار') : c.status === 'yellow' ? t('Attention','تنبيه') : t('Critical','حرج')}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MetricRow({ label, value, pct, invert = false }: { label: string; value: string; pct: number; invert?: boolean }) {
  const effectivePct = invert ? pct : pct;
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] text-slate-400 w-16 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-slate-700/80 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-700',
          effectivePct >= 100 ? 'bg-emerald-500' : effectivePct >= 80 ? 'bg-amber-500' : 'bg-red-500'
        )} style={{ width: `${Math.min(Math.max(effectivePct, 0), 100)}%` }} />
      </div>
      <span className="text-[11px] font-semibold text-white w-10 text-end">{value}</span>
    </div>
  );
}
