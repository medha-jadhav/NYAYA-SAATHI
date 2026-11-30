import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  FileText,
  Mic,
  Scale,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppView, LanguageCode } from '../types';

interface HomeScreenProps {
  language: LanguageCode;
  isSpeaking: boolean;
  geminiConfigured: boolean;
  demoMode: boolean;
  hasConversation: boolean;
  onToggleDemoMode: () => void;
  onSpeakInstructions: () => void;
  onStopSpeaking: () => void;
  onNavigate: (view: AppView) => void;
  onStartWagesExample: () => void;
}

export function HomeScreen({
  language,
  isSpeaking,
  geminiConfigured,
  demoMode,
  hasConversation,
  onToggleDemoMode,
  onSpeakInstructions,
  onStopSpeaking,
  onNavigate,
  onStartWagesExample,
}: HomeScreenProps) {
  const t = TRANSLATIONS[language];
  const [imgError, setImgError] = useState(false);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-14">
      {(demoMode || !geminiConfigured) && (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start sm:items-center gap-3 text-amber-950">
            <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p className="text-sm font-medium leading-snug">
              <strong className="font-bold">{t.demoModeLabel}: </strong>
              {t.demoModeNotice}
            </p>
          </div>
          {geminiConfigured && (
            <button
              type="button"
              onClick={onToggleDemoMode}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-white border border-amber-300 text-amber-950 text-xs font-bold hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.liveModeLabel}
            </button>
          )}
        </div>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#13294B] text-white flex items-center justify-center shrink-0">
                <Scale className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#13294B]">
                  {t.brandName}
                </div>
                <div className="text-sm font-semibold text-[#B45309]">
                  {t.tagline}
                </div>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight text-balance">
              {t.homeWelcomeTitle}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {t.homeWelcomeBody}
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={isSpeaking ? onStopSpeaking : onSpeakInstructions}
              className="min-h-[52px] px-6 py-3 rounded-xl bg-[#B45309] text-white hover:bg-[#92400e] font-bold text-base inline-flex items-center gap-3 transition-colors cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                  <span>{t.stopListeningAudio}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{t.listenInstructions}</span>
                </>
              )}
            </button>

            {geminiConfigured && !demoMode && (
              <button
                type="button"
                onClick={onToggleDemoMode}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.demoModeLabel}
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px] flex flex-col">
          {!imgError ? (
            <img
              src="/src/assets/images/nyaya_civic_hero_1796058746203.jpg"
              alt="Community legal aid desk helping citizens understand their rights"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full lg:h-full object-cover flex-1"
            />
          ) : (
            <div className="w-full h-full flex-1 bg-gradient-to-br from-[#13294B] to-[#1f3d6e] text-white p-8 flex flex-col items-center justify-center text-center">
              <Scale className="w-16 h-16 mb-4 opacity-90" aria-hidden="true" />
              <div className="font-serif text-2xl font-bold">{t.brandName}</div>
              <div className="text-sm text-slate-200 mt-1">{t.tagline}</div>
            </div>
          )}
        </div>
      </section>

      <section aria-label="Primary actions" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <button
          type="button"
          onClick={() => onNavigate('assistant')}
          className="group text-left bg-white hover:bg-slate-50 rounded-3xl border-2 border-[#13294B] p-7 sm:p-9 transition-all flex flex-col justify-between gap-6 min-h-[210px] cursor-pointer shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#13294B] text-white flex items-center justify-center shrink-0">
              <Mic className="w-9 h-9 sm:w-10 sm:h-10" aria-hidden="true" />
            </div>
            <ArrowRight
              className="w-7 h-7 text-[#13294B] transition-transform group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {t.speakProblemTitle}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-700 leading-relaxed">
              {t.speakProblemDesc}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('lawyer')}
          className="group text-left bg-white hover:bg-slate-50 rounded-3xl border-2 border-[#14532D] p-7 sm:p-9 transition-all flex flex-col justify-between gap-6 min-h-[210px] cursor-pointer shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
              <Scale className="w-9 h-9 sm:w-10 sm:h-10" aria-hidden="true" />
            </div>
            <ArrowRight
              className="w-7 h-7 text-[#14532D] transition-transform group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {t.talkLawyerTitle}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-700 leading-relaxed">
              {t.talkLawyerDesc}
            </p>
          </div>
        </button>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="text-lg font-bold text-slate-900 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#B45309] shrink-0" aria-hidden="true" />
            <span>{t.tryExampleTitle}</span>
          </div>
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
            <span>{t.temporaryNotice}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartWagesExample}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.tryExampleButton}
          </button>

          {hasConversation && (
            <button
              type="button"
              onClick={() => onNavigate('legal-aid')}
              className="min-h-[48px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 text-sm sm:text-base font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>{t.openDraftButton}</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
