import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Edit3,
  FileText,
  Mic,
  MicOff,
  RotateCcw,
  Scale,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { ChatMessage, LanguageCode } from '../types';

interface VoiceAssistantProps {
  language: LanguageCode;
  messages: ChatMessage[];
  isLoading: boolean;
  errorMessage: string | null;
  demoMode: boolean;
  micSupported: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  isMuted: boolean;
  transcript: string;
  interimTranscript: string;
  unclearSpeech: boolean;
  micError: string | null;
  onChangeTranscript: (text: string) => void;
  onClearTranscript: () => void;
  onStartMic: () => void;
  onStopMic: () => void;
  onToggleMute: () => void;
  onSpeakText: (text: string) => void;
  onSendMessage: (text: string) => Promise<void>;
  onEditPastMessage: (messageId: string, updatedText: string) => Promise<void>;
  onConnectToLawyer: () => void;
  onGoToDraft: () => void;
}

export function VoiceAssistant({
  language,
  messages,
  isLoading,
  errorMessage,
  demoMode,
  micSupported,
  isListening,
  isSpeaking,
  isMuted,
  transcript,
  interimTranscript,
  unclearSpeech,
  micError,
  onChangeTranscript,
  onClearTranscript,
  onStartMic,
  onStopMic,
  onToggleMute,
  onSpeakText,
  onSendMessage,
  onEditPastMessage,
  onConnectToLawyer,
  onGoToDraft,
}: VoiceAssistantProps) {
  const t = TRANSLATIONS[language];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const latestAssistantMsg = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant');

  const hasUserMessages = messages.some((m) => m.role === 'user');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = transcript.trim();
    if (!cleaned || isLoading) return;
    onClearTranscript();
    await onSendMessage(cleaned);
  };

  const handleStartEdit = (msg: ChatMessage) => {
    setEditingId(msg.id);
    setEditingText(msg.text);
  };

  const handleSaveEdit = async (msgId: string) => {
    const cleaned = editingText.trim();
    if (!cleaned || isLoading) return;
    setEditingId(null);
    await onEditPastMessage(msgId, cleaned);
  };

  const classificationLabel =
    latestAssistantMsg?.needsType === 'general_info'
      ? t.needsGeneralInfo
      : latestAssistantMsg?.needsType === 'legal_assistance'
        ? t.needsLegalAssistance
        : latestAssistantMsg?.needsType === 'clarification'
          ? t.needsClarification
          : null;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold tracking-wide text-slate-500 mb-1">
            {demoMode ? t.demoModeLabel : t.liveModeLabel}
            {latestAssistantMsg?.topicLabel ? ` · ${latestAssistantMsg.topicLabel}` : ''}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            {t.assistantTitle}
          </h1>
          <p className="mt-1 text-base text-slate-700">{t.assistantSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-700" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#13294B]" aria-hidden="true" />
            )}
            <span>{isMuted ? t.speakerMute : t.speakerUnmute}</span>
          </button>

          <button
            type="button"
            onClick={onConnectToLawyer}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#14532D] text-white hover:bg-[#166534] text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.connectToLawyerBtn}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Voice Control Stage */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 flex flex-col gap-5">
          <div className="text-center">
            <button
              type="button"
              onClick={isListening ? onStopMic : onStartMic}
              disabled={!micSupported && !isListening}
              aria-label={isListening ? t.micStop : t.micSpeak}
              className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full mx-auto flex flex-col items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                isListening
                  ? 'bg-rose-700 text-white ring-8 ring-rose-100'
                  : micSupported
                    ? 'bg-[#13294B] text-white hover:bg-[#1c3b6b]'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isListening ? (
                <MicOff className="w-10 h-10" aria-hidden="true" />
              ) : (
                <Mic className="w-10 h-10" aria-hidden="true" />
              )}
              <span className="text-xs font-bold px-2 leading-tight">
                {isListening ? t.micStop : t.micSpeak}
              </span>
            </button>

            <p className="mt-4 text-base font-semibold text-slate-900">
              {isListening ? t.micListening : micSupported ? t.micSpeak : t.micUnsupported}
            </p>

            {isListening && (
              <div className="mt-3 flex items-center justify-center gap-1.5 h-6" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    style={{ animationDelay: `${bar * 120}ms` }}
                    className="w-1.5 h-5 rounded-full bg-rose-700 animate-voice-bar"
                  />
                ))}
              </div>
            )}
          </div>

          {(unclearSpeech || micError) && (
            <div
              role="alert"
              className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 text-sm space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium leading-relaxed">
                  {micError === 'unsupported' || micError === 'permission_denied'
                    ? t.micUnsupported
                    : t.micUnclearPrompt}
                </p>
              </div>
              {micSupported && micError !== 'permission_denied' && (
                <button
                  type="button"
                  onClick={onStartMic}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-950 font-semibold text-xs inline-flex items-center gap-1.5 hover:bg-amber-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.repeatPromptButton}</span>
                </button>
              )}
            </div>
          )}

          {/* Editable speech transcript / text fallback composer */}
          <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-slate-200">
            <label
              htmlFor="assistant-transcript-input"
              className="block text-sm font-semibold text-slate-800"
            >
              {t.editRecognizedLabel}
            </label>
            <textarea
              id="assistant-transcript-input"
              rows={4}
              value={
                interimTranscript
                  ? `${transcript ? transcript + ' ' : ''}${interimTranscript}`
                  : transcript
              }
              onChange={(e) => onChangeTranscript(e.target.value)}
              placeholder={t.textFallbackPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white p-3.5 text-base text-slate-900 leading-relaxed resize-y"
            />
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClearTranscript}
                disabled={!transcript && !interimTranscript}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 text-sm font-semibold cursor-pointer"
              >
                {t.clearTranscriptButton}
              </button>
              <button
                type="submit"
                disabled={!transcript.trim() || isLoading}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#13294B] text-white hover:bg-[#1c3b6b] disabled:opacity-40 font-bold text-base inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.sendRecognizedButton}</span>
              </button>
            </div>
          </form>

          {classificationLabel && (
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="text-sm font-bold text-[#13294B]">
                {classificationLabel}
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onConnectToLawyer}
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#14532D] text-white hover:bg-[#166534] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.connectToLawyerBtn}</span>
                </button>
                {hasUserMessages && (
                  <button
                    type="button"
                    onClick={onGoToDraft}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.generateDraftBtn}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Right column: Conversation Transcript */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 flex flex-col min-h-[460px] max-h-[680px]">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              {t.brandName} · {t.navVoiceHelp}
            </h2>
            {isSpeaking && (
              <span className="text-xs font-bold text-[#B45309]">
                {t.lawyerSpeaking}
              </span>
            )}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900 font-medium"
            >
              {errorMessage}
            </div>
          )}

          <div className="flex-1 overflow-y-auto space-y-5 pr-1">
            {messages.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <p className="text-base sm:text-lg text-slate-900 leading-relaxed">
                  {t.assistantInitialGreeting}
                </p>
                <button
                  type="button"
                  onClick={() => onSpeakText(t.assistantInitialGreeting)}
                  className="mt-3 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#13294B]" aria-hidden="true" />
                  <span>{t.replayVoice}</span>
                </button>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isEditing = editingId === msg.id;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div className="text-xs text-slate-500 mb-1 px-1">
                      {isUser
                        ? language === 'en'
                          ? 'You'
                          : language === 'hi'
                            ? 'आप'
                            : language === 'te'
                              ? 'మీరు'
                              : 'तुम्ही'
                        : t.brandName}
                      {msg.topicLabel ? ` · ${msg.topicLabel}` : ''}
                    </div>

                    <div
                      className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-4 sm:p-5 ${
                        isUser
                          ? 'bg-[#13294B] text-white'
                          : 'bg-slate-50 border border-slate-200 text-slate-900'
                      }`}
                    >
                      {isEditing ? (
                        <div className="space-y-3 min-w-[240px]">
                          <textarea
                            rows={3}
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full rounded-lg p-2.5 text-sm sm:text-base text-slate-900 bg-white border border-slate-300"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.cancelEditBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(msg.id)}
                              className="min-h-[36px] px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.saveEditBtn}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-base sm:text-lg leading-relaxed whitespace-pre-wrap">
                          {msg.text}
                        </p>
                      )}

                      <div className="mt-3 flex items-center gap-2">
                        {isUser && !isEditing && (
                          <button
                            type="button"
                            onClick={() => handleStartEdit(msg)}
                            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.editMessageBtn}</span>
                          </button>
                        )}
                        {!isUser && (
                          <button
                            type="button"
                            onClick={() => onSpeakText(msg.text)}
                            className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-[#13294B]" aria-hidden="true" />
                            <span>{t.replayVoice}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {isLoading && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm font-medium text-slate-600">
                ...
              </div>
            )}
            <div ref={endRef} />
          </div>
        </section>
      </div>
    </main>
  );
}
