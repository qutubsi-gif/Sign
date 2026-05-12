'use client';
import { Star, TrendingDown, AlertCircle, ThumbsUp, Minus, ThumbsDown } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import KPICard from '@/components/ui/KPICard';
import { useLang } from '@/contexts/LanguageContext';
import { npsData, npsMonthly, npsCategories, regionalData, salesAssociates } from '@/lib/data';
import { cn } from '@/lib/utils';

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

function NPSGauge({ score }: { score: number }) {
  const angle = ((score + 100) / 200) * 180;
  const color = score >= 50 ? '#22c55e' : score >= 0 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 110" className="w-48">
        <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="12" strokeLinecap="round" />
        <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="12" />
        <path d="M 10 100 A 90 90 0 0 1 100 10" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        <path d="M 100 10 A 90 90 0 0 1 190 100" fill="none" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        <line
          x1="100" y1="100"
          x2={100 + 70 * Math.cos(((angle - 180) * Math.PI) / 180)}
          y2={100 + 70 * Math.sin(((angle - 180) * Math.PI) / 180)}
          stroke={color} strokeWidth="3" strokeLinecap="round"
        />
        <circle cx="100" cy="100" r="6" fill={color} />
      </svg>
      <div className="text-center -mt-3">
        <span className="text-3xl font-black text-white">{score}</span>
        <span className="text-sm text-slate-400 ms-1">pts</span>
      </div>
    </div>
  );
}

