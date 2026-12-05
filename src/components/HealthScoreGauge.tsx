import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { AppLanguage, HealthReportData } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { TrustBadge } from './TrustBadge.js';

interface HealthScoreGaugeProps {
  language: AppLanguage;
  data: HealthReportData;
}

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({ language, data }) => {
  const t = TRANSLATIONS[language].dashboard;

  const score = Math.max(0, Math.min(100, Math.round(data.healthScore)));
  const circumference = 2 * Math.PI * 46;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const scoreColor =
    score >= 75 ? '#10B981' : score >= 55 ? '#FF7A1A' : '#EF4444';

  const scoreStatusText =
    score >= 75
      ? language === 'hi'
        ? 'मजबूत और सुरक्षित स्थिति'
        : language === 'mr'
        ? 'मजबूत आणि सुरक्षित स्थिती'
        : 'Strong & Resilient'
      : score >= 55
      ? language === 'hi'
        ? 'सुधार की गुंजाइश'
        : language === 'mr'
        ? 'सुधारणेची गरज'
        : 'Moderate Risk / Leaks'
      : language === 'hi'
      ? 'तत्काल कदम उठाने की जरूरत'
      : language === 'mr'
      ? 'तातडीने लक्ष देण्याची गरज'
      : 'Urgent Margin Overhaul';

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md flex flex-col justify-between space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A1A]"></span>
            <h2 className="text-lg sm:text-xl font-black text-[#0F172A] tracking-tight">
              {t.healthScoreTitle}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.scoreSubtitle}</p>
        </div>
        <TrustBadge data={data.trustBadge} />
      </div>

      {/* Main Gauge & 3-Line Summary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Circular Gauge */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-3">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="46"
                className="stroke-slate-100"
                strokeWidth="8"
                fill="transparent"
              />
              {/* Animated Foreground circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                stroke={scoreColor}
                strokeWidth="8"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>

            {/* Score inside circle */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black text-[#0F172A] tracking-tight">
                {score}
              </span>
              <span className="text-[11px] font-bold text-slate-400 -mt-1">
                out of 100
              </span>
            </div>
          </div>

          <div
            className="mt-3 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5"
            style={{
              backgroundColor: `${scoreColor}15`,
              color: scoreColor,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: scoreColor }}
            ></span>
            {scoreStatusText}
          </div>
        </div>

        {/* 3-Line Punchy Summary */}
        <div className="md:col-span-8 bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200/60 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Executive Summary
          </div>
          <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            {data.summaryLines.map((line, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-[#0F172A]">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 3 Prioritized Actions */}
      <div className="pt-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <ArrowUpRight className="w-4 h-4 text-[#FF7A1A]" />
          {t.topActionsTitle}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.topActions.map((action, idx) => {
            const priorityClass =
              action.priority === 'urgent'
                ? 'bg-red-50 text-red-700 border-red-200'
                : action.priority === 'high'
                ? 'bg-orange-50 text-[#FF7A1A] border-orange-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200';

            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#FF7A1A] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span
                      className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full border ${priorityClass}`}
                    >
                      {action.priority}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {action.timeframe}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#0F172A] leading-snug">
                    {action.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {action.impact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
