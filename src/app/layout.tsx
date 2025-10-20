import type { Metadata } from 'next';
import { Exo_2, Fira_Code } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';

const exo2 = Exo_2({
  subsets: ['latin'],
  variable: '--font-headline',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'PHIS - Predictive Health Intelligence System',
  description: 'Predict your focus, energy, and stress levels.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn('font-body antialiased', exo2.variable, firaCode.variable)}>
          <Header />
          <main className="pt-16">
            {children}
          </main>
          <Toaster />
      </body>
    </html>
  );
}
