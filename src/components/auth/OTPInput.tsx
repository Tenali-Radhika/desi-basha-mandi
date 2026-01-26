'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/Button';

interface OTPInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  onResend?: () => void;
  isLoading?: boolean;
  className?: string;
}

export function OTPInput({
  length = 6,
  onComplete,
  onResend,
  isLoading = false,
  className,
}: OTPInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take last character
    setOtp(newOtp);

    // Move to next input if value entered
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if all inputs are filled
    if (newOtp.every((digit) => digit !== '')) {
      onComplete(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    const digits = pastedData.split('').filter((char) => /^\d$/.test(char));

    if (digits.length === length) {
      const newOtp = [...digits];
      setOtp(newOtp);
      onComplete(newOtp.join(''));
      inputRefs.current[length - 1]?.focus();
    }
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex gap-2 justify-center">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={isLoading}
            className={cn(
              'w-12 h-14 text-center text-2xl font-bold rounded-lg border-2',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              'transition-colors',
              digit
                ? 'border-primary-500 bg-primary-50'
                : 'border-primary-200 bg-white'
            )}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
      {onResend && (
        <div className="text-center">
          <button
            type="button"
            onClick={onResend}
            disabled={isLoading}
            className={cn(
              'text-sm text-primary-600 hover:text-primary-700 underline',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'min-h-[44px] min-w-[44px]' // Large touch target
            )}
          >
            Resend OTP
          </button>
        </div>
      )}
    </div>
  );
}
