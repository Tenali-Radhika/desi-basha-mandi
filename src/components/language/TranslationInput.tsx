'use client';

import { useState } from 'react';
import { Button } from '../ui/Button';
import { LanguageDetector } from './LanguageDetector';
import { SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/language';
import { cn } from '@/lib/utils';

interface TranslationInputProps {
  onTranslate?: (text: string, sourceLang: LanguageCode, targetLang: LanguageCode) => void;
  className?: string;
}

export function TranslationInput({ onTranslate, className }: TranslationInputProps) {
  const [text, setText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState<LanguageCode>('en');
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>('hi');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError('Please enter text to translate');
      return;
    }

    setIsTranslating(true);
    setError('');

    try {
      const response = await fetch('/api/translation/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          sourceLanguage,
          targetLanguage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Translation failed');
      }

      setTranslatedText(data.text);
      onTranslate?.(text, sourceLanguage, targetLanguage);
    } catch (err: any) {
      setError(err.message || 'Failed to translate');
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    const temp = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(temp);
    setText(translatedText);
    setTranslatedText(text);
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Source Language */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">From</label>
            <select
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value as LanguageCode)}
              className="text-sm border rounded px-2 py-1"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to translate..."
            className="w-full min-h-[120px] p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={5}
          />
          <LanguageDetector text={text} onLanguageDetected={setSourceLanguage} />
        </div>

        {/* Target Language */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">To</label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as LanguageCode)}
              className="text-sm border rounded px-2 py-1"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={translatedText}
            readOnly
            placeholder="Translation will appear here..."
            className="w-full min-h-[120px] p-3 border rounded-lg resize-none bg-gray-50"
            rows={5}
          />
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-2">
        <Button onClick={handleTranslate} isLoading={isTranslating} className="flex-1">
          Translate
        </Button>
        <Button onClick={swapLanguages} variant="outline">
          ↕ Swap
        </Button>
      </div>
    </div>
  );
}
