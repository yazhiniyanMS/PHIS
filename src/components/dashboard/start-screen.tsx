'use client';

import { Button } from '@/components/ui/button';
import { BrainCircuit, Zap } from 'lucide-react';

type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <div className='relative mb-8'>
            <BrainCircuit className="w-24 h-24 text-primary animate-glow" />
            <Zap className="w-8 h-8 text-accent absolute -top-2 -right-2 animate-ping" />
        </div>
      <h1 className="text-4xl md:text-5xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
        Predictive Health Intelligence
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
        Take a quick daily health scan to understand your body better. Our AI will predict your energy levels, health risks, and provide personalized insights.
      </p>
      <Button onClick={onStart} size="lg" className="font-bold text-lg animate-float">
        Predict Your Health
      </Button>
    </div>
  );
}
