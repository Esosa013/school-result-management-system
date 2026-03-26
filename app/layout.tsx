import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import React from 'react';
import { Toaster } from '@/components/ui/toaster';
import { UserProvider } from '@/hooks/useUser';
import SessionProviderWrapper from './sessionProviderWrapper';
import Nav from '@/components/nav';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Result manager',
  description: 'School result management system',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProviderWrapper>
          <UserProvider>
            <div className="min-h-screen">
              <Nav />
              <main>{children}</main>
              <Footer />
            </div>
            <Toaster />
          </UserProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
