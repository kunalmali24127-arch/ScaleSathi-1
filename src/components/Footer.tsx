import React from 'react';
import { ShieldCheck, RotateCcw, Trash2, Compass } from 'lucide-react';
import type { AppLanguage } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';

interface FooterProps {
  language: AppLanguage;
  onClearData: () => void;
  onRequestReset: () => void;
  onReplayTour: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onClearData,
  onRequestReset,
  onReplayTour,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <footer className="mt-12 py-8 border-t border-slate-200/80 bg-white/60 text-center text-xs text-slate-500">
      <div className="max-w-4xl mx-auto px-4 space-y-3">
        <div className="flex items-center justify-center gap-1.5 font-bold text-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{t.trustFooter}</span>
        </div>

        {/* Footer Actions: Clear my data | Reset app | Replay tour */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
          <button
            type="button"
            onClick={onClearData}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 underline underline-offset-2 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearMyData}</span>
          </button>

          <span className="text-slate-300">•</span>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 underline underline-offset-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetApp}</span>
          </button>

          <span className="text-slate-300">•</span>

          <button
            type="button"
            onClick={onReplayTour}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7A1A] hover:text-[#E66607] underline underline-offset-2 transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{t.replayTour}</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-400">
          ScaleSathi • Multi-Agent Retail Intelligence for Indian Shop Owners
        </p>
      </div>
    </footer>
  );
};
