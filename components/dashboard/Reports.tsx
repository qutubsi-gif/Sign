'use client';
import { useState } from 'react';
import {
  FileText, Download, Mail, Calendar, Clock, CheckCircle,
  FileSpreadsheet, Presentation, FileImage, RefreshCw, Plus,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

const reportTemplates = [
  {
    id: 1, icon: FileSpreadsheet, titleEn: 'Executive KPI Summary', titleAr: 'ملخص المؤشرات التنفيذية',
    descEn: 'Complete KPI overview for management', descAr: 'نظرة شاملة على المؤشرات للإدارة',
    format: 'Excel', lastRun: '2 hours ago', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    id: 2, icon: Presentation, titleEn: 'Monthly Performance Deck', titleAr: 'شريحة الأداء الشهري',
    descEn: 'PowerPoint presentation ready for board', descAr: 'عرض بوربوينت جاهز للمجلس',
    format: 'PowerPoint', lastRun: '1 day ago', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  },
  {
    id: 3, icon: FileText, titleEn: 'Regional Operations Report', titleAr: 'تقرير العمليات الإقليمية',
    descEn: 'Detailed center-by-center analysis', descAr: 'تحليل مفصّل مركز بمركز',
    format: 'PDF', lastRun: '3 days ago', color: 'text-red-400 bg-red-500/10 border-red-500/20',
  },
  {
    id: 4, icon: FileImage, titleEn: 'NPS & Customer Report', titleAr: 'تقرير رضا العملاء',
    descEn: 'NPS trends, complaints, recommendations', descAr: 'اتجاهات NPS والشكاوى والتوصيات',
    format: 'PDF', lastRun: '5 days ago', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 5, icon: FileSpreadsheet, titleEn: 'Sales Associate Scorecard', titleAr: 'بطاقة أداء المندوبين',
    descEn: 'Individual performance with rankings', descAr: 'الأداء الفردي مع الترتيب',
    format: 'Excel', lastRun: '1 week ago', color: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    id: 6, icon: FileSpreadsheet, titleEn: 'Delivery Aging Report', titleAr: 'تقرير أعمار التسليم',
    descEn: 'Pending vehicles and delay analysis', descAr: 'السيارات المعلقة وتحليل التأخيرات',
    format: 'Excel', lastRun: '12 hours ago', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
];

const scheduledReports = [
  { id: 1, nameEn: 'Daily KPI Digest', nameAr: 'ملخص المؤشرات اليومي', freq: 'Daily 7:00 AM', recipients: 4, format: 'PDF', status: 'active' },
  { id: 2, nameEn: 'Weekly Performance', nameAr: 'الأداء الأسبوعي', freq: 'Every Monday 8:00 AM', recipients: 8, format: 'Excel', status: 'active' },
  { id: 3, nameEn: 'Monthly Board Report', nameAr: 'تقرير المجلس الشهري', freq: '1st of each month', recipients: 3, format: 'PPT', status: 'active' },
  { id: 4, nameEn: 'NPS Weekly Alert', nameAr: 'تنبيه NPS الأسبوعي', freq: 'Every Thursday 9:00 AM', recipients: 6, format: 'PDF', status: 'paused' },
];

function ReportCard({ report, onDownload }: { report: typeof reportTemplates[0]; onDownload: (id: number) => void }) {
  const { t, lang } = useLang();
  const Icon = report.icon;
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onDownload(report.id); }, 1500);
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 hover:border-slate-600/60 transition-all duration-200 hover:scale-[1.01] group">
      <div className="flex items-start gap-3 mb-3">
        <div className={cn('p-2.5 rounded-xl border flex-shrink-0', report.color)}>
          <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white leading-tight">{lang === 'ar' ? report.titleAr : report.titleEn}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">{lang === 'ar' ? report.descAr : report.descEn}</p>
        </div>
        <span className="text-[10px] font-bold text-slate-400 bg-slate-700/60 px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0">
          {report.format}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[10px] text-slate-500 flex items-center gap-1">
          <Clock size={10} />
          {t('Last:', 'آخر مرة:')} {report.lastRun}
        </span>
        <button
          onClick={handleDownload}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
            loading
              ? 'bg-slate-700 text-slate-400 cursor-wait'
              : 'bg-alj-red/15 text-alj-red border border-alj-red/30 hover:bg-alj-red/25',
          )}
        >
          {loading ? (
            <><RefreshCw size={12} className="animate-spin" /> {t('Generating...','جارٍ الإنشاء...')}</>
          ) : (
            <><Download size={12} /> {t('Export','تصدير')}</>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Reports() {
  const { t, lang } = useLang();
  const [downloaded, setDownloaded] = useState<number[]>([]);
  const [showScheduler, setShowScheduler] = useState(false);

  const onDownload = (id: number) => setDownloaded(prev => [...prev, id]);

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('Reports & Export','التقارير والتصدير')}
        subtitle={t('Generate, schedule, and export comprehensive reports','إنشاء وجدولة وتصدير التقارير الشاملة')}
        icon={<FileText size={20} />}
        action={
          <button
            onClick={() => setShowScheduler(!showScheduler)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-alj-red/15 text-alj-red border border-alj-red/30 text-xs font-medium hover:bg-alj-red/25 transition-colors"
          >
            <Plus size={14} />
            {t('Schedule Report','جدولة تقرير')}
          </button>
        }
      />

      {/* Quick Export Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-alj-navy via-alj-slate to-alj-steel border border-alj-red/20 p-5">
        <div className="absolute inset-0 bg-gradient-to-r from-alj-red/5 to-transparent" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
          <div>
            <h3 className="text-base font-bold text-white">{t('Quick Export — Current View','تصدير سريع — العرض الحالي')}</h3>
            <p className="text-xs text-slate-400">{t('Export all dashboard data as of now (May 2026)','تصدير جميع بيانات اللوحة حتى الآن (مايو 2026)')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { format: 'Excel', icon: FileSpreadsheet, color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' },
              { format: 'PDF',   icon: FileText,        color: 'text-red-400 bg-red-500/15 border-red-500/30' },
              { format: 'PPT',   icon: Presentation,    color: 'text-orange-400 bg-orange-500/15 border-orange-500/30' },
            ].map(f => {
              const Icon = f.icon;
              return (
                <button key={f.format} className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all hover:scale-105',
                  f.color,
                )}>
                  <Icon size={16} />
                  {t(`Export ${f.format}`,`تصدير ${f.format}`)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3">{t('Report Templates','قوالب التقارير')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {reportTemplates.map(r => (
            <div key={r.id} className="relative">
              {downloaded.includes(r.id) && (
                <div className="absolute top-2 end-2 z-10 flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-2 py-0.5">
                  <CheckCircle size={10} /> {t('Downloaded','تم التحميل')}
                </div>
              )}
              <ReportCard report={r} onDownload={onDownload} />
            </div>
          ))}
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white">{t('Scheduled Reports','التقارير المجدولة')}</h3>
          <span className="text-xs text-slate-400">{scheduledReports.filter(r => r.status === 'active').length} {t('active','نشط')}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700/50">
                {[t('Report Name','اسم التقرير'), t('Frequency','التكرار'), t('Recipients','المستلمون'), t('Format','الصيغة'), t('Status','الحالة'), t('Actions','الإجراءات')].map(h => (
                  <th key={h} className="text-start text-[11px] text-slate-400 font-medium pb-3 pe-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scheduledReports.map(r => (
                <tr key={r.id} className="border-b border-slate-700/20 hover:bg-slate-700/20">
                  <td className="py-3 pe-4 font-semibold text-white">{lang === 'ar' ? r.nameAr : r.nameEn}</td>
                  <td className="py-3 pe-4 text-slate-400 flex items-center gap-1.5">
                    <Calendar size={12} className="text-slate-500" /> {r.freq}
                  </td>
                  <td className="py-3 pe-4">
                    <div className="flex items-center gap-1 text-slate-300">
                      <Mail size={12} className="text-slate-500" />
                      {r.recipients} {t('people','أشخاص')}
                    </div>
                  </td>
                  <td className="py-3 pe-4">
                    <span className="text-[10px] font-bold bg-slate-700/60 text-slate-300 px-2 py-0.5 rounded">{r.format}</span>
                  </td>
                  <td className="py-3 pe-4">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                      r.status === 'active' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-slate-700 text-slate-400 border-slate-600'
                    )}>
                      {r.status === 'active' ? t('● Active','● نشط') : t('⏸ Paused','⏸ متوقف')}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button className="text-alj-red hover:underline text-[11px]">{t('Edit','تعديل')}</button>
                      <button className="text-slate-500 hover:text-red-400 text-[11px]">{t('Pause','إيقاف')}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Auto-generated summary */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 rounded-lg bg-violet-500/20">
            <FileText size={16} className="text-violet-400" />
          </div>
          <h3 className="text-sm font-bold text-white">{t('Auto-Generated Executive Summary','الملخص التنفيذي المُنشأ تلقائياً')}</h3>
          <span className="text-[10px] text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded px-2 py-0.5 ms-auto">AI Generated</span>
        </div>
        <div className="prose prose-sm prose-invert max-w-none text-slate-300 space-y-3 text-xs leading-relaxed">
          <p>
            <strong className="text-white">{t('Period:','الفترة:')} </strong>
            {t('May 2026 | ALJ Motors — Western Region Management','مايو 2026 | ALJ موتورز — إدارة المنطقة الغربية')}
          </p>
          <p>
            <strong className="text-white">{t('Performance Summary:','ملخص الأداء:')} </strong>
            {t(
              'The region achieved 91.7% of its vehicle sales target (1,284 of 1,400 units) with a gross profit of SAR 18.6M. Accessories revenue reached SAR 4.82M (+12.4% MoM). The overall NPS score stands at 67 points, slightly below the 70-point target.',
              'حققت المنطقة 91.7% من هدف مبيعات السيارات (1,284 من 1,400 وحدة) بربح إجمالي بلغ 18.6 مليون ريال. وصلت إيرادات الملحقات إلى 4.82 مليون ريال (+12.4% شهرياً). يبلغ مؤشر NPS الإجمالي 67 نقطة، أدنى قليلاً من هدف 70 نقطة.'
            )}
          </p>
          <p>
            <strong className="text-white">{t('Key Concern:','المخاوف الرئيسية:')} </strong>
            {t(
              'Al Wajh Center requires immediate management attention: 75.5% target achievement, NPS at 54 (critical), and average delivery days at 12.4 (target: 7). Recommended action: regional manager visit within 48 hours.',
              'مركز الوجه يتطلب اهتماماً إدارياً فورياً: تحقيق هدف 75.5%، مؤشر NPS عند 54 (حرج)، ومتوسط أيام التسليم 12.4 (الهدف: 7). الإجراء الموصى به: زيارة مدير إقليمي خلال 48 ساعة.'
            )}
          </p>
          <p>
            <strong className="text-white">{t('Highlight:','إبراز:')} </strong>
            {t(
              'Al Salam Showroom continues to outperform with 95.3% target achievement, top NPS (69), and best accessories attachment rate (72.1%). Ahmed Al-Rashidi at Madinah Main Center ranked #1 in sales (94 units) with NPS 74.',
              'صالة عرض السلام تواصل التفوق بتحقيق 95.3% من الهدف، أفضل مؤشر NPS (69)، وأفضل معدل ربط ملحقات (72.1%). أحمد الراشدي في مركز المدينة الرئيسي حل في المرتبة الأولى في المبيعات (94 وحدة) مع مؤشر NPS 74.'
            )}
          </p>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-alj-red/15 text-alj-red border border-alj-red/30 text-xs font-medium hover:bg-alj-red/25 transition-colors">
            <Download size={14} /> {t('Download Summary PDF','تحميل PDF الملخص')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-700/60 text-slate-300 border border-slate-600/50 text-xs font-medium hover:bg-slate-700 transition-colors">
            <Mail size={14} /> {t('Email to Management','إرسال بريد إلكتروني للإدارة')}
          </button>
        </div>
      </div>
    </div>
  );
}
