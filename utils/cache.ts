import type { AppLanguage, ChatMessage, FullScaleSathiReport, ShopProfile, TrendData } from '../agents/types.js';

const WALKTHROUGH_KEY = 'walkthrough_done';
const LEGACY_WALKTHROUGH_KEY = 'scalesathi_walkthrough_seen';
const LANG_KEY = 'scalesathi_language';
const LATEST_REPORT_KEY = 'scalesathi_latest_report';
const FORM_DRAFT_KEY = 'scalesathi_form_draft';
const CHAT_PREFIX = 'scalesathi_chat_';

export function hasSeenWalkthrough(): boolean {
  try {
    return localStorage.getItem(WALKTHROUGH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSeenWalkthrough(seen: boolean = true): void {
  try {
    if (seen) {
      localStorage.setItem(WALKTHROUGH_KEY, 'true');
    } else {
      localStorage.removeItem(WALKTHROUGH_KEY);
      localStorage.removeItem(LEGACY_WALKTHROUGH_KEY);
    }
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }
}

export function getSavedLanguage(): AppLanguage {
  try {
    const val = localStorage.getItem(LANG_KEY);
    if (val === 'hi' || val === 'mr' || val === 'en') {
      return val;
    }
  } catch {
    // Default fallback
  }
  return 'en';
}

export function setSavedLanguage(lang: AppLanguage): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }
}

/**
 * Creates a deterministic profile hash so reports are cached per shop configuration
 */
export function createProfileHash(p: ShopProfile): string {
  const norm = `${p.shopName.trim().toLowerCase()}_${p.cityArea.trim().toLowerCase()}_${p.shopType}_${p.purchaseCost}_${p.monthlyRent}_${p.monthlyStaffCost}_${p.language}`;
  let hash = 0;
  for (let i = 0; i < norm.length; i++) {
    hash = (hash << 5) - hash + norm.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export function getCachedReport(p: ShopProfile): FullScaleSathiReport | null {
  try {
    const hash = createProfileHash(p);
    const raw = localStorage.getItem(`scalesathi_rep_${hash}`);
    if (raw) {
      return JSON.parse(raw) as FullScaleSathiReport;
    }
  } catch (err) {
    console.warn('Failed to retrieve cached report:', err);
  }
  return null;
}

export function saveCachedReport(report: FullScaleSathiReport): void {
  try {
    const hash = createProfileHash(report.shopProfile);
    localStorage.setItem(`scalesathi_rep_${hash}`, JSON.stringify(report));
    localStorage.setItem(LATEST_REPORT_KEY, JSON.stringify(report));
  } catch (err) {
    console.warn('Failed to save cached report:', err);
  }
}

export function getLatestCachedReport(): FullScaleSathiReport | null {
  try {
    const raw = localStorage.getItem(LATEST_REPORT_KEY);
    if (raw) {
      return JSON.parse(raw) as FullScaleSathiReport;
    }
  } catch (err) {
    console.warn('Failed to get latest report:', err);
  }
  return null;
}

/**
 * Daily local trends cache key
 */
export function getDailyCachedTrends(cityArea: string): TrendData | null {
  try {
    const today = new Date().toISOString().split('T')[0];
    const key = `scalesathi_trends_${cityArea.trim().toLowerCase()}_${today}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as TrendData;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function saveDailyCachedTrends(cityArea: string, data: TrendData): void {
  try {
    const today = new Date().toISOString().split('T')[0];
    const key = `scalesathi_trends_${cityArea.trim().toLowerCase()}_${today}`;
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn('Failed to save daily trends:', err);
  }
}

/**
 * Form draft persistence
 */
export interface ShopFormDraft {
  shopName: string;
  cityArea: string;
  shopType: string;
  monthlyRent: string;
  monthlyStaffCost: string;
  purchaseCost: string;
  sellingPriceNow: string;
  posterImage?: string;
  businessDetails: string;
}

export function getFormDraft(): ShopFormDraft | null {
  try {
    const raw = localStorage.getItem(FORM_DRAFT_KEY);
    if (raw) {
      return JSON.parse(raw) as ShopFormDraft;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function saveFormDraft(draft: ShopFormDraft): void {
  try {
    localStorage.setItem(FORM_DRAFT_KEY, JSON.stringify(draft));
  } catch (err) {
    console.warn('Failed to save form draft:', err);
  }
}

/**
 * Chat history persistence per report
 */
export function getChatHistory(reportId: string): ChatMessage[] | null {
  try {
    const raw = localStorage.getItem(`${CHAT_PREFIX}${reportId}`);
    if (raw) {
      return JSON.parse(raw) as ChatMessage[];
    }
  } catch {
    // Ignore
  }
  return null;
}

export function saveChatHistory(reportId: string, messages: ChatMessage[]): void {
  try {
    localStorage.setItem(`${CHAT_PREFIX}${reportId}`, JSON.stringify(messages));
  } catch (err) {
    console.warn('Failed to save chat history:', err);
  }
}

/**
 * Clears cached reports, form drafts, trends, and chat history while preserving walkthrough & language.
 */
export function clearAppDataOnly(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (
        k &&
        (k.startsWith('scalesathi_rep_') ||
          k.startsWith('scalesathi_trends_') ||
          k.startsWith(CHAT_PREFIX) ||
          k === LATEST_REPORT_KEY ||
          k === FORM_DRAFT_KEY)
      ) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
    sessionStorage.clear();
  } catch (err) {
    console.warn('Failed to clear app data:', err);
  }
}

/**
 * Full factory reset: clears ALL ScaleSathi localStorage and sessionStorage keys
 * (walkthrough flag, language, form data, cached agent results, trends cache, chat history).
 */
export function resetAllAppStorage(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (
        k &&
        (k === WALKTHROUGH_KEY ||
          k === LEGACY_WALKTHROUGH_KEY ||
          k.startsWith('scalesathi_'))
      ) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));

    // Also clear sessionStorage keys related to ScaleSathi (or all sessionStorage)
    const sessionKeysToRemove: string[] = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k && (k === WALKTHROUGH_KEY || k.startsWith('scalesathi_'))) {
        sessionKeysToRemove.push(k);
      }
    }
    sessionKeysToRemove.forEach((k) => sessionStorage.removeItem(k));
    sessionStorage.clear();
  } catch (err) {
    console.warn('Failed to reset all app storage:', err);
  }
}
