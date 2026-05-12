'use client';
import { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, Lightbulb, BarChart2, Send, Sparkles } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLang } from '@/contexts/LanguageContext';
import { aiInsights, monthlySalesTrend } from '@/lib/data';
import { cn } from '@/lib/utils';

const INSIGHT_ICONS: Record<string, React.ElementType> = {
  risk: AlertTriangle, forecast: BarChart2, opportunity: Lightbulb, trend: TrendingUp,
};

const INSIGHT_STYLES: Record<string, { border: string; bg: string; iconBg: string; badgeBg: string; badgeText: string }> = {
  high:   { border: 'border-red-500/30',    bg: 'bg-red-500/5',    iconBg: 'bg-red-500/20 text-red-400',    badgeBg: 'bg-red-500/15',    badgeText: 'text-red-400'    },
  medium: { border: 'border-amber-500/30',  bg: 'bg-amber-500/5',  iconBg: 'bg-amber-500/20 text-amber-400', badgeBg: 'bg-amber-500/15',  badgeText: 'text-amber-400'  },
  low:    { border: 'border-blue-500/30',   bg: 'bg-blue-500/5',   iconBg: 'bg-blue-500/20 text-blue-400',  badgeBg: 'bg-blue-500/15',   badgeText: 'text-blue-400'   },
};

