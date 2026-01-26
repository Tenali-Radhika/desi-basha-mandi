'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      className={cn(
        'fixed bottom-4 left-1/2 -translate-x-1/2 z-50',
        'bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg',
        'flex items-center gap-2 animate-pulse'
      )}
      role="alert"
      aria-live="polite"
    >
      <span>⚠️</span>
      <span className="text-sm font-medium">You are offline</span>
    </div>
  );
}
