'use client';
import { Truck, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import KPICard from '@/components/ui/KPICard';
import { useLang } from '@/contexts/LanguageContext';
import { deliveryData, deliveryDelayReasons, deliveryAgingData, deliveryTrend, regionalData } from '@/lib/data';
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

const pendingVehicles = [
  { id: 'ALJ-2024-0891', model: 'Camry 2.5L',      customer: 'Mohammed Al-Otaibi', days: 18, reason: 'Bank Approval',        status: 'critical', center: 'Al Wajh'  },
  { id: 'ALJ-2024-0887', model: 'Land Cruiser GXR', customer: 'Fahad Al-Shahrani',  days: 15, reason: 'Registration Delay',   status: 'critical', center: 'Yanbu'    },
  { id: 'ALJ-2024-0892', model: 'RAV4 2.0',         customer: 'Khalid Al-Bishi',    days: 12, reason: 'Parts Availability',   status: 'warning',  center: 'Al Wajh'  },
  { id: 'ALJ-2024-0884', model: 'Hilux 2.7L',       customer: 'Abdullah Al-Ghamdi', days: 9,  reason: 'Customer Documents',  status: 'warning',  center: 'Madinah'  },
  { id: 'ALJ-2024-0896', model: 'Corolla 1.6L',     customer: 'Omar Al-Zahrani',    days: 6,  reason: 'Vehicle Preparation', status: 'ok',       center: 'Al Salam' },
  { id: 'ALJ-2024-0899', model: 'Fortuner 2.7L',    customer: 'Ali Al-Mutairi',     days: 4,  reason: 'In Progress',         status: 'ok',       center: 'Madinah'  },
];

export default function DeliveryDashboard() {
  const { t, lang } = useLang();

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Vehicle Delivery Dashboard','لوحة تسليم السيارات')}
        subtitle={t('Track delivery SLAs, delays, and bottlenecks','تتبع معايير الخدمة والتأخيرات والاختناقات')}
        icon={<Truck size={20} />}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title={t('Avg Delivery Days','متوسط أيام التسليم')}
          value={`${deliveryData.avgDays} days`}
          subtitle={t('Target: 7 days','الهدف: 7 أيام')}
          trend={-deliveryData.avgDays + 7}
          icon={<Clock size={18} />}
          status={deliveryData.avgDays <= 7 ? 'green' : deliveryData.avgDays <= 10 ? 'yellow' : 'red'}
          accentColor="from-violet-500 to-violet-700"
        />
        <KPICard
          title={t('Pending Deliveries','التسليمات المعلقة')}
          value={deliveryData.pending}
          subtitle={t('Vehicles awaiting delivery','سيارات بانتظار التسليم')}
          trend={-5.2}
          icon={<Truck size={18} />}
          status="yellow"
          accentColor="from-amber-500 to-amber-700"
        />
        <KPICard
          title={t('Delayed Deliveries','التسليمات المتأخرة')}
          value={deliveryData.delayed}
          subtitle={t('>10 days beyond SLA','تجاوز 10 أيام من المعيار')}
          trend={-8.1}
          icon={<AlertTriangle size={18} />}
          status="red"
          accentColor="from-red-600 to-red-800"
        />
        <KPICard
          title={t('On-Time Rate','معدل التسليم في الوقت')}
          value={`${deliveryData.onTime}%`}
          subtitle={t('Target: 90%','الهدف: 90%')}
          trend={2.1}
          icon={<CheckCircle size={18} />}
          status={deliveryData.onTime >= 90 ? 'green' : deliveryData.onTime >= 75 ? 'yellow' : 'red'}
          accentColor="from-emerald-500 to-emerald-700"
          progress={deliveryData.onTime}
        />
      </div>

      {/* SLA by center + aging */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Delivery Days by Center','أيام التسليم حسب المركز')}</h3>
          <div className="space-y-4">
            {regionalData.map(c => {
              const pct = Math.min((7 / c.deliveryDays) * 100, 100);
              return (
                <div key={c.id}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-medium text-white">{lang === 'ar' ? c.nameAr : c.nameEn}</span>
                    <div className="flex items-center gap-2">
                      <span className={cn('text-sm font-bold',
                        c.deliveryDays <= 7 ? 'text-emerald-400' : c.deliveryDays <= 10 ? 'text-amber-400' : 'text-red-400'
                      )}>{c.deliveryDays}d</span>
                      {c.deliveryDays > 10 && <AlertTriangle size={12} className="text-red-400" />}
                    </div>
                  </div>
                  <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden relative">
                    <div
                      className={cn('h-full rounded-full transition-all duration-700',
                        c.deliveryDays <= 7 ? 'bg-emerald-500' : c.deliveryDays <= 10 ? 'bg-amber-500' : 'bg-red-500'
                      )}
                      style={{ width: `${pct}%` }}
                    />
                    <div className="absolute inset-y-0 left-[70%] w-px bg-slate-400/60" />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
                    <span>0d</span>
                    <span className="text-amber-400/70">7d target</span>
                    <span>14d</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Aging */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Delivery Aging Distribution','توزيع أعمار التسليم')}</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={deliveryAgingData.map(d => ({
              name: lang === 'ar' ? d.rangeAr : d.range, count: d.count,
            }))} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              {deliveryAgingData.map((d, i) => (
                <Bar key={i} dataKey="count" fill={d.color} radius={[4,4,0,0]} maxBarSize={48} />
              ))}
              <Bar dataKey="count" radius={[4,4,0,0]} maxBarSize={48}>
                {deliveryAgingData.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {deliveryAgingData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: d.color }} />
                <span className="text-[10px] text-slate-400">{lang === 'ar' ? d.rangeAr : d.range}: <span className="text-white font-semibold">{d.count}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delay Reasons + Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Delay Reason Analysis','تحليل أسباب التأخير')}</h3>
          <div className="space-y-3">
            {deliveryDelayReasons.map((r, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-white">{lang === 'ar' ? r.reasonAr : r.reason}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{r.count} {t('cases','حالة')}</span>
                    <span className="text-xs font-bold text-white">{r.pct}%</span>
                  </div>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${r.pct}%`, background: `hsl(${0 + i * 30}, 80%, 55%)` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">{t('Avg Delivery Days Trend','اتجاه متوسط أيام التسليم')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={deliveryTrend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[4, 14]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="avgDays" name={t('Avg Days','متوسط أيام')} stroke="#CC0000" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="delayed" name={t('Delayed','متأخرة')} stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Aging table */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">{t('Pending Delivery Tracking','تتبع التسليمات المعلقة')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700/50">
                {[t('Order ID','رقم الطلب'), t('Model','الموديل'), t('Customer','العميل'), t('Days Waiting','أيام الانتظار'), t('Reason','السبب'), t('Center','المركز'), t('Status','الحالة')].map(h => (
                  <th key={h} className="text-start text-[11px] text-slate-400 font-medium pb-3 pe-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pendingVehicles.map(v => (
                <tr key={v.id} className="border-b border-slate-700/20 hover:bg-slate-700/20">
                  <td className="py-2.5 pe-4 font-mono text-slate-400 text-[11px]">{v.id}</td>
                  <td className="py-2.5 pe-4 font-semibold text-white">{v.model}</td>
                  <td className="py-2.5 pe-4 text-slate-300">{v.customer}</td>
                  <td className="py-2.5 pe-4">
                    <span className={cn('font-bold text-sm', v.days > 14 ? 'text-red-400' : v.days > 9 ? 'text-amber-400' : 'text-emerald-400')}>
                      {v.days}d
                    </span>
                  </td>
                  <td className="py-2.5 pe-4 text-slate-300">{v.reason}</td>
                  <td className="py-2.5 pe-4 text-slate-400">{v.center}</td>
                  <td className="py-2.5">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                      v.status === 'critical' ? 'bg-red-500/15 text-red-400 border-red-500/30' :
                      v.status === 'warning'  ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' :
                      'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    )}>
                      {v.status === 'critical' ? t('⚠ Critical','⚠ حرج') : v.status === 'warning' ? t('! Warning','! تحذير') : t('✓ On Track','✓ في المسار')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