export default function NPSDashboard() {
  const { t, lang } = useLang();

  const total = npsData.promoters + npsData.passives + npsData.detractors;

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('NPS Dashboard','لوحة مؤشر رضا العملاء')}
        subtitle={t('Customer satisfaction monitoring and trend analysis','مراقبة رضا العملاء وتحليل الاتجاهات')}
        icon={<Star size={20} />}
      />

      {/* NPS Score + breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Gauge */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 flex flex-col items-center justify-center">
          <h3 className="text-sm font-bold text-white mb-2">{t('Current NPS Score','مؤشر رضا العملاء الحالي')}</h3>
          <NPSGauge score={npsData.overall} />
          <div className="flex gap-4 mt-3 text-xs">
            <span className="text-red-400">{t('Detractor','معارض')}: -100</span>
            <span className="text-amber-400">{t('Passive','محايد')}: 0</span>
            <span className="text-emerald-400">{t('Promoter','مروج')}: +100</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">{t('Based on','بناءً على')} {npsData.responses} {t('responses','استجابة')}</p>
        </div>

        {/* Breakdown */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Response Breakdown','تفصيل الاستجابات')}</h3>
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <ThumbsUp size={16} className="text-emerald-400" />
                <span className="text-sm font-bold text-white">{t('Promoters','المروجون')}</span>
                <span className="ms-auto text-xl font-black text-emerald-400">{npsData.promoters}%</span>
              </div>
              <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${npsData.promoters}%` }} />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">{Math.round(total * npsData.promoters / 100)} {t('customers scored 9-10','عملاء أعطوا 9-10')}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Minus size={16} className="text-amber-400" />
                <span className="text-sm font-bold text-white">{t('Passives','المحايدون')}</span>
                <span className="ms-auto text-xl font-black text-amber-400">{npsData.passives}%</span>
              </div>
              <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${npsData.passives}%` }} />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">{Math.round(total * npsData.passives / 100)} {t('customers scored 7-8','عملاء أعطوا 7-8')}</p>
            </div>
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
              <div className="flex items-center gap-2 mb-2">
                <ThumbsDown size={16} className="text-red-400" />
                <span className="text-sm font-bold text-white">{t('Detractors','المعارضون')}</span>
                <span className="ms-auto text-xl font-black text-red-400">{npsData.detractors}%</span>
              </div>
              <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${npsData.detractors}%` }} />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">{Math.round(total * npsData.detractors / 100)} {t('customers scored 0-6','عملاء أعطوا 0-6')}</p>
            </div>
          </div>
        </div>

        {/* Center comparison */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('NPS by Center','مؤشر NPS حسب المركز')}</h3>
          <div className="space-y-3">
            {regionalData.map(c => (
              <div key={c.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-white font-medium">{lang === 'ar' ? c.nameAr : c.nameEn}</span>
                  <span className={cn('text-sm font-bold',
                    c.npsScore >= 70 ? 'text-emerald-400' : c.npsScore >= 55 ? 'text-amber-400' : 'text-red-400'
                  )}>{c.npsScore}</span>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all duration-700',
                    c.npsScore >= 70 ? 'bg-emerald-500' : c.npsScore >= 55 ? 'bg-amber-500' : 'bg-red-500'
                  )} style={{ width: `${(c.npsScore / 100) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
            <p className="text-[11px] text-red-400">
              ⚠️ {t('Al Wajh NPS at 54 — 16 pts below target. Immediate action required.','مؤشر NPS للوجه عند 54 — 16 نقطة دون الهدف. إجراء فوري مطلوب.')}
            </p>
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-1">{t('NPS Monthly Trend','الاتجاه الشهري لمؤشر NPS')}</h3>
        <p className="text-xs text-slate-400 mb-4">{t('Promoters, passives and detractors over time','المروجون والمحايدون والمعارضون عبر الزمن')}</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={npsMonthly} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="nps"        name="NPS Score"    stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="promoters"  name="Promoters%"   stroke="#22c55e" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="detractors" name="Detractors%"  stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Complaint categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Complaint Categories','فئات الشكاوى')}</h3>
          <div className="space-y-2">
            {npsCategories.map((cat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-32 flex-shrink-0">
                  <p className="text-[11px] text-slate-300 truncate">{lang === 'ar' ? cat.categoryAr : cat.category}</p>
                </div>
                <div className="flex-1 h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all duration-700',
                    cat.score >= 75 ? 'bg-emerald-500' : cat.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                  )} style={{ width: `${cat.score}%` }} />
                </div>
                <div className="flex items-center gap-2 w-20 text-end justify-end">
                  <span className={cn('text-xs font-bold',
                    cat.score >= 75 ? 'text-emerald-400' : cat.score >= 60 ? 'text-amber-400' : 'text-red-400'
                  )}>{cat.score}</span>
                  {cat.complaints > 30 && <AlertCircle size={12} className="text-red-400 flex-shrink-0" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Associate NPS */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('NPS by Associate','مؤشر NPS حسب المندوب')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={salesAssociates.map(a => ({
              name: (lang === 'ar' ? a.nameAr : a.nameEn).split(' ')[0],
              nps: a.nps,
              target: 70,
            }))} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[40, 80]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="nps" name="NPS" radius={[4,4,0,0]} maxBarSize={36}
                fill="#3B82F6"
              />
              <Bar dataKey="target" name="Target" radius={[4,4,0,0]} maxBarSize={36} fill="#C9A84C" fillOpacity={0.4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Root Cause */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20">
        <div className="flex items-start gap-3">
          <span className="text-xl mt-0.5">🤖</span>
          <div>
            <p className="text-sm font-bold text-white mb-1">{t('AI Root Cause Analysis','تحليل السبب الجذري بالذكاء الاصطناعي')}</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t(
                'Primary NPS drivers identified: (1) Wait time at delivery — accounting for 34% of detractor scores. (2) Finance approval delays causing customer frustration at Al Wajh. (3) Incomplete vehicle preparation at Yanbu noted in 18% of detractor comments. Recommend: streamlined delivery process with pre-preparation checklist and dedicated finance liaison at each center.',
                'المحركات الرئيسية لمؤشر NPS: (1) وقت الانتظار عند التسليم — يمثل 34% من درجات المعارضين. (2) تأخيرات الموافقة التمويلية تسبب إحباطاً للعملاء في الوجه. (3) التجهيز غير المكتمل للسيارة في ينبع في 18% من تعليقات المعارضين. توصية: تبسيط عملية التسليم مع قائمة تجهيز مسبقة ومنسق تمويل مخصص في كل مركز.'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
