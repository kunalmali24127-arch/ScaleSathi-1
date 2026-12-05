import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Calculator,
  ImageIcon,
  TrendingUp,
  FileCheck2,
  CheckCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import type { AppLanguage } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';

interface LoadingProgressProps {
  language: AppLanguage;
  currentStep: number; // 1 to 5
  statusMessage: string;
}

export const LoadingProgress: React.FC<LoadingProgressProps> = ({
  language,
  currentStep,
  statusMessage,
}) => {
  const t = TRANSLATIONS[language].loading;

  const steps = [
    {
      index: 1,
      title: t.steps.competitors,
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      index: 2,
      title: t.steps.pricing,
      icon: <Calculator className="w-4 h-4" />,
    },
    {
      index: 3,
      title: t.steps.marketing,
      icon: <ImageIcon className="w-4 h-4" />,
    },
    {
      index: 4,
      title: t.steps.trends,
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      index: 5,
      title: t.steps.report,
      icon: <FileCheck2 className="w-4 h-4" />,
    },
  ];

  const progressPercent = Math.min(100, Math.round(((currentStep - 0.3) / 5) * 100));

  return (
    <div className="w-full max-w-xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl space-y-6">
        {/* Animated Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#FF7A1A]/10 text-[#FF7A1A] flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            {t.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#FF7A1A] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> {statusMessage || 'Coordinating AI Agents...'}
            </span>
            <span className="text-slate-400">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF7A1A] to-[#FFA756] rounded-full"
              initial={{ width: '10%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ ease: 'easeInOut', duration: 0.5 }}
            />
          </div>
        </div>

        {/* Step-by-Step Checklist */}
        <div className="space-y-3 pt-2">
          {steps.map((st) => {
            const isDone = currentStep > st.index;
            const isCurrent = currentStep === st.index;

            return (
              <div
                key={st.index}
                className={`p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                  isCurrent
                    ? 'bg-orange-50/70 border-[#FF7A1A]/40 shadow-xs'
                    : isDone
                    ? 'bg-emerald-50/50 border-emerald-200/60'
                    : 'bg-slate-50/50 border-slate-100 opacity-50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                    isCurrent
                      ? 'bg-[#FF7A1A] text-white shadow-xs'
                      : isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    st.icon
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-bold truncate ${
                      isCurrent
                        ? 'text-[#0F172A]'
                        : isDone
                        ? 'text-emerald-900'
                        : 'text-slate-500'
                    }`}
                  >
                    {st.title}
                  </div>
                </div>

                {isDone && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Done
                  </span>
                )}
                {isCurrent && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF7A1A] bg-orange-100 px-2 py-0.5 rounded-full animate-pulse">
                    Active
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Skeleton Preview Card */}
        <div className="pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5 animate-pulse">
            <div className="h-3 bg-slate-200 rounded-md w-1/3"></div>
            <div className="h-2.5 bg-slate-200 rounded-md w-3/4"></div>
            <div className="h-2.5 bg-slate-200 rounded-md w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
