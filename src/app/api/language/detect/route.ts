import { NextRequest, NextResponse } from 'next/server';

// Language detection patterns for Indian languages
const LANGUAGE_PATTERNS: Record<string, RegExp[]> = {
  hi: [/[\u0900-\u097F]/, /[\uA8E0-\uA8FF]/], // Devanagari
  bn: [/[\u0980-\u09FF]/], // Bengali
  ta: [/[\u0B80-\u0BFF]/], // Tamil
  te: [/[\u0C00-\u0C7F]/], // Telugu
  mr: [/[\u0900-\u097F]/], // Marathi (Devanagari)
  gu: [/[\u0A80-\u0AFF]/], // Gujarati
  kn: [/[\u0C80-\u0CFF]/], // Kannada
  ml: [/[\u0D00-\u0D7F]/], // Malayalam
  pa: [/[\u0A00-\u0A7F]/], // Gurmukhi (Punjabi)
  or: [/[\u0B00-\u0B7F]/], // Odia
  en: [/^[a-zA-Z\s]+$/], // English
};

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const detectedLanguage = detectLanguage(text);

    return NextResponse.json({
      language: detectedLanguage.code,
      confidence: detectedLanguage.confidence,
      name: detectedLanguage.name,
    });
  } catch (error: any) {
    console.error('Error detecting language:', error);
    return NextResponse.json(
      { error: 'Failed to detect language' },
      { status: 500 }
    );
  }
}

function detectLanguage(text: string): { code: string; confidence: number; name: string } {
  const scores: Record<string, number> = {};

  // Check each language pattern
  for (const [code, patterns] of Object.entries(LANGUAGE_PATTERNS)) {
    let score = 0;
    for (const pattern of patterns) {
      if (pattern.test(text)) {
        score += text.match(pattern)?.length || 0;
      }
    }
    scores[code] = score;
  }

  // Find language with highest score
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [code, score] = sorted[0] || ['en', 0];

  // Calculate confidence (0-1)
  const totalChars = text.length;
  const confidence = totalChars > 0 ? Math.min(score / totalChars, 1) : 0.5;

  const languageNames: Record<string, string> = {
    hi: 'Hindi',
    bn: 'Bengali',
    ta: 'Tamil',
    te: 'Telugu',
    mr: 'Marathi',
    gu: 'Gujarati',
    kn: 'Kannada',
    ml: 'Malayalam',
    pa: 'Punjabi',
    or: 'Odia',
    en: 'English',
  };

  return {
    code,
    confidence: Math.max(confidence, 0.5), // Minimum 50% confidence
    name: languageNames[code] || 'Unknown',
  };
}
