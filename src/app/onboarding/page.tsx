'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/language';
import { useRouter } from 'next/navigation';

type OnboardingStep = 'welcome' | 'language' | 'role' | 'location' | 'complete';

export default function OnboardingPage() {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');
  const [isVendor, setIsVendor] = useState(false);
  const [location, setLocation] = useState({
    state: '',
    district: '',
  });
  const router = useRouter();

  const handleComplete = async () => {
    try {
      // Save onboarding data
      const response = await fetch('/api/user/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: selectedLanguage,
          isVendor,
          location,
        }),
      });

      if (response.ok) {
        router.push('/');
      }
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  };

  return (
    <Container className="py-12 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {step === 'welcome' && (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold text-primary-600">
              Welcome to Desi Bhasha Mandi!
            </h1>
            <p className="text-xl text-foreground/70">
              Let's set up your profile to get started
            </p>
            <Button onClick={() => setStep('language')} size="lg">
              Get Started
            </Button>
          </div>
        )}

        {step === 'language' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Choose Your Language</h2>
              <p className="text-foreground/70">
                Select your preferred language for the app
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedLanguage === lang.code
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="font-semibold">{lang.name}</div>
                  <div className="text-sm text-foreground/60">{lang.nativeName}</div>
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('welcome')}>
                Back
              </Button>
              <Button onClick={() => setStep('role')} className="flex-1">
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 'role' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">What's Your Role?</h2>
              <p className="text-foreground/70">
                Are you a vendor or a buyer?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <button
                onClick={() => setIsVendor(true)}
                className={`p-8 rounded-lg border-2 transition-all ${
                  isVendor
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="text-4xl mb-4">🏪</div>
                <div className="font-semibold text-lg">Vendor</div>
                <div className="text-sm text-foreground/60 mt-2">
                  I sell products
                </div>
              </button>
              <button
                onClick={() => setIsVendor(false)}
                className={`p-8 rounded-lg border-2 transition-all ${
                  !isVendor
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="text-4xl mb-4">🛒</div>
                <div className="font-semibold text-lg">Buyer</div>
                <div className="text-sm text-foreground/60 mt-2">
                  I buy products
                </div>
              </button>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('language')}>
                Back
              </Button>
              <Button onClick={() => setStep('location')} className="flex-1">
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 'location' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Your Location</h2>
              <p className="text-foreground/70">
                Help us show you relevant prices and vendors
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">State</label>
                <input
                  type="text"
                  value={location.state}
                  onChange={(e) => setLocation({ ...location, state: e.target.value })}
                  placeholder="Enter your state"
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">District</label>
                <input
                  type="text"
                  value={location.district}
                  onChange={(e) => setLocation({ ...location, district: e.target.value })}
                  placeholder="Enter your district"
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('role')}>
                Back
              </Button>
              <Button onClick={() => setStep('complete')} className="flex-1">
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 'complete' && (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold">You're All Set!</h2>
            <p className="text-foreground/70">
              Your profile has been set up successfully
            </p>
            <Button onClick={handleComplete} size="lg">
              Start Using Desi Bhasha Mandi
            </Button>
          </div>
        )}
      </div>
    </Container>
  );
}
