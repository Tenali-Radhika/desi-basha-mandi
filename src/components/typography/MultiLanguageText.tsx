'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface MultiLanguageTextProps {
  children: React.ReactNode;
  language?: 'hindi' | 'bengali' | 'tamil' | 'telugu' | 'gujarati' | 'punjabi' | 'english';
  className?: string;
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const languageFontMap = {
  hindi: 'font-hindi',
  bengali: 'font-bengali',
  tamil: 'font-tamil',
  telugu: 'font-telugu',
  gujarati: 'font-gujarati',
  punjabi: 'font-punjabi',
  english: '',
};

export function MultiLanguageText({
  children,
  language = 'english',
  className,
  as: Component = 'p',
}: MultiLanguageTextProps) {
  const fontClass = languageFontMap[language];

  return (
    <Component className={cn(fontClass, className)}>
      {children}
    </Component>
  );
}
