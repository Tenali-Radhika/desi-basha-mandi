'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/Button';

interface PhoneInputProps {
  onSubmit: (phoneNumber: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function PhoneInput({ onSubmit, isLoading = false, className }: PhoneInputProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const validatePhoneNumber = (phone: string): boolean => {
    // Indian phone number validation (10 digits, optionally with +91)
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 10 || (cleaned.length === 12 && cleaned.startsWith('91'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber.trim()) {
      setError('Phone number is required');
      return;
    }

    if (!validatePhoneNumber(phoneNumber)) {
      setError('Please enter a valid 10-digit Indian phone number');
      return;
    }

    // Normalize phone number (remove spaces, dashes, etc.)
    const normalized = phoneNumber.replace(/\D/g, '');
    const finalNumber = normalized.length === 10 ? `+91${normalized}` : `+${normalized}`;
    
    onSubmit(finalNumber);
  };

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4', className)}>
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          value={phoneNumber}
          onChange={(e) => {
            setPhoneNumber(e.target.value);
            setError('');
          }}
          placeholder="Enter 10-digit phone number"
          className={cn(
            'w-full px-4 py-3 rounded-lg border-2 transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
            'min-h-[44px]', // Large touch target
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-primary-200 focus:border-primary-500'
          )}
          disabled={isLoading}
          aria-invalid={!!error}
          aria-describedby={error ? 'phone-error' : undefined}
        />
        {error && (
          <p id="phone-error" className="mt-2 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
      <Button
        type="submit"
        isLoading={isLoading}
        className="w-full"
        disabled={isLoading || !phoneNumber.trim()}
      >
        Send OTP
      </Button>
    </form>
  );
}
