import { Globe } from 'lucide-react';
import { getLanguageOption } from '../i18n/translations';
import type { AppView, LanguageCode } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface TopBarProps {
  language: LanguageCode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenLanguageSelector: () => void;
}

export function TopBar({
  language,
  currentView,
  onNavigate,
  onOpenLanguageSelector,
}: TopBarProps) {
  const t = TRANSLATIONS[language];
  const langOption = getLanguageOption(language);

  const navItems: { view: AppView; label: string }[] = [
    { view: 'home', label: t.navHome },
    { view: 'assistant', label: t.navVoiceHelp },
    { view: 'lawyer', label: t.navLawyer },
    { view: 'legal-aid', label: t.navDraft },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#13294B] whitespace-nowrap shrink-0 text-left cursor-pointer hover:opacity-85 transition-opacity"
        >
          {t.brandName}
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
        >
          {navItems.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#13294B] text-[#13294B]'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenLanguageSelector}
            className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#13294B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#1c3b6b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{langOption.nativeName}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
