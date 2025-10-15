'use client';

import { cn } from '@/lib/utils';
import type { PredictionOutput } from '@/lib/types';

const HumanBody = ({ prediction }: { prediction: PredictionOutput | null }) => {
  const getGlowColor = () => {
    if (!prediction) return 'hsl(var(--primary))';
    const riskLevel = prediction.healthRiskPrediction.riskIndicators.find(r => r.riskLevel === 'High') ? 'High' : 
                      prediction.healthRiskPrediction.riskIndicators.find(r => r.riskLevel === 'Medium') ? 'Medium' : 'Low';
    
    switch (riskLevel) {
      case 'High': return 'hsl(0, 70%, 50%)'; // Red
      case 'Medium': return 'hsl(var(--primary))'; // Orange
      case 'Low': return 'hsl(120, 70%, 50%)'; // Green
      default: return 'hsl(var(--primary))';
    }
  };

  return (
    <svg viewBox="0 0 100 200" className="w-48 h-96" style={{ filter: `drop-shadow(0 0 20px ${getGlowColor()})` }}>
      <defs>
        <radialGradient id="humanGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{ stopColor: getGlowColor(), stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: getGlowColor(), stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <circle cx="50" cy="25" r="15" fill={getGlowColor()} className="animate-glow" />
      <path d="M50,40 v50" stroke={getGlowColor()} strokeWidth="8" strokeLinecap="round" className="animate-glow" />
      <path d="M50,55 L20,100" stroke={getGlowColor()} strokeWidth="6" strokeLinecap="round" className="animate-glow" />
      <path d="M50,55 L80,100" stroke={getGlowColor()} strokeWidth="6" strokeLinecap="round" className="animate-glow" />
      <path d="M50,90 L25,160" stroke={getGlowColor()} strokeWidth="7" strokeLinecap="round" className="animate-glow" />
      <path d="M50,90 L75,160" stroke={getGlowColor()} strokeWidth="7" strokeLinecap="round" className="animate-glow" />
      <circle cx="50" cy="100" r="40" fill="url(#humanGlow)" />
    </svg>
  );
};

export function CenterPanel({ prediction }: { prediction: PredictionOutput | null }) {
  return (
    <div className="relative h-full min-h-[400px] lg:min-h-full flex items-center justify-center overflow-hidden rounded-lg border bg-card/50 backdrop-blur-sm p-4">
      <div className="absolute inset-0 z-0">
        {/* Placeholder for more complex particle animation */}
      </div>
      <div className="z-10 animate-float">
        <HumanBody prediction={prediction} />
      </div>
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <h2 className="text-lg font-headline font-bold text-foreground">Bio-Signal Animation</h2>
        <p className="text-xs text-muted-foreground">Visual representation of your predicted state.</p>
      </div>
    </div>
  );
}
