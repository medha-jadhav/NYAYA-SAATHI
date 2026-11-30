import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Edit3,
  FileText,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Scale,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { ChatMessage, LanguageCode } from '../types';

interface AiLawyerCallProps {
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
  onLoadWagesExample: () => Promise<void>;
  onEndCallAndDraft: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AiLawyerCall({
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
  onLoadWagesExample,
  onEndCallAndDraft,
}: AiLawyerCallProps) {
  const t = TRANSLATIONS[language];
  const [imgError, setImgError] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const [callSeconds, setCallSeconds] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const latestLawyerMessage =
    [...messages].reverse().find((m) => m.role === 'assistant')?.text ??
    t.lawyerInitialGreeting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = transcript.trim();
    if (!cleaned || isLoading) return;
    onClearTranscript();
    await onSendMessage(cleaned);
  };

  const handleSaveEdit = async (msgId: string) => {
    const cleaned = editingText.trim();
    if (!cleaned || isLoading) return;
    setEditingId(null);
    await onEditPastMessage(msgId, cleaned);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-slate-500">
            {demoMode ? t.demoModeLabel : t.liveModeLabel} · {t.lawyerRole}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            {t.lawyerTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onLoadWagesExample}
            disabled={isLoading}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100 disabled:opacity-50 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
            <span>{t.loadWagesExampleBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="lg:hidden min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{showTranscript ? t.hideTranscriptBtn : t.showTranscriptBtn}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Video Call Stage */}
        <section className="lg:col-span-7 bg-[#0F1E36] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
            <div>
              <div className="text-base sm:text-lg font-bold">{t.lawyerName}</div>
              <div className="text-xs sm:text-sm text-slate-300">
                {isSpeaking
                  ? t.lawyerSpeaking
                  : isListening
                    ? t.lawyerListening
                    : t.lawyerCallActive}
              </div>
            </div>
            <div className="font-mono tabular-nums text-sm font-semibold text-slate-200 bg-white/10 px-3 py-1.5 rounded-lg">
              {formatDuration(callSeconds)}
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 text-center relative">
            <div
              className={`relative w-52 h-52 sm:w-64 sm:h-64 rounded-full p-2 transition-all duration-300 ${
                isSpeaking
                  ? 'ring-4 ring-amber-400 bg-amber-400/15'
                  : isListening
                    ? 'ring-4 ring-emerald-400 bg-emerald-400/15'
                    : 'ring-2 ring-white/25 bg-white/5'
              }`}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 animate-subtle-breathe">
                {!imgError ? (
                  <img
                    src="/src/assets/images/ai_lawyer_portrait_1796058745913.jpg"
                    alt={t.lawyerName}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#13294B] text-white">
                    <Scale className="w-16 h-16 mb-2" aria-hidden="true" />
                    <span className="text-sm font-semibold">{t.lawyerName}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Voice Equalizer Bars when speaking or listening */}
            <div className="mt-5 h-7 flex items-center justify-center gap-1.5" aria-hidden="true">
              {isSpeaking || isListening ? (
                [0, 1, 2, 3, 4, 5, 6].map((idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: `${idx * 90}ms` }}
                    className={`w-1.5 h-6 rounded-full animate-voice-bar ${
                      isSpeaking ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                  />
                ))
              ) : (
                <span className="text-xs text-slate-300 font-medium">
                  {t.lawyerRole}
                </span>
              )}
            </div>

            {/* Current spoken subtitle / caption */}
            <div className="mt-4 max-w-xl bg-black/35 border border-white/15 rounded-2xl px-5 py-4 text-left">
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed line-clamp-4">
                {latestLawyerMessage}
              </p>
              <button
                type="button"
                onClick={() => onSpeakText(latestLawyerMessage)}
                className="mt-2.5 text-xs font-semibold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.replayVoice}</span>
              </button>
            </div>
          </div>

          {/* Call Controls Bar */}
          <div className="px-5 py-5 bg-black/30 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={isListening ? onStopMic : onStartMic}
              disabled={!micSupported && !isListening}
              className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-base inline-flex items-center gap-2.5 transition-colors cursor-pointer ${
                isListening
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  : micSupported
                    ? 'bg-white text-slate-950 hover:bg-slate-100'
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-5 h-5" aria-hidden="true" />
                  <span>{t.micStop}</span>
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5" aria-hidden="true" />
                  <span>{t.micSpeak}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              className="min-h-[56px] px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-rose-300" aria-hidden="true" />
              ) : (
                <Volume2 className="w-5 h-5" aria-hidden="true" />
              )}
              <span>{isMuted ? t.speakerMute : t.speakerUnmute}</span>
            </button>

            <button
              type="button"
              onClick={onEndCallAndDraft}
              className="min-h-[56px] px-6 py-3 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer"
            >
              <PhoneOff className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.endCallBtn}</span>
            </button>
          </div>
        </section>

        {/* Conversation Transcript & Text Fallback */}
        {showTranscript && (
          <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 flex flex-col max-h-[650px]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {t.navLawyer} · {t.showTranscriptBtn.replace('Show ', '')}
              </h2>
              <button
                type="button"
                onClick={onEndCallAndDraft}
                className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.navDraft}</span>
              </button>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mb-3 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-900 font-medium"
              >
                {errorMessage}
              </div>
            )}

            {(unclearSpeech || micError) && (
              <div
                role="alert"
                className="mb-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs sm:text-sm text-amber-950 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="font-medium">
                    {micError === 'unsupported' || micError === 'permission_denied'
                      ? t.micUnsupported
                      : t.micUnclearPrompt}
                  </p>
                </div>
                {micSupported && micError !== 'permission_denied' && (
                  <button
                    type="button"
                    onClick={onStartMic}
                    className="px-3 py-1 rounded-lg bg-white border border-amber-300 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{t.repeatPromptButton}</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
              {messages.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base text-slate-800 leading-relaxed">
                  {t.lawyerInitialGreeting}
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
                      <div
                        className={`max-w-[92%] rounded-2xl p-3.5 sm:p-4 text-sm sm:text-base leading-relaxed ${
                          isUser
                            ? 'bg-[#13294B] text-white'
                            : 'bg-slate-50 border border-slate-200 text-slate-900'
                        }`}
                      >
                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              rows={3}
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              className="w-full rounded-lg p-2 text-sm text-slate-900 bg-white border border-slate-300"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-2.5 py-1 rounded bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <X className="w-3 h-3" aria-hidden="true" />
                                <span>{t.cancelEditBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveEdit(msg.id)}
                                className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>{t.saveEditBtn}</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        )}

                        {isUser && !isEditing && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(msg.id);
                              setEditingText(msg.text);
                            }}
                            className="mt-2 px-2 py-1 rounded bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" aria-hidden="true" />
                            <span>{t.editMessageBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {isLoading && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-sm text-slate-600">
                  ...
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form onSubmit={handleSubmit} className="pt-3 border-t border-slate-200 space-y-2.5">
              <textarea
                rows={2}
                value={
                  interimTranscript
                    ? `${transcript ? transcript + ' ' : ''}${interimTranscript}`
                    : transcript
                }
                onChange={(e) => onChangeTranscript(e.target.value)}
                placeholder={t.textFallbackPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white p-3 text-sm sm:text-base text-slate-900 resize-none"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onClearTranscript}
                  disabled={!transcript && !interimTranscript}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  {t.clearTranscriptButton}
                </button>
                <button
                  type="submit"
                  disabled={!transcript.trim() || isLoading}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#13294B] text-white hover:bg-[#1c3b6b] disabled:opacity-40 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.sendMessageButton}</span>
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}
