'use client';

import { Container } from '@/components/layout/Container';
import { TranslationInput } from '@/components/language/TranslationInput';

export default function TranslatePage() {
  return (
    <Container className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">
            Multi-Language Translation
          </h1>
          <p className="text-foreground/70">
            Translate between Indian languages with context-aware translations
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg border border-primary-200">
          <TranslationInput />
        </div>

        <div className="mt-8 p-6 bg-primary-50 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Features</h2>
          <ul className="space-y-2 text-foreground/70">
            <li>✓ Real-time translation between 11 Indian languages</li>
            <li>✓ Automatic language detection</li>
            <li>✓ Context-aware translations for trade terminology</li>
            <li>✓ Cached translations for faster responses</li>
            <li>✓ Bidirectional translation support</li>
          </ul>
        </div>
      </div>
    </Container>
  );
}
