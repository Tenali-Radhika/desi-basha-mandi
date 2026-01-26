'use client';

import { useState } from 'react';
import { Button } from '../ui/Button';

interface BiometricAuthProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function BiometricAuth({ onSuccess, onError }: BiometricAuthProps) {
  const [isSupported, setIsSupported] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const checkSupport = async () => {
    if (typeof window !== 'undefined' && 'PublicKeyCredential' in window) {
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      setIsSupported(available);
      return available;
    }
    return false;
  };

  const authenticate = async () => {
    setIsAuthenticating(true);
    try {
      const supported = await checkSupport();
      if (!supported) {
        throw new Error('Biometric authentication is not available on this device');
      }

      // In production, implement WebAuthn authentication flow
      // This is a placeholder
      const response = await fetch('/api/auth/biometric', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          // WebAuthn credential request
        }),
      });

      if (!response.ok) {
        throw new Error('Biometric authentication failed');
      }

      onSuccess?.();
    } catch (error: any) {
      onError?.(error);
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="space-y-4">
      {!isSupported && (
        <button
          onClick={checkSupport}
          className="text-sm text-primary-600 hover:text-primary-700 underline"
        >
          Check Biometric Support
        </button>
      )}
      {isSupported && (
        <Button
          onClick={authenticate}
          isLoading={isAuthenticating}
          className="w-full"
        >
          🔐 Authenticate with Biometrics
        </Button>
      )}
      {!isSupported && (
        <p className="text-sm text-foreground/60">
          Biometric authentication is not available on this device
        </p>
      )}
    </div>
  );
}
