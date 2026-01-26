'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from './Container';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-primary-200 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">
              🛒 Desi Bhasha Mandi
            </span>
          </Link>
          <nav className="flex items-center space-x-6">
            <Link
              href="/prices"
              className="text-sm font-medium text-foreground transition-colors hover:text-primary-600"
            >
              Prices
            </Link>
            <Link
              href="/negotiate"
              className="text-sm font-medium text-foreground transition-colors hover:text-primary-600"
            >
              Negotiate
            </Link>
            <Link
              href="/profile"
              className="text-sm font-medium text-foreground transition-colors hover:text-primary-600"
            >
              Profile
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
}
