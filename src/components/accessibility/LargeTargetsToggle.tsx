'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function LargeTargetsToggle() {
  const [isLargeTargets, setIsLargeTargets] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const saved = localStorage.getItem('largeTargets');
    if (saved === 'true') {
      setIsLargeTargets(true);
      document.documentElement.classList.add('large-targets');
    }
  }, []);

  const toggleLargeTargets = () => {
    const newValue = !isLargeTargets;
    setIsLargeTargets(newValue);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('largeTargets', String(newValue));
      if (newValue) {
        document.documentElement.classList.add('large-targets');
      } else {
        document.documentElement.classList.remove('large-targets');
      }
    }
  };

  return (
    <button
      onClick={toggleLargeTargets}
      className={cn(
        'px-4 py-2 rounded-lg border-2 transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        'min-h-[44px] min-w-[44px]', // Large touch target
        isLargeTargets
          ? 'bg-primary-600 text-white border-primary-600'
          : 'bg-background text-foreground border-foreground hover:bg-primary-50'
      )}
      aria-label={isLargeTargets ? 'Disable large targets' : 'Enable large targets'}
      aria-pressed={isLargeTargets}
    >
      {isLargeTargets ? '🔍' : '👆'} Large Targets
    </button>
  );
}
