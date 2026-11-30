import { useCallback, useEffect, useRef, useState } from 'react';
import { getLanguageOption } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function useSpeech(language: LanguageCode) {
  const [micSupported] = useState<boolean>(() => getSpeechRecognitionCtor() !== null);
  const [ttsSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [unclearSpeech, setUnclearSpeech] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const receivedFinalRef = useRef(false);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, overrideLang?: LanguageCode) => {
      if (!text.trim() || isMutedRef.current) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      const langOption = getLanguageOption(overrideLang ?? language);
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langOption.speechLang;
      utterance.rate = 0.94;
      utterance.pitch = 1.0;

      const voices = synth.getVoices();
      const shortCode = langOption.speechLang.split('-')[0].toLowerCase();
      const exactVoice = voices.find(
        (v) => v.lang.toLowerCase() === langOption.speechLang.toLowerCase()
      );
      const partialVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(shortCode)
      );
      if (exactVoice) {
        utterance.voice = exactVoice;
      } else if (partialVoice) {
        utterance.voice = partialVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      try {
        synth.speak(utterance);
      } catch {
        setIsSpeaking(false);
      }
    },
    [language]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopSpeaking();
      }
      return next;
    });
  }, [stopSpeaking]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(
    (onFinalCaptured?: (capturedText: string) => void) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setMicError('unsupported');
        return;
      }

      stopSpeaking();
      setMicError(null);
      setUnclearSpeech(false);
      setInterimTranscript('');
      receivedFinalRef.current = false;

      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore abort errors
        }
      }

      const recognition = new Ctor();
      recognitionRef.current = recognition;
      recognition.lang = getLanguageOption(language).speechLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let latestCombined = '';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalChunk = '';
        let interimChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalChunk += text + ' ';
            receivedFinalRef.current = true;
          } else {
            interimChunk += text;
          }
        }

        if (finalChunk.trim()) {
          setTranscript((prev) => {
            const updated = prev ? `${prev.trim()} ${finalChunk.trim()}` : finalChunk.trim();
            latestCombined = updated;
            return updated;
          });
        }
        setInterimTranscript(interimChunk);
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setIsListening(false);
        if (event.error === 'no-speech' || event.error === 'nomatch') {
          setUnclearSpeech(true);
        } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicError('permission_denied');
        } else if (event.error !== 'aborted') {
          setUnclearSpeech(true);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
        if (!receivedFinalRef.current && !latestCombined.trim()) {
          setUnclearSpeech(true);
        } else if (latestCombined.trim() && onFinalCaptured) {
          onFinalCaptured(latestCombined.trim());
        }
      };

      try {
        recognition.start();
      } catch {
        setIsListening(false);
        setMicError('start_failed');
      }
    },
    [language, stopSpeaking]
  );

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  return {
    micSupported,
    ttsSupported,
    isListening,
    isSpeaking,
    isMuted,
    transcript,
    setTranscript,
    interimTranscript,
    unclearSpeech,
    setUnclearSpeech,
    micError,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    toggleMute,
  };
}
