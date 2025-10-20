'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/home', label: 'Home' },
  { href: '/', label: 'AI Twin' },
  { href: '/scenario-planner', label: 'Scenario Planner' },
  { href: '/diet-planner', label: 'Diet Planner' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/experiment', label: 'Twin Settings' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              PHIS
            </h1>
          </a>
          <nav className="hidden md:flex items-center p-1 rounded-md bg-muted text-muted-foreground">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                  pathname === link.href ? "bg-background text-foreground shadow-sm" : "hover:bg-background/50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 md:gap-6 text-sm">
            {/* This space can be used for user auth info later */}
          </div>
        </div>
      </div>
    </header>
  );
}
