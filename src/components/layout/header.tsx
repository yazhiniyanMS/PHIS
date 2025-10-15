'use client';

import { BrainCircuit, Activity, Smile, TrendingUp, Zap } from 'lucide-react';
import type { PredictionOutput } from '@/lib/types';

type HeaderProps = {
  prediction: PredictionOutput | null;
  assessmentData: any;
};

const getMoodEmoji = (mood: string) => {
  switch (mood) {
    case 'Great': return '😄';
    case 'Good': return '😊';
    case 'Okay': return '😐';
    case 'Bad':
    case 'Poor': return '😟';
    case 'Awful': return '😠';
    default: return '🤔';
  }
}

export function Header({ prediction, assessmentData }: HeaderProps) {
  const stressLevel = prediction?.stressPatternPrediction.stressLevel;
  const focusLevel = assessmentData?.focus;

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
          <div className="flex items-center gap-4 md:gap-6 text-sm">
            {assessmentData?.mood && (
              <div className="flex items-center gap-2" title="Mood">
                <Smile className="w-4 h-4 text-muted-foreground" />
                <span className="text-xl">{getMoodEmoji(assessmentData.mood)}</span>
              </div>
            )}
            {focusLevel !== undefined && (
              <div className="flex items-center gap-2" title="Focus">
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                <span className="font-bold">{focusLevel}%</span>
              </div>
            )}
            {stressLevel && (
               <div className="flex items-center gap-2" title="Stress Index">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <span className="font-bold">{stressLevel}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
