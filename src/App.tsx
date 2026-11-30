import { useCallback, useEffect, useState } from 'react';
import { AiLawyerCall } from './components/AiLawyerCall';
import { HomeScreen } from './components/HomeScreen';
import { LanguageSelector } from './components/LanguageSelector';
import { LegalAssistance } from './components/LegalAssistance';
import { MobileBottomNav } from './components/MobileBottomNav';
import { TopBar } from './components/TopBar';
import { VoiceAssistant } from './components/VoiceAssistant';
import { useSpeech } from './hooks/useSpeech';
import { TRANSLATIONS } from './i18n/translations';
import type {
  AppView,
  AssistantApiResponse,
  ChatMessage,
  LanguageCode,
  LegalAssistancePayload,
  ServerHealth,
} from './types';

const SESSION_LANG_KEY = 'nyaya_saathi_lang';
const VALID_LANGS: LanguageCode[] = ['te', 'hi', 'mr', 'en'];

function getInitialSavedLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const stored = window.sessionStorage.getItem(SESSION_LANG_KEY) as LanguageCode | null;
  if (stored && VALID_LANGS.includes(stored)) {
    return stored;
  }
  return 'en';
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => getInitialSavedLanguage());
  const [currentView, setCurrentView] = useState<AppView>('language');
  const [geminiConfigured, setGeminiConfigured] = useState(false);
  const [demoMode, setDemoMode] = useState(true);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [draftPayload, setDraftPayload] = useState<LegalAssistancePayload | null>(null);
  const [isGeneratingDraft, setIsGeneratingDraft] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [draftGeneratedForCount, setDraftGeneratedForCount] = useState(0);

  const speech = useSpeech(language);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data: ServerHealth) => {
        if (!active) return;
        const configured = Boolean(data.geminiConfigured);
        setGeminiConfigured(configured);
        setDemoMode(!configured);
      })
      .catch(() => {
        if (!active) return;
        setGeminiConfigured(false);
        setDemoMode(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Politely speak repeat prompt if browser speech recognition heard nothing / unclear speech
  useEffect(() => {
    if (speech.unclearSpeech && (currentView === 'assistant' || currentView === 'lawyer')) {
      speech.speak(t.micUnclearPrompt);
    }
  }, [speech.unclearSpeech, currentView, speech, t.micUnclearPrompt]);

  const handleSelectLanguage = (code: LanguageCode) => {
    speech.stopSpeaking();
    speech.stopListening();
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(SESSION_LANG_KEY, code);
    }
    if (code !== language) {
      setDraftPayload(null);
      setDraftGeneratedForCount(0);
    }
    setLanguage(code);
    setCurrentView('home');
  };

  const handleNavigate = (view: AppView) => {
    speech.stopListening();
    speech.stopSpeaking();
    setChatError(null);
    setCurrentView(view);
  };

  const callAssistantApi = useCallback(
    async (
      mode: 'general' | 'lawyer',
      history: ChatMessage[]
    ): Promise<AssistantApiResponse> => {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          language,
          forceDemo: demoMode,
          messages: history.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not reach AI service.');
      }
      return data as AssistantApiResponse;
    },
    [language, demoMode]
  );

  const sendMessage = useCallback(
    async (text: string, mode: 'general' | 'lawyer') => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setChatError(null);
      speech.setUnclearSpeech(false);

      const userMessage: ChatMessage = {
        id: makeId(),
        role: 'user',
        text: trimmed,
        source: mode === 'lawyer' ? 'lawyer' : 'assistant',
        timestamp: new Date().toISOString(),
      };

      const nextHistory = [...messages, userMessage];
      setMessages(nextHistory);
      setIsSending(true);

      try {
        const result = await callAssistantApi(mode, nextHistory);
        const replyMessage: ChatMessage = {
          id: makeId(),
          role: 'assistant',
          text: result.reply,
          source: mode === 'lawyer' ? 'lawyer' : 'assistant',
          needsType: result.needsType,
          topicLabel: result.topicLabel,
          timestamp: new Date().toISOString(),
        };
        setMessages([...nextHistory, replyMessage]);
        speech.speak(result.reply);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Something went wrong.';
        setChatError(msg);
      } finally {
        setIsSending(false);
      }
    },
    [messages, callAssistantApi, speech]
  );

  const editPastMessage = useCallback(
    async (messageId: string, updatedText: string, mode: 'general' | 'lawyer') => {
      const index = messages.findIndex((m) => m.id === messageId);
      if (index === -1) return;

      const updatedHistory: ChatMessage[] = [
        ...messages.slice(0, index),
        {
          ...messages[index],
          text: updatedText,
        },
      ];

      setChatError(null);
      setMessages(updatedHistory);
      setIsSending(true);

      try {
        const result = await callAssistantApi(mode, updatedHistory);
        const replyMessage: ChatMessage = {
          id: makeId(),
          role: 'assistant',
          text: result.reply,
          source: mode === 'lawyer' ? 'lawyer' : 'assistant',
          needsType: result.needsType,
          topicLabel: result.topicLabel,
          timestamp: new Date().toISOString(),
        };
        setMessages([...updatedHistory, replyMessage]);
        speech.speak(result.reply);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Something went wrong.';
        setChatError(msg);
      } finally {
        setIsSending(false);
      }
    },
    [messages, callAssistantApi, speech]
  );

  const generateDraft = useCallback(
    async (historyOverride?: ChatMessage[]) => {
      const sourceMessages = historyOverride ?? messages;
      const userCount = sourceMessages.filter((m) => m.role === 'user').length;
      if (userCount === 0) return;

      setIsGeneratingDraft(true);
      setDraftError(null);

      try {
        const response = await fetch('/api/draft', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language,
            forceDemo: demoMode,
            messages: sourceMessages.map((m) => ({ role: m.role, text: m.text })),
          }),
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || 'Failed to generate complaint draft.');
        }
        setDraftPayload(data as LegalAssistancePayload);
        setDraftGeneratedForCount(sourceMessages.length);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to generate complaint draft.';
        setDraftError(msg);
      } finally {
        setIsGeneratingDraft(false);
      }
    },
    [messages, language, demoMode]
  );

  // Auto-generate draft when navigating to Legal Assistance if conversation changed
  useEffect(() => {
    const hasUserMsg = messages.some((m) => m.role === 'user');
    if (
      currentView === 'legal-aid' &&
      hasUserMsg &&
      !isGeneratingDraft &&
      (!draftPayload || draftGeneratedForCount !== messages.length)
    ) {
      generateDraft();
    }
  }, [
    currentView,
    messages,
    draftPayload,
    draftGeneratedForCount,
    isGeneratingDraft,
    generateDraft,
  ]);

  const loadUnpaidWagesExample = useCallback(async () => {
    speech.stopListening();
    speech.stopSpeaking();
    setChatError(null);
    setDraftPayload(null);
    setDraftGeneratedForCount(0);
    setCurrentView('lawyer');
    setIsSending(true);

    const turn1User: ChatMessage = {
      id: makeId(),
      role: 'user',
      text: t.exampleWagesMessages.user1,
      source: 'lawyer',
      timestamp: new Date().toISOString(),
    };

    try {
      setMessages([turn1User]);
      const res1 = await callAssistantApi('lawyer', [turn1User]);
      const turn1Lawyer: ChatMessage = {
        id: makeId(),
        role: 'assistant',
        text: res1.reply,
        source: 'lawyer',
        needsType: res1.needsType,
        topicLabel: res1.topicLabel,
        timestamp: new Date().toISOString(),
      };

      const turn2User: ChatMessage = {
        id: makeId(),
        role: 'user',
        text: t.exampleWagesMessages.user2,
        source: 'lawyer',
        timestamp: new Date().toISOString(),
      };

      const step2History = [turn1User, turn1Lawyer, turn2User];
      setMessages(step2History);

      const res2 = await callAssistantApi('lawyer', step2History);
      const turn2Lawyer: ChatMessage = {
        id: makeId(),
        role: 'assistant',
        text: res2.reply,
        source: 'lawyer',
        needsType: res2.needsType,
        topicLabel: res2.topicLabel,
        timestamp: new Date().toISOString(),
      };

      setMessages([...step2History, turn2Lawyer]);
      speech.speak(res2.reply);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load example scenario.';
      setChatError(msg);
    } finally {
      setIsSending(false);
    }
  }, [t.exampleWagesMessages, callAssistantApi, speech]);

  const handleConnectToLawyer = () => {
    speech.stopListening();
    speech.stopSpeaking();
    setCurrentView('lawyer');
    if (messages.length === 0) {
      speech.speak(t.lawyerInitialGreeting);
    }
  };

  const handleEndCallAndDraft = () => {
    speech.stopListening();
    speech.stopSpeaking();
    setCurrentView('legal-aid');
  };

  if (currentView === 'language') {
    return (
      <LanguageSelector
        selectedLanguage={language}
        onSelectLanguage={handleSelectLanguage}
        onSpeakSample={(text, lang) => speech.speak(text, lang)}
      />
    );
  }

  const hasConversation = messages.some((m) => m.role === 'user');

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-slate-900">
      <TopBar
        language={language}
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenLanguageSelector={() => handleNavigate('language')}
      />

      {currentView === 'home' && (
        <HomeScreen
          language={language}
          isSpeaking={speech.isSpeaking}
          geminiConfigured={geminiConfigured}
          demoMode={demoMode}
          hasConversation={hasConversation}
          onToggleDemoMode={() => setDemoMode((prev) => !prev)}
          onSpeakInstructions={() => speech.speak(t.homeSpokenInstructions)}
          onStopSpeaking={speech.stopSpeaking}
          onNavigate={(view) => {
            handleNavigate(view);
            if (view === 'assistant' && messages.length === 0) {
              speech.speak(t.assistantInitialGreeting);
            } else if (view === 'lawyer' && messages.length === 0) {
              speech.speak(t.lawyerInitialGreeting);
            }
          }}
          onStartWagesExample={loadUnpaidWagesExample}
        />
      )}

      {currentView === 'assistant' && (
        <VoiceAssistant
          language={language}
          messages={messages}
          isLoading={isSending}
          errorMessage={chatError}
          demoMode={demoMode}
          micSupported={speech.micSupported}
          isListening={speech.isListening}
          isSpeaking={speech.isSpeaking}
          isMuted={speech.isMuted}
          transcript={speech.transcript}
          interimTranscript={speech.interimTranscript}
          unclearSpeech={speech.unclearSpeech}
          micError={speech.micError}
          onChangeTranscript={speech.setTranscript}
          onClearTranscript={() => {
            speech.setTranscript('');
            speech.setUnclearSpeech(false);
          }}
          onStartMic={() => speech.startListening()}
          onStopMic={speech.stopListening}
          onToggleMute={speech.toggleMute}
          onSpeakText={(text) => speech.speak(text)}
          onSendMessage={(text) => sendMessage(text, 'general')}
          onEditPastMessage={(id, text) => editPastMessage(id, text, 'general')}
          onConnectToLawyer={handleConnectToLawyer}
          onGoToDraft={() => handleNavigate('legal-aid')}
        />
      )}

      {currentView === 'lawyer' && (
        <AiLawyerCall
          language={language}
          messages={messages}
          isLoading={isSending}
          errorMessage={chatError}
          demoMode={demoMode}
          micSupported={speech.micSupported}
          isListening={speech.isListening}
          isSpeaking={speech.isSpeaking}
          isMuted={speech.isMuted}
          transcript={speech.transcript}
          interimTranscript={speech.interimTranscript}
          unclearSpeech={speech.unclearSpeech}
          micError={speech.micError}
          onChangeTranscript={speech.setTranscript}
          onClearTranscript={() => {
            speech.setTranscript('');
            speech.setUnclearSpeech(false);
          }}
          onStartMic={() => speech.startListening()}
          onStopMic={speech.stopListening}
          onToggleMute={speech.toggleMute}
          onSpeakText={(text) => speech.speak(text)}
          onSendMessage={(text) => sendMessage(text, 'lawyer')}
          onEditPastMessage={(id, text) => editPastMessage(id, text, 'lawyer')}
          onLoadWagesExample={loadUnpaidWagesExample}
          onEndCallAndDraft={handleEndCallAndDraft}
        />
      )}

      {currentView === 'legal-aid' && (
        <LegalAssistance
          language={language}
          hasConversation={hasConversation}
          draftPayload={draftPayload}
          isGenerating={isGeneratingDraft}
          errorMessage={draftError}
          demoMode={demoMode}
          onGenerateDraft={() => generateDraft()}
          onSpeakText={(text) => speech.speak(text)}
          onLoadWagesExample={loadUnpaidWagesExample}
          onBackHome={() => handleNavigate('home')}
        />
      )}

      <MobileBottomNav
        language={language}
        currentView={currentView}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
