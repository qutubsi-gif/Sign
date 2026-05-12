'use client';
import { useState } from 'react';
import { Calendar, Building2, Users, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLang } from '@/contexts/LanguageContext';

const periods = ['Daily','Weekly','Monthly','Quarterly'];
const periodsAr = ['يومي','أسبوعي','شهري','ربع سنوي'];
const centers  = ['All Centers','Madinah Main','Al Salam','Yanbu','Al Wajh'];
const centersAr = ['كل المراكز','المدينة الرئيسي','السلام','ينبع','الوجه'];
const brands   = ['All Brands','Toyota','Lexus'];
const brandsAr = ['كل الماركات','تويوتا','لكزس'];

interface FilterBarProps {
  className?: string;
}

function Select({ label, labelAr, options, optionsAr, icon: Icon, lang }: {
  label: string; labelAr: string; options: string[]; optionsAr: string[];
  icon: React.ElementType; lang: string;
}) {
  const [val, setVal] = useState(0);
  const opts  = lang === 'ar' ? optionsAr : options;
  const lbl   = lang === 'ar' ? labelAr   : label;
  return (
    <div className="flex items-center gap-1.5 bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-1.5">
      <Icon size={14} className="text-slate-400 flex-shrink-0" />
      <span className="text-[11px] text-slate-400 whitespace-nowrap">{lbl}:</span>
      <select
        value={val}
        onChange={e => setVal(Number(e.target.value))}
        className="bg-transparent text-white text-xs font-medium outline-none cursor-pointer min-w-[80px]"
      >
        {opts.map((o, i) => <option key={i} value={i} className="bg-slate-800">{o}</option>)}
      </select>
    </div>
  );
}

export default function FilterBar({ className }: FilterBarProps) {
  const { lang, t } = useLang();
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <Select label="Period"  labelAr="الفترة"   options={periods}  optionsAr={periodsAr}  icon={Calendar}  lang={lang} />
      <Select label="Center"  labelAr="المركز"   options={centers}  optionsAr={centersAr}  icon={Building2} lang={lang} />
      <Select label="Brand"   labelAr="الماركة"  options={brands}   optionsAr={brandsAr}   icon={Tag}       lang={lang} />
      <button className="flex items-center gap-1.5 bg-alj-red/15 border border-alj-red/30 text-alj-red rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-alj-red/25 transition-colors">
        <Users size={14} />
        {t('Assign Associate', 'تعيين مندوب')}
      </button>
    </div>
  );
}
