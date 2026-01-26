'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function HighContrastToggle() {
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const saved = localStorage.getItem('highContrast');
    if (saved === 'true') {
      setIsHighContrast(true);
      document.documentElement.classList.add('high-contrast');
    }
  }, []);

  const toggleHighContrast = () => {
    const newValue = !isHighContrast;
    setIsHighContrast(newValue);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('highContrast', String(newValue));
      if (newValue) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
    }
  };

  return (
    <button
      onClick={toggleHighContrast}
      className={cn(
        'px-4 py-2 rounded-lg border-2 transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        'min-h-[44px] min-w-[44px]', // Large touch target
        isHighContrast
          ? 'bg-foreground text-background border-foreground'
          : 'bg-background text-foreground border-foreground hover:bg-foreground hover:text-background'
      )}
      aria-label={isHighContrast ? 'Disable high contrast' : 'Enable high contrast'}
      aria-pressed={isHighContrast}
    >
      {isHighContrast ? '🔆' : '🌙'} High Contrast
    </button>
  );
}
