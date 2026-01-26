import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getRedisClient } from '@/lib/db/redis';

// Supported Indian languages
const SUPPORTED_LANGUAGES = [
  'hi', // Hindi
  'bn', // Bengali
  'ta', // Tamil
  'te', // Telugu
  'mr', // Marathi
  'gu', // Gujarati
  'kn', // Kannada
  'ml', // Malayalam
  'pa', // Punjabi
  'or', // Odia
  'en', // English
];

interface TranslationRequest {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
  context?: string;
}

// Simple translation cache key
function getCacheKey(text: string, sourceLang: string, targetLang: string): string {
  return `translation:${sourceLang}:${targetLang}:${Buffer.from(text).toString('base64')}`;
}

export async function POST(request: NextRequest) {
  try {
    const body: TranslationRequest = await request.json();
    const { text, sourceLanguage, targetLanguage, context } = body;

    if (!text || !sourceLanguage || !targetLanguage) {
      return NextResponse.json(
        { error: 'Text, sourceLanguage, and targetLanguage are required' },
        { status: 400 }
      );
    }

    if (!SUPPORTED_LANGUAGES.includes(sourceLanguage) || !SUPPORTED_LANGUAGES.includes(targetLanguage)) {
      return NextResponse.json(
        { error: 'Unsupported language' },
        { status: 400 }
      );
    }

    if (sourceLanguage === targetLanguage) {
      return NextResponse.json({
        text,
        sourceLanguage,
        targetLanguage,
        confidence: 1.0,
        cached: false,
      });
    }

    // Check cache first
    const cacheKey = getCacheKey(text, sourceLanguage, targetLanguage);
    const redis = await getRedisClient();
    const cached = await redis.get(cacheKey);
    
    if (cached) {
      const cachedTranslation = JSON.parse(cached);
      return NextResponse.json({
        text: cachedTranslation.text,
        sourceLanguage,
        targetLanguage,
        confidence: cachedTranslation.confidence,
        cached: true,
      });
    }

    // Check database for previous translations
    const existingTranslation = await prisma.translation.findFirst({
      where: {
        sourceText: text,
        sourceLanguage,
        targetLanguage,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (existingTranslation) {
      // Cache it
      await redis.setEx(
        cacheKey,
        24 * 60 * 60, // 24 hours
        JSON.stringify({
          text: existingTranslation.translatedText,
          confidence: existingTranslation.confidence || 0.9,
        })
      );

      return NextResponse.json({
        text: existingTranslation.translatedText,
        sourceLanguage,
        targetLanguage,
        confidence: existingTranslation.confidence || 0.9,
        cached: false,
      });
    }

    // In production, use a translation API (Google Translate, AWS Translate, etc.)
    // For now, we'll use a simple mock translation
    // TODO: Integrate with actual translation service
    const translatedText = await mockTranslate(text, sourceLanguage, targetLanguage, context);
    const confidence = 0.85; // Mock confidence score

    // Store in database
    const translation = await prisma.translation.create({
      data: {
        sourceText: text,
        sourceLanguage,
        targetLanguage,
        translatedText,
        confidence,
        context: context || null,
      },
    });

    // Cache the translation
    await redis.setEx(
      cacheKey,
      24 * 60 * 60, // 24 hours
      JSON.stringify({
        text: translatedText,
        confidence,
      })
    );

    return NextResponse.json({
      text: translatedText,
      sourceLanguage,
      targetLanguage,
      confidence,
      cached: false,
    });
  } catch (error: any) {
    console.error('Error translating:', error);
    return NextResponse.json(
      { error: 'Failed to translate text' },
      { status: 500 }
    );
  }
}

// Mock translation function - replace with actual API in production
async function mockTranslate(
  text: string,
  sourceLang: string,
  targetLang: string,
  context?: string
): Promise<string> {
  // This is a placeholder - in production, integrate with:
  // - Google Cloud Translation API
  // - AWS Translate
  // - Azure Translator
  // - Custom ML model
  
  // For now, return a mock translation
  if (sourceLang === 'en' && targetLang === 'hi') {
    // Simple English to Hindi mapping (very basic)
    const translations: Record<string, string> = {
      'hello': 'नमस्ते',
      'price': 'कीमत',
      'wheat': 'गेहूं',
      'rice': 'चावल',
    };
    return translations[text.toLowerCase()] || `[${text}] (translated to Hindi)`;
  }

  return `[${text}] (translated from ${sourceLang} to ${targetLang})`;
}
