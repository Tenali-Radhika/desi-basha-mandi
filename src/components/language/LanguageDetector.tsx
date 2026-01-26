'use client';

import { useState, useEffect } from 'react';
import { SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/language';

interface LanguageDetectorProps {
  text: string;
  onLanguageDetected?: (language: LanguageCode) => void;
  className?: string;
}

export function LanguageDetector({
  text,
  onLanguageDetected,
  className,
}: LanguageDetectorProps) {
  const [detectedLanguage, setDetectedLanguage] = useState<LanguageCode | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    if (!text || text.trim().length === 0) {
      setDetectedLanguage(null);
      return;
    }

    setIsDetecting(true);
    detectLanguage(text);
  }, [text]);

  const detectLanguage = async (inputText: string) => {
    try {
      const response = await fetch('/api/language/detect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      if (response.ok && data.language) {
        setDetectedLanguage(data.language as LanguageCode);
        onLanguageDetected?.(data.language as LanguageCode);
      }
    } catch (error) {
      console.error('Error detecting language:', error);
    } finally {
      setIsDetecting(false);
    }
  };

  if (!text || !detectedLanguage) {
    return null;
  }

  const language = SUPPORTED_LANGUAGES.find((lang) => lang.code === detectedLanguage);

  return (
    <div className={className}>
      <span className="text-sm text-foreground/60">
        Detected: {language?.name || detectedLanguage}
        {isDetecting && ' (detecting...)'}
      </span>
    </div>
  );
}
