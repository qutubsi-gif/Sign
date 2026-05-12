'use client';
import { Bell, Sun, Moon, Languages, Search, RefreshCw, User } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { useLang } from '@/contexts/LanguageContext';
import { ActiveSection } from './Sidebar';

const sectionTitles: Record<ActiveSection, { en: string; ar: string }> = {
  executive:   { en: 'Executive Summary',    ar: 'الملخص التنفيذي' },
  regional:    { en: 'Regional Overview',    ar: 'النظرة الإقليمية' },
  vehicles:    { en: 'Vehicle Sales',        ar: 'مبيعات السيارات' },
  associates:  { en: 'Sales Associates',     ar: 'مندوبو المبيعات' },
  accessories: { en: 'Accessories Sales',    ar: 'مبيعات الملحقات' },
  nps:         { en: 'NPS Dashboard',        ar: 'مؤشر رضا العملاء' },
  delivery:    { en: 'Delivery Tracking',    ar: 'تتبع التسليم' },
  alerts:      { en: 'Smart Alerts',         ar: 'التنبيهات الذكية' },
  ai:          { en: 'AI Insights',          ar: 'تحليلات الذكاء الاصطناعي' },
  reports:     { en: 'Reports & Export',     ar: 'التقارير والتصدير' },
};

interface HeaderProps {
  active: ActiveSection;
}

export default function Header({ active }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const title = sectionTitles[active];
  const now = new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-3 bg-alj-navy/95 backdrop-blur-sm border-b border-slate-800/80">
      {/* Title */}
      <div>
        <h1 className="text-base font-bold text-white">
          {lang === 'ar' ? title.ar : title.en}
        </h1>
        <p className="text-[11px] text-slate-400">{now}</p>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2">
        <Search size={14} className="text-slate-400" />
        <input
          type="text"
          placeholder={t('Search centers, associates...', 'بحث عن مراكز، مندوبين...')}
          className="bg-transparent text-sm text-white placeholder-slate-500 outline-none w-full"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {/* Refresh */}
        <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors" title={t('Refresh', 'تحديث')}>
          <RefreshCw size={16} />
        </button>

        {/* Language toggle */}
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors text-xs font-medium"
        >
          <Languages size={14} />
          {lang === 'en' ? 'العربية' : 'English'}
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
          title={t('Toggle Theme', 'تبديل المظهر')}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 end-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-alj-navy" />
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 hover:bg-slate-700/60 transition-colors">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-alj-red to-alj-darkred flex items-center justify-center">
            <User size={12} className="text-white" />
          </div>
          <div className="hidden md:block text-start">
            <p className="text-xs font-semibold text-white leading-tight">{t('Mohammed Al-Anazi', 'محمد العنزي')}</p>
            <p className="text-[10px] text-slate-400">{t('Regional Manager', 'مدير إقليمي')}</p>
          </div>
        </button>
      </div>
    </header>
  );
}
