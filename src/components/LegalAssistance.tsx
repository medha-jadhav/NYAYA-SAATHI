import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  PhoneCall,
  RefreshCw,
  Scale,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { LanguageCode, LegalAssistancePayload } from '../types';

interface LegalAssistanceProps {
  language: LanguageCode;
  hasConversation: boolean;
  draftPayload: LegalAssistancePayload | null;
  isGenerating: boolean;
  errorMessage: string | null;
  demoMode: boolean;
  onGenerateDraft: () => Promise<void>;
  onSpeakText: (text: string) => void;
  onLoadWagesExample: () => Promise<void>;
  onBackHome: () => void;
}

export function LegalAssistance({
  language,
  hasConversation,
  draftPayload,
  isGenerating,
  errorMessage,
  demoMode,
  onGenerateDraft,
  onSpeakText,
  onLoadWagesExample,
  onBackHome,
}: LegalAssistanceProps) {
  const t = TRANSLATIONS[language];
  const [editableDraftBody, setEditableDraftBody] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (draftPayload?.draft) {
      const fullText = `${draftPayload.draft.recipientTitle}\n${draftPayload.draft.subject}\n\n${draftPayload.draft.body}`;
      setEditableDraftBody(fullText);
    }
  }, [draftPayload]);

  const handleCopy = async () => {
    if (!editableDraftBody) return;
    try {
      await navigator.clipboard.writeText(editableDraftBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownload = () => {
    if (!editableDraftBody) return;
    const disclaimerFooter = `\n\n---\n${t.disclaimerTitle}: ${t.disclaimerBody}`;
    const blob = new Blob([editableDraftBody + disclaimerFooter], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nyaya-saathi-complaint-draft-${language}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!hasConversation && !draftPayload && !isGenerating) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-24">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#13294B] text-white flex items-center justify-center mx-auto">
            <Scale className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            {t.noConversationTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mx-auto">
            {t.noConversationBody}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onLoadWagesExample}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[#13294B] text-white hover:bg-[#1c3b6b] font-bold text-base inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" aria-hidden="true" />
              <span>{t.tryExampleButton}</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[48px] px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 font-semibold text-base cursor-pointer"
            >
              {t.backToHomeBtn}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-slate-500 mb-1">
            {demoMode ? t.demoModeLabel : t.liveModeLabel} · {t.brandName}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            {t.legalAidTitle}
          </h1>
          <p className="mt-1 text-base text-slate-700">{t.legalAidSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onGenerateDraft}
          disabled={isGenerating || !hasConversation}
          className="min-h-[44px] px-5 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 disabled:opacity-50 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw
            className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{t.regenerateDraftBtn}</span>
        </button>
      </div>

      {/* Mandatory Disclaimer Banner */}
      <div
        role="note"
        className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 sm:p-6 flex items-start gap-4"
      >
        <AlertTriangle className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <div className="text-base font-bold text-amber-950">{t.disclaimerTitle}</div>
          <p className="text-sm sm:text-base text-amber-950 leading-relaxed">
            {t.disclaimerBody}
          </p>
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 font-medium"
        >
          {errorMessage}
        </div>
      )}

      {isGenerating && !draftPayload ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-[#13294B] animate-spin mx-auto" aria-hidden="true" />
          <p className="text-lg font-semibold text-slate-900">{t.generatingDraft}</p>
        </div>
      ) : (
        draftPayload && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Problem Summary */}
              <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                    {t.summarySectionTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakText(
                        `${draftPayload.summary.issueTitle}. ${draftPayload.summary.simpleExplanation}`
                      )
                    }
                    className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#13294B]" aria-hidden="true" />
                    <span>{t.replayVoice}</span>
                  </button>
                </div>

                <dl className="divide-y divide-slate-200 mt-2">
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldIssue}</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900">
                      {draftPayload.summary.issueTitle}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldWho}</dt>
                    <dd className="mt-1 text-sm sm:text-base text-slate-800">
                      {draftPayload.summary.whoIsInvolved}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldWhat}</dt>
                    <dd className="mt-1 text-sm sm:text-base text-slate-800 leading-relaxed">
                      {draftPayload.summary.whatHappened}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldTimeline}</dt>
                    <dd className="mt-1 text-sm sm:text-base text-slate-800">
                      {draftPayload.summary.timelineAndAmount}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldEvidence}</dt>
                    <dd className="mt-1 text-sm sm:text-base text-slate-800">
                      {draftPayload.summary.evidenceMentioned}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-slate-500">{t.fieldGuidance}</dt>
                    <dd className="mt-1 text-sm sm:text-base font-semibold text-[#13294B]">
                      {draftPayload.summary.guidanceCategory}
                    </dd>
                    <dd className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                      {draftPayload.summary.simpleExplanation}
                    </dd>
                  </div>
                  <div className="pt-3.5">
                    <dt className="text-xs font-bold text-slate-500 mb-2">
                      {t.fieldNextSteps}
                    </dt>
                    <dd>
                      <ol className="space-y-2 list-decimal list-inside text-sm sm:text-base text-slate-800 leading-relaxed">
                        {draftPayload.summary.nextSteps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Complaint Draft */}
              <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 mb-4">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                    {t.draftSectionTitle}
                  </h2>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span>{t.copiedDraftBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{t.copyDraftBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownload}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#13294B] hover:bg-[#1c3b6b] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{t.downloadDraftBtn}</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-3">
                  {draftPayload.draft.placeholdersNote}
                </p>

                <textarea
                  aria-label={t.draftSectionTitle}
                  rows={18}
                  value={editableDraftBody}
                  onChange={(e) => setEditableDraftBody(e.target.value)}
                  className="w-full flex-1 rounded-2xl border border-slate-300 bg-[#fbfbfc] focus:bg-white p-5 font-serif text-base text-slate-900 leading-relaxed resize-y"
                />
              </section>
            </div>

            {/* Free Legal Aid & Human Lawyer Support */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
              <div className="max-w-3xl mb-6">
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {t.helplinesTitle}
                </h2>
                <p className="mt-1.5 text-base text-slate-700 leading-relaxed">
                  {t.helplinesSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {draftPayload.recommendedHelplines.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200 mt-2 flex items-center gap-2 font-mono tabular-nums text-sm font-bold text-[#14532D]">
                      <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.contact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )
      )}
    </main>
  );
}
