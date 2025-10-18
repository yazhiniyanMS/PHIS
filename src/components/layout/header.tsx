'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              PHIS
            </h1>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2">
            <Tabs value={pathname} className="w-full">
              <TabsList>
                <TabsTrigger value="/" asChild>
                  <Link href="/">AI Twin</Link>
                </TabsTrigger>
                <TabsTrigger value="/experiment" asChild>
                  <Link href="/experiment">Twin Settings</Link>
                </TabsTrigger>
                <TabsTrigger value="/diet-planner" asChild>
                  <Link href="/diet-planner">Diet Planner</Link>
                </TabsTrigger>
                <TabsTrigger value="/analytics" asChild>
                  <Link href="/analytics">Analytics</Link>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="flex items-center gap-4 md:gap-6 text-sm">
            {/* This space can be used for user auth info later */}
          </div>
        </div>
      </div>
    </header>
  );
}
