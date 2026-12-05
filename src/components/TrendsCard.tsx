import React from 'react';
import { TrendingUp, Flame, ArrowRight, Lightbulb } from 'lucide-react';
import type { AppLanguage, TrendData } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { TrustBadge } from './TrustBadge.js';

interface TrendsCardProps {
  language: AppLanguage;
  data: TrendData;
}

export const TrendsCard: React.FC<TrendsCardProps> = ({ language, data }) => {
  const t = TRANSLATIONS[language].dashboard;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md flex flex-col justify-between space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF7A1A] flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-black text-[#0F172A] tracking-tight">
              {t.trendsTitle}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.trendsSubtitle}</p>
        </div>
        <TrustBadge data={data.trustBadge} />
      </div>

      {/* Headline & Consumer Insight */}
      <div className="p-4 rounded-2xl bg-gradient-to-tr from-amber-500/10 via-orange-500/5 to-slate-50 border border-amber-200/60">
        <div className="flex items-center gap-2 text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">
          <Flame className="w-4 h-4" />
          <span>Daily Micro-Trend Spotlight</span>
        </div>
        <h4 className="text-base sm:text-lg font-black text-[#0F172A] leading-tight">
          {data.headline}
        </h4>
        <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
          {data.consumerInsight}
        </p>
      </div>

      {/* What is trending right now list */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">
          {t.whatIsTrending}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {data.whatIsTrending.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 font-medium flex items-start gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A] shrink-0 mt-1.5"></span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable Today Change Card */}
      <div className="p-4 rounded-2xl bg-orange-50/90 border border-orange-200 text-orange-950 flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-[#FF7A1A] text-white flex items-center justify-center shrink-0">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-black text-[#FF7A1A] tracking-wider block">
            {t.actionToday}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5 leading-snug">
            {data.whatToChangeToday}
          </p>
        </div>
      </div>
    </div>
  );
};
