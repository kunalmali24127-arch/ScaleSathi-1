import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import {
  Store,
  ClipboardList,
  Bot,
  BarChart3,
  MessageSquareText,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import type { AppLanguage } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';

interface WalkthroughProps {
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  onComplete: () => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
  }),
};

export const Walkthrough: React.FC<WalkthroughProps> = ({
  language,
  onLanguageChange,
  onComplete,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const t = TRANSLATIONS[language].walkthrough;
  const totalSlides = t.slides.length;

  const slideIcons = [
    {
      icon: <Store className="w-14 h-14 sm:w-16 sm:h-16" />,
      gradient: 'from-[#FF7A1A] to-[#FFA154]',
      shadow: 'shadow-[#FF7A1A]/30',
    },
    {
      icon: <ClipboardList className="w-14 h-14 sm:w-16 sm:h-16" />,
      gradient: 'from-sky-500 to-indigo-600',
      shadow: 'shadow-sky-500/30',
    },
    {
      icon: <Bot className="w-14 h-14 sm:w-16 sm:h-16" />,
      gradient: 'from-amber-500 to-[#FF7A1A]',
      shadow: 'shadow-amber-500/30',
    },
    {
      icon: <BarChart3 className="w-14 h-14 sm:w-16 sm:h-16" />,
      gradient: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/30',
    },
    {
      icon: <MessageSquareText className="w-14 h-14 sm:w-16 sm:h-16" />,
      gradient: 'from-violet-600 to-purple-600',
      shadow: 'shadow-violet-500/30',
    },
  ];

  const goToSlide = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalSlides || nextIdx === currentSlide) return;
    setDirection(nextIdx > currentSlide ? 1 : -1);
    setCurrentSlide(nextIdx);
  };

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 45;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -300) {
      if (currentSlide < totalSlides - 1) {
        handleNext();
      }
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 300) {
      if (currentSlide > 0) {
        handleBack();
      }
    }
  };

  const activeVisual = slideIcons[currentSlide] || slideIcons[0];
  const activeContent = t.slides[currentSlide];

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#FFF9F4] via-[#F8FAFC] to-white flex flex-col justify-between overflow-hidden select-none">
      {/* Top Bar: Language Toggle (left) & Skip (right) */}
      <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 pt-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF7A1A] to-[#FF9E4A] flex items-center justify-center text-white shadow-sm shadow-[#FF7A1A]/20">
              <Store className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base tracking-tight text-[#0F172A] hidden xs:inline">
              Scale<span className="text-[#FF7A1A]">Sathi</span>
            </span>
          </div>

          {/* Language Switcher: EN / हिं / मरा */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/70 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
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
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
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
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'mr'
                  ? 'bg-[#FF7A1A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              मरा
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="text-xs sm:text-sm font-bold text-slate-500 hover:text-[#0F172A] px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          {t.skip}
        </button>
      </div>

      {/* Center Swipeable Card Stage */}
      <div className="flex-1 flex items-center justify-center px-5 sm:px-8 py-4 overflow-hidden">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={handleDragEnd}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50 p-8 sm:p-12 flex flex-col items-center text-center cursor-grab active:cursor-grabbing touch-pan-y"
            >
              {/* Step Indicator Badge */}
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-6">
                {currentSlide + 1} / {totalSlides}
              </span>

              {/* Big Lucide Icon */}
              <div
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr ${activeVisual.gradient} flex items-center justify-center text-white shadow-xl ${activeVisual.shadow} mb-8`}
              >
                {activeVisual.icon}
              </div>

              {/* Bold Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight leading-snug mb-3">
                {activeContent.title}
              </h1>

              {/* Concise 2-Line Description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-sm line-clamp-3">
                {activeContent.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls: Back + Progress Dots + Next / Get Started */}
      <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 pb-8 pt-3 flex flex-col gap-5">
        {/* Progress Dots Centered */}
        <div className="flex items-center justify-center gap-2">
          {t.slides.map((_, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide
                  ? 'w-8 bg-[#FF7A1A]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 max-w-lg w-full mx-auto">
          {currentSlide > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-1.5 px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.back}</span>
            </button>
          ) : (
            <div className="w-24" />
          )}

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF7A1A] to-[#FF8C33] hover:from-[#E66607] hover:to-[#FF7A1A] text-white text-sm sm:text-base font-extrabold shadow-lg shadow-[#FF7A1A]/30 active:scale-95 transition-all cursor-pointer"
          >
            <span>
              {currentSlide === totalSlides - 1 ? t.getStarted : t.next}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
