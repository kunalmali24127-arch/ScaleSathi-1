import React from 'react';
import { Store, PlusCircle, RotateCcw, Sparkles } from 'lucide-react';
import type { AppLanguage } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';

interface HeaderProps {
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  onNewReport: () => void;
  onRequestReset: () => void;
  hasExistingReport: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onNewReport,
  onRequestReset,
  hasExistingReport,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer shrink-0" onClick={onNewReport}>
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#FF7A1A] to-[#FF9E4A] flex items-center justify-center text-white shadow-md shadow-[#FF7A1A]/20">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0F172A]">
                Scale<span className="text-[#FF7A1A]">Sathi</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A]">
                <Sparkles className="w-2.5 h-2.5" /> AI Advisor
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block leading-none">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Right Actions: Language Toggle + New Report + Reset app */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Language Switcher: EN / हिं / मरा */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/60 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'hi'
                  ? 'bg-[#FF7A1A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिं
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('mr')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'mr'
                  ? 'bg-[#FF7A1A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              मरा
            </button>
          </div>

          {/* New Report Button */}
          {hasExistingReport && (
            <button
              type="button"
              onClick={onNewReport}
              className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-[#FF7A1A] to-[#FF8C33] hover:from-[#E66607] hover:to-[#FF7A1A] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-[#FF7A1A]/30 active:scale-95 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span className="hidden xs:inline sm:inline">{t.newReport}</span>
            </button>
          )}

          {/* Reset app button */}
          <button
            type="button"
            onClick={onRequestReset}
            title={t.resetApp}
            className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-600 hover:text-rose-700 text-xs font-semibold transition-all active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{t.resetApp}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
