'use client';

import React from 'react';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-t border-primary-200 bg-background">
      <Container>
        <div className="py-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-primary-600">
                Desi Bhasha Mandi
              </h3>
              <p className="text-sm text-foreground/70">
                Connecting farmers and traders across India with multilingual
                support.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/about" className="text-foreground/70 hover:text-primary-600">
                    About
                  </a>
                </li>
                <li>
                  <a href="/help" className="text-foreground/70 hover:text-primary-600">
                    Help
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-foreground/70 hover:text-primary-600">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold">Languages</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-foreground/70">हिंदी</li>
                <li className="text-foreground/70">বাংলা</li>
                <li className="text-foreground/70">தமிழ்</li>
                <li className="text-foreground/70">తెలుగు</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-primary-200 pt-8 text-center text-sm text-foreground/70">
            <p>© {new Date().getFullYear()} Desi Bhasha Mandi. All rights reserved.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
