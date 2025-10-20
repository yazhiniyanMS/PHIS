
'use client';

import { Button } from '@/components/ui/button';
import { BrainCircuit, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

type StartScreenProps = {
  onStart: () => void;
};

const words = [
  { text: 'Energy', className: 'top-1/4 left-1/4 animate-kinetic-1 text-chart-1' },
  { text: 'Focus', className: 'top-1/3 right-1/4 animate-kinetic-2 text-chart-2' },
  { text: 'Health', className: 'bottom-1/4 left-1/3 animate-kinetic-3 text-chart-3' },
  { text: 'Predict', className: 'bottom-1/3 right-1/3 animate-kinetic-4 text-chart-4' },
  { text: 'Wellness', className: 'top-1/2 left-1/3 animate-kinetic-2 text-chart-5' },
  { text: 'Clarity', className: 'bottom-1/2 right-1/4 animate-kinetic-1 text-chart-2', },
];


export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center h-full text-center p-4 overflow-hidden rounded-lg bg-card/50 backdrop-blur-sm">
      <div className="absolute inset-0 z-0">
        {words.map((word, index) => (
            <span key={index} className={cn(
                'absolute text-5xl md:text-7xl font-headline font-bold -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20',
                word.className
            )}>
                {word.text}
            </span>
        ))}
      </div>

        <div className='relative mb-8 z-10'>
            <BrainCircuit className="w-24 h-24 text-primary" />
            <Zap className="w-8 h-8 text-accent absolute -top-2 -right-2 animate-ping" />
        </div>
      <h1 className="text-4xl md:text-5xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 z-10">
        Predictive Health Intelligence
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 z-10">
        Take a quick daily health scan to understand your body better. Our AI will predict your energy levels, health risks, and provide personalized insights.
      </p>
      <Button 
        onClick={onStart} 
        size="lg" 
        className={cn(
            "font-bold text-lg animate-float z-10",
            "bg-white/10 backdrop-blur-md border border-white/20 text-white",
            "hover:bg-white/20 hover:border-white/30 transition-all duration-300",
            "relative overflow-hidden",
            "before:absolute before:top-0 before:-left-full before:w-full before:h-full",
            "before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
            "before:animate-shine"
        )}
      >
        Start Simulation
      </Button>
    </div>
  );
}
