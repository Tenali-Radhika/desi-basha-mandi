'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { MultiLanguageText } from '../typography/MultiLanguageText';

interface PriceCardProps {
  commodity: string;
  commodityLocal?: {
    hindi?: string;
    bengali?: string;
    tamil?: string;
    telugu?: string;
    gujarati?: string;
    punjabi?: string;
  };
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  location?: string;
  quality?: string;
  trend?: 'up' | 'down' | 'stable';
  className?: string;
  currency?: string;
}

const formatPrice = (price: number, currency: string = 'INR'): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
};

const trendIcons = {
  up: '📈',
  down: '📉',
  stable: '➡️',
};

const trendColors = {
  up: 'text-secondary-600',
  down: 'text-red-600',
  stable: 'text-gray-600',
};

export function PriceCard({
  commodity,
  commodityLocal,
  minPrice,
  maxPrice,
  modalPrice,
  unit,
  location,
  quality,
  trend,
  className,
  currency = 'INR',
}: PriceCardProps) {
  const currentLanguage = 'english'; // This should come from context/state

  return (
    <div
      className={cn(
        'rounded-mandi border border-primary-200 bg-white p-6 shadow-mandi transition-shadow hover:shadow-mandi-lg',
        className
      )}
    >
      <div className="mb-4">
        <h3 className="text-xl font-bold text-foreground">
          {commodityLocal && commodityLocal[currentLanguage as keyof typeof commodityLocal]
            ? commodityLocal[currentLanguage as keyof typeof commodityLocal]
            : commodity}
        </h3>
        {location && (
          <p className="text-sm text-foreground/70">📍 {location}</p>
        )}
        {quality && (
          <p className="text-sm text-foreground/70">Quality: {quality}</p>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground/70">
            Modal Price
          </span>
          <span className="text-2xl font-bold text-primary-600">
            {formatPrice(modalPrice, currency)}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground/70">Min: {formatPrice(minPrice, currency)}</span>
          <span className="text-foreground/70">Max: {formatPrice(maxPrice, currency)}</span>
        </div>

        {trend && (
          <div className={cn('flex items-center gap-2 text-sm font-medium', trendColors[trend])}>
            <span>{trendIcons[trend]}</span>
            <span className="capitalize">{trend}</span>
          </div>
        )}

        <div className="pt-2 text-xs text-foreground/60">
          Per {unit}
        </div>
      </div>
    </div>
  );
}
