import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OfflineIndicator } from '@/components/ui/OfflineIndicator';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Desi Bhasha Mandi - Multilingual Agricultural Marketplace',
  description:
    'Connect farmers and traders across India with multilingual support, real-time price discovery, and AI-powered negotiation assistance.',
  keywords: [
    'agricultural marketplace',
    'mandi prices',
    'multilingual',
    'India',
    'farmers',
    'traders',
  ],
  authors: [{ name: 'Desi Bhasha Mandi' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#ff9933',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <OfflineIndicator />
      </body>
    </html>
  );
}
