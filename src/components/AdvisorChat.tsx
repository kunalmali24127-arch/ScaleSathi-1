import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Send,
  X,
  Minimize2,
  Maximize2,
  Sparkles,
  AlertOctagon,
  CornerDownLeft,
} from 'lucide-react';
import type { AppLanguage, ChatMessage, FullScaleSathiReport } from '../../agents/types.js';
import { ADVISOR_QUICK_CHIPS } from '../../config/constants.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { getChatHistory, saveChatHistory } from '../../utils/cache.js';

interface AdvisorChatProps {
  language: AppLanguage;
  report: FullScaleSathiReport;
}

export const AdvisorChat: React.FC<AdvisorChatProps> = ({ language, report }) => {
  const t = TRANSLATIONS[language].dashboard;
  const chips = ADVISOR_QUICK_CHIPS[language] || ADVISOR_QUICK_CHIPS.en;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = getChatHistory(report.id);
    if (saved && saved.length > 0) return saved;
    return [
      {
        id: 'init-1',
        sender: 'advisor',
        text:
          language === 'hi'
            ? `नमस्ते! मैं आपका ScaleSathi सलाहकार हूँ। मैंने "${report.shopProfile.shopName}" के ₹${report.shopProfile.monthlyRent} किराए और ₹${report.pricing.recommendedPrice} भाव का पूरा हिसाब देख लिया है। उधारी, डिस्काउंट या खर्च पर जो पूछना है, सीधे पूछिए। नुकसान का सौदा होगा तो मुंह पर "ना" बोलूंगा।`
            : language === 'mr'
            ? `नमस्कार! मी तुमचा ScaleSathi व्यवसाय सल्लागार आहे. मी "${report.shopProfile.shopName}" चे ₹${report.shopProfile.monthlyRent} भाडे आणि ₹${report.pricing.recommendedPrice} विक्री किंमत तपासली आहे. उधारी, डिस्काउंट किंवा कामगारांबद्दल रोखठोक विचारा. तोट्याचा निर्णय असेल तर स्पष्ट "नाही" सांगेन.`
            : `Hello! I'm your ScaleSathi retail mentor. I've audited your ₹${report.shopProfile.monthlyRent}/mo rent and ₹${report.pricing.recommendedPrice} pricing. Ask me about discounts, Udhaar, or competitors. If an idea is unprofitable, I will tell you NO without sugarcoating.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    saveChatHistory(report.id, messages);
  }, [report.id, messages]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: 'usr_' + Date.now().toString(36),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput('');
    setIsTyping(true);

    try {
      // Enforce strict last 6 messages token saving window
      const historyToSend = newHistory.slice(-6);

      const res = await fetch('/api/advisor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyToSend,
          report,
          language,
        }),
      });

      if (!res.ok) {
        throw new Error('Advisor request failed');
      }

      const data = await res.json();
      const replyMsg: ChatMessage = {
        id: 'adv_' + Date.now().toString(36),
        sender: 'advisor',
        text: data.reply || 'Check your unit economics first before making this commitment.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      console.error('Advisor chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: 'adv_err_' + Date.now().toString(36),
        sender: 'advisor',
        text:
          language === 'hi'
            ? 'सीधी बात: नुकसान का सौदा मत करो। अपने ₹' + report.pricing.recommendedPrice + ' के भाव पर टिके रहो।'
            : language === 'mr'
            ? 'सरळ सल्ला: तोट्याचा धंदा करू नका. आपल्या ₹' + report.pricing.recommendedPrice + ' दरावर ठाम राहा.'
            : `Straight talk: Do not slash prices. Stick to your ₹${report.pricing.recommendedPrice} pricing to absorb your overhead.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button (visible always, mobile bottom right) */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-40">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#FF7A1A] to-[#FF8C33] text-white font-extrabold text-sm shadow-xl shadow-[#FF7A1A]/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-white" />
            </div>
            <span className="pr-1">{t.openChatBtn}</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </button>
        </div>
      )}

      {/* Floating Chat Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-3 sm:inset-auto sm:right-6 sm:bottom-6 z-50 w-auto sm:w-[420px] max-h-[85vh] h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF7A1A] flex items-center justify-center text-white font-bold text-xs shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xs sm:text-sm tracking-tight flex items-center gap-1.5">
                    {t.advisorTitle}
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded-full bg-[#FF7A1A]/20 text-[#FF7A1A] border border-[#FF7A1A]/30">
                      Blunt
                    </span>
                  </h3>
                  <p className="text-[10px] text-slate-300">
                    {t.advisorSubtitle}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                title={t.closeChatBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Blunt Persona Reminder Banner */}
            <div className="px-3.5 py-1.5 bg-amber-50 border-b border-amber-200/60 flex items-center gap-2 text-[11px] text-amber-900 font-medium">
              <AlertOctagon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="truncate">{t.chatDisclaimer}</span>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#FF7A1A] text-white rounded-br-xs shadow-sm font-medium'
                          : 'bg-white text-[#0F172A] border border-slate-200/80 rounded-bl-xs shadow-xs'
                      }`}
                    >
                      {!isUser && (
                        <span className="text-[10px] uppercase font-bold text-[#FF7A1A] block mb-1">
                          ScaleSathi Mentor
                        </span>
                      )}
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-400 px-1 mt-0.5 font-medium">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-slate-400 p-2 bg-white rounded-2xl border border-slate-100 w-fit">
                  <div className="w-2 h-2 rounded-full bg-[#FF7A1A] animate-bounce"></div>
                  <div
                    className="w-2 h-2 rounded-full bg-[#FF7A1A] animate-bounce"
                    style={{ animationDelay: '0.15s' }}
                  ></div>
                  <div
                    className="w-2 h-2 rounded-full bg-[#FF7A1A] animate-bounce"
                    style={{ animationDelay: '0.3s' }}
                  ></div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Advisor calculating math...
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick-Reply Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
              {chips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(chip)}
                  disabled={isTyping}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-[#FF7A1A] hover:border-orange-200 border border-slate-200/60 text-[11px] font-semibold text-slate-700 transition-all shrink-0 active:scale-95 disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.chatPlaceholder}
                  disabled={isTyping}
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A1A]/30 focus:border-[#FF7A1A] transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-2.5 bg-[#FF7A1A] hover:bg-[#E66607] text-white rounded-xl shadow-xs transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  title={t.chatSendBtn}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