const FORECAST_DATA = [
  ...monthlySalesTrend.slice(-4).map(m => ({ ...m, forecast: null })),
  { month: 'Jun', actual: null, target: 130, forecast: 126 },
  { month: 'Jul', actual: null, target: 135, forecast: 132 },
  { month: 'Aug', actual: null, target: 140, forecast: 138 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/80 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p: any, i: number) => p.value !== null && (
        <div key={i} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const chatSuggestions = [
  'What is the main reason for low NPS at Al Wajh?',
  'Which model should we promote next month?',
  'Show me top 3 risks for Q3',
  'Forecast accessories revenue for next quarter',
];
const chatSuggestionsAr = [
  'ما السبب الرئيسي لانخفاض NPS في الوجه؟',
  'أي موديل نروج له الشهر القادم؟',
  'أظهر أكبر 3 مخاطر للربع الثالث',
  'توقع إيرادات الملحقات للربع القادم',
];

const chatResponses: Record<string, string> = {
  'What is the main reason for low NPS at Al Wajh?': 'Based on 842 customer responses, the top 3 NPS detractors at Al Wajh are: (1) Average delivery wait of 12.4 days vs 7-day target (34% of complaints), (2) Finance approval delays affecting 8 out of 10 customers, (3) Vehicle preparation quality issues noted in 18% of responses. Priority action: deploy a dedicated delivery coordinator and pre-approve finance paperwork checklist.',
  'Which model should we promote next month?': 'AI Recommendation: Focus on RAV4 and Corolla. Both show 5%+ consecutive monthly growth with strong pipeline. RAV4 has the highest conversion rate (18%) and profit margin alignment. Corolla has fastest sales velocity. Suggest bundling accessories package promotion with both models to boost attachment rates.',
  'Show me top 3 risks for Q3': '1. Al Wajh Target Miss (High): At 75.5% achievement with current trajectory, risk of missing Q3 target by 45+ units. 2. Delivery SLA Breach (High): 38 vehicles delayed beyond 10 days — risk of NPS cascading below 50 at Al Wajh. 3. Accessories Revenue Gap (Medium): Yanbu and Al Wajh combined shortfall of SAR 480K/month if attachment rates remain unchanged.',
  'Forecast accessories revenue for next quarter?': 'Q3 Accessories Forecast: SAR 5.2M (confidence: 78%). Assumptions: Madinah maintains 68% attach rate, Al Salam grows to 75%, Yanbu improves to 62% with coaching, Al Wajh recovers to 50%. Key drivers: Extended Warranty renewal season, new Hilux accessories package launch in August. Risk factors: Al Wajh performance uncertainty (±SAR 120K).',
};

export default function AIInsights() {
  const { t, lang } = useLang();
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const suggestions = lang === 'ar' ? chatSuggestionsAr : chatSuggestions;

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setChatHistory(prev => [...prev, { role: 'user', text }]);
    setChatInput('');
    setIsTyping(true);
    setTimeout(() => {
      const response = chatResponses[text] ||
        'Based on the current data analysis, I recommend reviewing the KPI trends and focusing on the identified bottlenecks. Would you like a detailed breakdown of any specific area?';
      setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title={t('AI Insights & Intelligence','تحليلات الذكاء الاصطناعي')}
        subtitle={t('Predictive analytics, forecasting, and smart recommendations','التحليلات التنبؤية والتوقعات والتوصيات الذكية')}
        icon={<Brain size={20} />}
        action={
          <div className="flex items-center gap-1.5 text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-lg px-3 py-1.5">
            <Sparkles size={12} />
            {t('AI Active','الذكاء الاصطناعي نشط')}
          </div>
        }
      />

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiInsights.map(insight => {
          const Icon = INSIGHT_ICONS[insight.type];
          const style = INSIGHT_STYLES[insight.priority];
          return (
            <div key={insight.id} className={cn(
              'rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.01]',
              style.border, style.bg,
            )}>
              <div className="flex items-start gap-3">
                <div className={cn('p-2 rounded-xl flex-shrink-0', style.iconBg)}>
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn('text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded', style.badgeBg, style.badgeText)}>
                      {insight.priority} priority
                    </span>
                    <span className="text-[10px] text-slate-500 capitalize">{insight.type}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">
                    {lang === 'ar' ? insight.titleAr : insight.titleEn}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lang === 'ar' ? insight.descAr : insight.descEn}
                  </p>
                  <button className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-alj-red hover:underline">
                    → {insight.action}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Forecast Chart */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-bold text-white">{t('AI Sales Forecast','توقع المبيعات بالذكاء الاصطناعي')}</h3>
          <span className="text-[10px] text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded px-2 py-0.5">
            78% {t('Confidence','ثقة')}
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-4">{t('Historical + 3-month AI projection','تاريخي + توقع 3 أشهر بالذكاء الاصطناعي')}</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={FORECAST_DATA} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="actualGradAI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#CC0000" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#CC0000" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#8B5CF6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="actual" name="Actual" stroke="#CC0000" strokeWidth={2.5} fill="url(#actualGradAI)" connectNulls={false} dot={{ r: 3, fill: '#CC0000' }} />
            <Area type="monotone" dataKey="forecast" name="AI Forecast" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 3" fill="url(#forecastGrad)" connectNulls={false} dot={{ r: 3, fill: '#8B5CF6' }} />
            <Area type="monotone" dataKey="target" name="Target" stroke="#C9A84C" strokeWidth={1.5} strokeDasharray="4 2" fill="none" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI Chatbot */}
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-700/50 bg-gradient-to-r from-violet-500/10 to-transparent">
          <div className="p-1.5 rounded-xl bg-violet-500/20">
            <Brain size={16} className="text-violet-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">{t('ALJ AI Assistant','مساعد ALJ الذكي')}</p>
            <p className="text-[10px] text-violet-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              {t('Online — Ask me about your dashboard data','متصل — اسألني عن بيانات لوحتك')}
            </p>
          </div>
        </div>

        {/* Chat area */}
        <div className="p-4 min-h-[200px] max-h-[300px] overflow-y-auto space-y-3">
          {chatHistory.length === 0 && (
            <div className="text-center py-8">
              <Sparkles size={32} className="text-violet-400 mx-auto mb-2" />
              <p className="text-sm text-slate-400">{t('Ask me anything about your operations data','اسألني أي شيء عن بيانات عملياتك')}</p>
            </div>
          )}
          {chatHistory.map((msg, i) => (
            <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div className={cn(
                'max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed',
                msg.role === 'user'
                  ? 'bg-alj-red/20 text-white rounded-br-sm'
                  : 'bg-slate-700/60 text-slate-200 rounded-bl-sm',
              )}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-700/60 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  {[0,1,2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {chatHistory.length === 0 && (
          <div className="px-4 pb-2">
            <p className="text-[10px] text-slate-500 mb-2">{t('Suggested questions:','أسئلة مقترحة:')}</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.slice(0, 3).map((s, i) => (
                <button key={i}
                  onClick={() => sendMessage(chatSuggestions[i])}
                  className="text-[11px] text-violet-400 border border-violet-500/25 bg-violet-500/10 rounded-lg px-2.5 py-1 hover:bg-violet-500/20 transition-colors text-start max-w-[200px] truncate"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 bg-slate-700/50 border border-slate-600/50 rounded-xl px-3 py-2">
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(chatInput)}
              placeholder={t('Ask about sales, NPS, delivery...','اسأل عن المبيعات، NPS، التسليم...')}
              className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 outline-none"
            />
            <button
              onClick={() => sendMessage(chatInput)}
              disabled={!chatInput.trim()}
              className="p-1.5 rounded-lg bg-alj-red/20 text-alj-red hover:bg-alj-red/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
