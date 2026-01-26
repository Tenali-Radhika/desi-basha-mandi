'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  onError?: (error: Error) => void;
  language?: string;
  disabled?: boolean;
  className?: string;
}

export function VoiceInputButton({
  onTranscript,
  onError,
  language = 'en-IN',
  disabled = false,
  className,
}: VoiceInputButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        setIsSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = language;

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = Array.from(event.results)
            .map((result) => result[0].transcript)
            .join('');
          onTranscript(transcript);
        };

        recognition.onerror = (event: any) => {
          setIsListening(false);
          const error = new Error(`Speech recognition error: ${event.error}`);
          onError?.(error);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language, onTranscript, onError]);

  const handleClick = () => {
    if (!isSupported || disabled) return;

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
      } catch (error) {
        onError?.(error as Error);
      }
    }
  };

  if (!isSupported) {
    return (
      <button
        disabled
        className={cn(
          'rounded-full p-4 bg-gray-200 text-gray-500 cursor-not-allowed',
          className
        )}
        aria-label="Voice input not supported"
      >
        🎤
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        'rounded-full p-4 transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        isListening
          ? 'bg-red-500 text-white animate-pulse scale-110'
          : 'bg-primary-500 text-white hover:bg-primary-600 active:scale-95',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      aria-label={isListening ? 'Stop listening' : 'Start voice input'}
      aria-pressed={isListening}
    >
      {isListening ? (
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
          🎤
        </span>
      ) : (
        '🎤'
      )}
    </button>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}
