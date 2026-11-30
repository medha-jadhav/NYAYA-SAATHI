import { ArrowRight, Scale, Volume2 } from 'lucide-react';
import { LANGUAGES, TRANSLATIONS } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface LanguageSelectorProps {
  selectedLanguage: LanguageCode;
  onSelectLanguage: (code: LanguageCode) => void;
  onSpeakSample: (text: string, lang: LanguageCode) => void;
}

export function LanguageSelector({
  selectedLanguage,
  onSelectLanguage,
  onSpeakSample,
}: LanguageSelectorProps) {
  const t = TRANSLATIONS[selectedLanguage];

  return (
    <main className="min-h-screen bg-[#f6f7f9] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-4xl w-full mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#13294B] text-white mb-5 shadow-sm">
            <Scale className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#13294B] tracking-tight text-balance">
            NYAYA SAATHI
          </h1>
          <p className="mt-2 text-lg sm:text-xl font-semibold text-[#B45309]">
            Your Voice, Your Rights
          </p>
          <div className="w-16 h-px bg-slate-300 mx-auto my-6" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            {t.languageTitle}
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-700 max-w-2xl mx-auto">
            {t.languageSubtitle}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            తెలుగు · हिन्दी · मराठी · English
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {LANGUAGES.map((lang) => {
            const isCurrent = lang.code === selectedLanguage;
            return (
              <div
                key={lang.code}
                className={`bg-white rounded-2xl border transition-all p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                  isCurrent
                    ? 'border-[#13294B] ring-2 ring-[#13294B]/15 shadow-sm'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                      {lang.nativeName}
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-slate-600">
                      {lang.englishName}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSpeakSample(lang.welcomeSpoken, lang.code)}
                    aria-label={`${t.hearLanguage} ${lang.englishName}`}
                    className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 text-sm font-semibold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5 text-[#13294B]" aria-hidden="true" />
                    <span>{t.hearLanguage}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectLanguage(lang.code)}
                  className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#13294B] text-white hover:bg-[#1c3b6b] font-semibold text-base flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <span>{lang.tapHint}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
