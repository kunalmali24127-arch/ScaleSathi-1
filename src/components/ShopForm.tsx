import React, { useState, useRef, useEffect } from 'react';
import {
  Store,
  MapPin,
  Tag,
  IndianRupee,
  Users,
  Image as ImageIcon,
  FileText,
  Sparkles,
  X,
  Upload,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import type { AppLanguage, ShopProfile } from '../../agents/types.js';
import { SHOP_TYPES, SAMPLE_SHOPS, type SamplePreset } from '../../config/constants.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { resizeImageToMax1024 } from '../../utils/imageResize.js';
import { getFormDraft, saveFormDraft } from '../../utils/cache.js';

interface ShopFormProps {
  language: AppLanguage;
  onSubmit: (profile: ShopProfile) => void;
  isLoading: boolean;
}

export const ShopForm: React.FC<ShopFormProps> = ({ language, onSubmit, isLoading }) => {
  const t = TRANSLATIONS[language].form;
  const savedDraft = getFormDraft();

  const [shopName, setShopName] = useState(() => savedDraft?.shopName ?? '');
  const [cityArea, setCityArea] = useState(() => savedDraft?.cityArea ?? '');
  const [shopType, setShopType] = useState<string>(() => savedDraft?.shopType ?? SHOP_TYPES[0]);
  const [monthlyRent, setMonthlyRent] = useState<string>(() => savedDraft?.monthlyRent ?? '25000');
  const [monthlyStaffCost, setMonthlyStaffCost] = useState<string>(() => savedDraft?.monthlyStaffCost ?? '14000');
  const [purchaseCost, setPurchaseCost] = useState<string>(() => savedDraft?.purchaseCost ?? '85');
  const [sellingPriceNow, setSellingPriceNow] = useState<string>(() => savedDraft?.sellingPriceNow ?? '95');
  const [posterImage, setPosterImage] = useState<string | undefined>(() => savedDraft?.posterImage);
  const [businessDetails, setBusinessDetails] = useState(() => savedDraft?.businessDetails ?? '');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveFormDraft({
      shopName,
      cityArea,
      shopType,
      monthlyRent,
      monthlyStaffCost,
      purchaseCost,
      sellingPriceNow,
      posterImage,
      businessDetails,
    });
  }, [
    shopName,
    cityArea,
    shopType,
    monthlyRent,
    monthlyStaffCost,
    purchaseCost,
    sellingPriceNow,
    posterImage,
    businessDetails,
  ]);

  const applyPreset = (preset: SamplePreset) => {
    setShopName(preset.shopName);
    setCityArea(preset.cityArea);
    setShopType(preset.shopType);
    setMonthlyRent(preset.monthlyRent.toString());
    setMonthlyStaffCost(preset.monthlyStaffCost.toString());
    setPurchaseCost(preset.purchaseCost.toString());
    setSellingPriceNow(preset.sellingPriceNow.toString());
    setBusinessDetails(preset.businessDetails);
    setErrorMessage(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Compresses to max 1024px to save tokens
      const compressedDataUrl = await resizeImageToMax1024(file);
      setPosterImage(compressedDataUrl);
    } catch (err) {
      console.error('Image compression error:', err);
      setErrorMessage('Could not process image. Please try another image.');
    }
  };

  const removePoster = () => {
    setPosterImage(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim() || !cityArea.trim() || !purchaseCost.trim()) {
      setErrorMessage(t.validationError);
      return;
    }

    const rentNum = parseFloat(monthlyRent) || 0;
    const staffNum = parseFloat(monthlyStaffCost) || 0;
    const costNum = parseFloat(purchaseCost) || 0;
    const priceNum = sellingPriceNow ? parseFloat(sellingPriceNow) : undefined;

    if (costNum <= 0) {
      setErrorMessage('Purchase cost must be greater than 0.');
      return;
    }

    setErrorMessage(null);

    const profile: ShopProfile = {
      shopName: shopName.trim(),
      cityArea: cityArea.trim(),
      shopType,
      monthlyRent: rentNum,
      monthlyStaffCost: staffNum,
      purchaseCost: costNum,
      sellingPriceNow: priceNum,
      posterImage,
      businessDetails: businessDetails.trim() || undefined,
      language,
    };

    onSubmit(profile);
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-6 sm:py-8 px-4">
      {/* Header card */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] text-xs font-bold mb-2.5">
          <Sparkles className="w-3.5 h-3.5" /> ScaleSathi Retail Intelligence
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
          {t.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-lg mx-auto">
          {t.subtitle}
        </p>
      </div>

      {/* Quick Sample Shops Selector */}
      <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-orange-50/80 to-amber-50/80 border border-orange-200/60 shadow-xs">
        <div className="text-xs font-bold text-slate-700 mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#0F172A]">
            <Store className="w-3.5 h-3.5 text-[#FF7A1A]" /> {t.quickPresets}
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-semibold">1-Click Fill</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SAMPLE_SHOPS.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => applyPreset(s)}
              className="text-left p-2.5 rounded-xl bg-white/90 hover:bg-white hover:border-[#FF7A1A] border border-orange-100 transition-all shadow-2xs group cursor-pointer active:scale-98"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[#0F172A] group-hover:text-[#FF7A1A] truncate">
                  {s.name}
                </span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-orange-100 text-orange-800">
                  {s.badge}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-2.5 h-2.5 text-slate-400 shrink-0" /> {s.cityArea}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md space-y-5"
      >
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center justify-between">
            <span>{errorMessage}</span>
            <button type="button" onClick={() => setErrorMessage(null)}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Section 1: Identity & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-[#FF7A1A]" />
              {t.shopNameLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder={t.shopNamePlaceholder}
              required
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF7A1A]" />
              {t.cityAreaLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={cityArea}
              onChange={(e) => setCityArea(e.target.value)}
              placeholder={t.cityAreaPlaceholder}
              required
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
            />
          </div>
        </div>

        {/* Business Category Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#FF7A1A]" />
            {t.shopTypeLabel}
          </label>
          <select
            value={shopType}
            onChange={(e) => setShopType(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all font-medium text-[#0F172A]"
          >
            {SHOP_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Section 2: Economics & Cost Breakdown */}
        <div className="pt-2 border-t border-slate-100">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1">
            <IndianRupee className="w-3 h-3 text-[#FF7A1A]" /> Monthly Economics & Unit Cost
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                <span>{t.rentLabel}</span>
                <span className="text-[10px] text-slate-400 font-normal">Fixed monthly</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm font-semibold">₹</span>
                <input
                  type="number"
                  min="0"
                  step="100"
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(e.target.value)}
                  placeholder={t.rentPlaceholder}
                  className="w-full pl-8 pr-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                <span>{t.staffLabel}</span>
                <span className="text-[10px] text-slate-400 font-normal">Salaries/helpers</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm font-semibold">₹</span>
                <input
                  type="number"
                  min="0"
                  step="100"
                  value={monthlyStaffCost}
                  onChange={(e) => setMonthlyStaffCost(e.target.value)}
                  placeholder={t.staffPlaceholder}
                  className="w-full pl-8 pr-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                <span>{t.purchaseCostLabel} <span className="text-red-500">*</span></span>
                <span className="text-[10px] text-slate-400 font-normal">Procurement</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm font-semibold">₹</span>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={purchaseCost}
                  onChange={(e) => setPurchaseCost(e.target.value)}
                  placeholder={t.purchaseCostPlaceholder}
                  required
                  className="w-full pl-8 pr-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                <span>{t.sellingPriceLabel}</span>
                <span className="text-[10px] text-slate-400 font-normal">Optional benchmark</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm font-semibold">₹</span>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={sellingPriceNow}
                  onChange={(e) => setSellingPriceNow(e.target.value)}
                  placeholder={t.sellingPricePlaceholder}
                  className="w-full pl-8 pr-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Optional Poster Upload */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#FF7A1A]" />
            {t.posterLabel}
          </label>
          <p className="text-[11px] text-slate-500 mb-2.5">
            {t.posterHint}
          </p>

          {!posterImage ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-200 hover:border-[#FF7A1A] rounded-2xl p-4 text-center cursor-pointer transition-all bg-slate-50/60 hover:bg-orange-50/30 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-orange-100 group-hover:bg-[#FF7A1A] text-[#FF7A1A] group-hover:text-white flex items-center justify-center transition-all">
                  <Upload className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-700 mt-1">
                  {t.posterUploadBtn}
                </span>
                <span className="text-[10px] text-slate-400">
                  PNG, JPG, WebP (auto-compressed to max 1024px)
                </span>
              </div>
            </div>
          ) : (
            <div className="relative rounded-2xl border border-slate-200 overflow-hidden bg-slate-900 flex items-center justify-center max-h-48">
              <img
                src={posterImage}
                alt="Uploaded poster preview"
                className="object-contain max-h-48 w-full"
              />
              <button
                type="button"
                onClick={removePoster}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 hover:bg-red-600 text-white transition-all shadow-md"
                title={t.posterRemoveBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Section 4: Special Business Details */}
        <div className="pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#FF7A1A]" />
            {t.businessDetailsLabel}
          </label>
          <textarea
            rows={2}
            value={businessDetails}
            onChange={(e) => setBusinessDetails(e.target.value)}
            placeholder={t.businessDetailsPlaceholder}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all resize-none"
          />
        </div>

        {/* Big Action Submit Button */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 sm:py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FF7A1A] via-[#FF8C33] to-[#FF9E4A] hover:from-[#E66607] hover:to-[#FF7A1A] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-[#FF7A1A]/30 active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>{t.generatingBtn}</span>
              </>
            ) : (
              <>
                <span>{t.generateBtn}</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
