import { FileText, Home, Mic, Scale } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppView, LanguageCode } from '../types';

interface MobileBottomNavProps {
  language: LanguageCode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export function MobileBottomNav({
  language,
  currentView,
  onNavigate,
}: MobileBottomNavProps) {
  const t = TRANSLATIONS[language];

  const tabs: { view: AppView; label: string; Icon: typeof Home }[] = [
    { view: 'home', label: t.navHome, Icon: Home },
    { view: 'assistant', label: t.navVoiceHelp, Icon: Mic },
    { view: 'lawyer', label: t.navLawyer, Icon: Scale },
    { view: 'legal-aid', label: t.navDraft, Icon: FileText },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4"
    >
      {tabs.map(({ view, label, Icon }) => {
        const active = currentView === view;
        return (
          <button
            key={view}
            type="button"
            onClick={() => onNavigate(view)}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
              active
                ? 'text-[#13294B] font-bold'
                : 'text-slate-600 font-medium hover:text-slate-900'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
            <span className="text-[11px] leading-tight truncate max-w-full">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
