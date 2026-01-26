'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { PhoneInput } from '@/components/auth/PhoneInput';
import { OTPInput } from '@/components/auth/OTPInput';
import { useRouter } from 'next/navigation';

type AuthStep = 'phone' | 'otp';

export default function LoginPage() {
  const [step, setStep] = useState<AuthStep>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handlePhoneSubmit = async (phone: string) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber: phone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send OTP');
      }

      setPhoneNumber(phone);
      setStep('otp');
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPComplete = async (otp: string) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber, code: otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid OTP');
      }

      // Store token in cookie
      document.cookie = `session_token=${data.token}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;

      // Redirect to home or dashboard
      router.push('/');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    await handlePhoneSubmit(phoneNumber);
  };

  return (
    <Container className="py-12 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">
            Welcome to Desi Bhasha Mandi
          </h1>
          <p className="text-foreground/70">
            {step === 'phone'
              ? 'Enter your phone number to get started'
              : 'Enter the OTP sent to your phone'}
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg border border-primary-200">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          {step === 'phone' ? (
            <PhoneInput onSubmit={handlePhoneSubmit} isLoading={isLoading} />
          ) : (
            <div className="space-y-4">
              <OTPInput
                onComplete={handleOTPComplete}
                onResend={handleResendOTP}
                isLoading={isLoading}
              />
              <button
                onClick={() => setStep('phone')}
                className="text-sm text-primary-600 hover:text-primary-700 underline w-full text-center"
              >
                Change phone number
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-foreground/60">
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </Container>
  );
}
