import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header.js';
import { Walkthrough } from './components/Walkthrough.js';
import { ShopForm } from './components/ShopForm.js';
import { LoadingProgress } from './components/LoadingProgress.js';
import { Dashboard } from './components/Dashboard.js';
import { Footer } from './components/Footer.js';
import { ResetConfirmModal } from './components/ResetConfirmModal.js';
import type { AppLanguage, FullScaleSathiReport, ShopProfile } from '../agents/types.js';
import {
  hasSeenWalkthrough,
  setSeenWalkthrough,
  getSavedLanguage,
  setSavedLanguage,
  getLatestCachedReport,
  clearAppDataOnly,
  resetAllAppStorage,
} from '../utils/cache.js';
import { TRANSLATIONS } from '../config/translations.js';
import { runScaleSathiPipeline } from './services/agentRunner.js';
import { AlertTriangle, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<AppLanguage>(getSavedLanguage);
  const [showWalkthrough, setShowWalkthrough] = useState<boolean>(() => !hasSeenWalkthrough());
  const [walkthroughKey, setWalkthroughKey] = useState<number>(0);
  const [resetCounter, setResetCounter] = useState<number>(0);
  const [report, setReport] = useState<FullScaleSathiReport | null>(getLatestCachedReport);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(1);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingProfile, setPendingProfile] = useState<ShopProfile | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleLanguageChange = (lang: AppLanguage) => {
    setLanguage(lang);
    setSavedLanguage(lang);
  };

  const handleCompleteWalkthrough = () => {
    setSeenWalkthrough(true);
    setShowWalkthrough(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayTour = () => {
    setWalkthroughKey((prev) => prev + 1);
    setShowWalkthrough(true);
  };

  const handleClearData = () => {
    clearAppDataOnly();
    setReport(null);
    setPendingProfile(null);
    setErrorMessage(null);
    setResetCounter((prev) => prev + 1);
    setToastMessage(TRANSLATIONS[language].resetModal.clearDataToast);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    // Capture toast text in English default (fresh app state)
    const freshToast = TRANSLATIONS.en.resetModal.toast;

    // 1. Clear ALL ScaleSathi localStorage & sessionStorage
    resetAllAppStorage();

    // 2. Clear all React state back to first-time user defaults
    setLanguage('en');
    setReport(null);
    setPendingProfile(null);
    setErrorMessage(null);
    setIsLoading(false);
    setLoadingStep(1);
    setLoadingMessage('');
    setIsResetModalOpen(false);
    setResetCounter((prev) => prev + 1);

    // 3. Show walkthrough from card 1 as a brand-new user
    setWalkthroughKey((prev) => prev + 1);
    setShowWalkthrough(true);

    // 4. Show toast confirmation
    setToastMessage(freshToast);
  };

  const handleStartReport = async (profile: ShopProfile, forceRefresh: boolean = false) => {
    setIsLoading(true);
    setErrorMessage(null);
    setPendingProfile(profile);
    setLoadingStep(1);
    setLoadingMessage('Finding competitors...');

    try {
      const fullReport = await runScaleSathiPipeline(
        profile,
        (step, _total, msg) => {
          setLoadingStep(step);
          setLoadingMessage(msg);
        },
        forceRefresh
      );
      setReport(fullReport);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Error generating report:', err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to generate report. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewReport = () => {
    setReport(null);
    setErrorMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRefresh = () => {
    if (report) {
      handleStartReport(report.shopProfile, true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-[#FF7A1A]/20 selection:text-[#FF7A1A]">
      {/* Opening Full-Screen Walkthrough BEFORE input screen on first visit or replay */}
      {showWalkthrough ? (
        <Walkthrough
          key={walkthroughKey}
          language={language}
          onLanguageChange={handleLanguageChange}
          onComplete={handleCompleteWalkthrough}
        />
      ) : (
        <>
          {/* Persistent Navigation Header */}
          <Header
            language={language}
            onLanguageChange={handleLanguageChange}
            onNewReport={handleNewReport}
            onRequestReset={() => setIsResetModalOpen(true)}
            hasExistingReport={Boolean(report)}
          />

          {/* Main View Area */}
          <main className="flex-1 flex flex-col justify-start">
            {/* Error Notification Bar with Retry Button */}
            {errorMessage && (
              <div className="max-w-3xl mx-auto mt-4 px-4 w-full">
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 shadow-xs">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  {pendingProfile && (
                    <button
                      onClick={() => handleStartReport(pendingProfile, true)}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* 1. Loading Screen */}
            {isLoading ? (
              <LoadingProgress
                language={language}
                currentStep={loadingStep}
                statusMessage={loadingMessage}
              />
            ) : report ? (
              /* 2. Dashboard Screen */
              <Dashboard
                key={`dash_${report.id}_${resetCounter}`}
                language={language}
                report={report}
                onNewReport={handleNewReport}
                onRefreshData={handleRefresh}
                isRefreshing={isLoading}
              />
            ) : (
              /* 3. Input Screen */
              <ShopForm
                key={`form_${resetCounter}`}
                language={language}
                onSubmit={(p) => handleStartReport(p, false)}
                isLoading={isLoading}
              />
            )}
          </main>

          {/* Footer with Clear my data, Reset app, and Replay tour */}
          <Footer
            language={language}
            onClearData={handleClearData}
            onRequestReset={() => setIsResetModalOpen(true)}
            onReplayTour={handleReplayTour}
          />
        </>
      )}

      {/* In-app Confirmation Dialog for Reset */}
      <ResetConfirmModal
        isOpen={isResetModalOpen}
        language={language}
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-2xl bg-[#0F172A] text-white text-xs sm:text-sm font-bold shadow-xl flex items-center gap-2 border border-slate-700/80 whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
