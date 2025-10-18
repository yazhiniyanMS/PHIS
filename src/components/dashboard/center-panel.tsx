'use client';

import { cn } from '@/lib/utils';
import type { PredictionOutput } from '@/lib/types';
import { motion } from 'framer-motion';

const HumanBody = ({ prediction }: { prediction: PredictionOutput | null }) => {
  const getGlowColorAndRisk = () => {
    if (!prediction || !prediction.healthRiskPrediction.riskIndicators) {
      return { color: 'hsl(var(--primary))', level: 'Low' };
    }
    const highRisk = prediction.healthRiskPrediction.riskIndicators.find(r => r.riskLevel === 'High');
    const mediumRisk = prediction.healthRiskPrediction.riskIndicators.find(r => r.riskLevel === 'Moderate');

    if (highRisk) return { color: 'hsl(0, 70%, 50%)', level: 'High' };
    if (mediumRisk) return { color: 'hsl(var(--primary))', level: 'Medium' };
    return { color: 'hsl(120, 70%, 50%)', level: 'Low' };
  };

  const { color: glowColor, level: riskLevel } = getGlowColorAndRisk();
  
  const pulseVariants = {
    high: { scale: [1, 1.05, 1], transition: { duration: 1, repeat: Infinity } },
    medium: { scale: [1, 1.02, 1], transition: { duration: 1.5, repeat: Infinity } },
    low: { scale: 1, transition: { duration: 2, repeat: Infinity } },
  };

  return (
    <motion.svg 
      viewBox="0 0 100 200" 
      className="w-48 h-96" 
      style={{ filter: `drop-shadow(0 0 20px ${glowColor})` }}
      animate={riskLevel.toLowerCase()}
      variants={pulseVariants}
    >
      <defs>
        <radialGradient id="humanGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{ stopColor: glowColor, stopOpacity: 0.7 }} />
          <stop offset="100%" style={{ stopColor: glowColor, stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <g>
        <motion.circle 
          cx="50" cy="25" r="15" fill={glowColor}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.path 
          d="M50,40 v50" stroke={glowColor} strokeWidth="8" strokeLinecap="round"
           animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
        <motion.path 
          d="M50,55 L20,100" stroke={glowColor} strokeWidth="6" strokeLinecap="round"
           animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <motion.path 
          d="M50,55 L80,100" stroke={glowColor} strokeWidth="6" strokeLinecap="round"
           animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        />
        <motion.path 
          d="M50,90 L25,160" stroke={glowColor} strokeWidth="7" strokeLinecap="round"
           animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
        <motion.path 
          d="M50,90 L75,160" stroke={glowColor} strokeWidth="7" strokeLinecap="round"
           animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <circle cx="50" cy="100" r="40" fill="url(#humanGlow)" />
      </g>
    </motion.svg>
  );
};

export function CenterPanel({ prediction }: { prediction: PredictionOutput | null }) {
  return (
    <div className="relative h-full min-h-[400px] lg:min-h-full flex items-center justify-center overflow-hidden rounded-lg border bg-card/50 backdrop-blur-sm p-4">
      <div className="absolute inset-0 z-0 bg-grid-pattern"></div>
      <div className="z-10">
        <HumanBody prediction={prediction} />
      </div>
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <h2 className="text-lg font-headline font-bold text-foreground">Digital Twin State</h2>
        <p className="text-xs text-muted-foreground">Live visualization of your twin's biological status.</p>
      </div>
    </div>
  );
}

// Add this CSS for the grid pattern to globals.css if it's not there
// This is a placeholder, as I can't edit globals.css directly here.
// In your globals.css:
// @tailwind utilities {
//   .bg-grid-pattern {
//     background-image:
//       linear-gradient(to right, hsl(var(--border) / 0.4) 1px, transparent 1px),
//       linear-gradient(to bottom, hsl(var(--border) / 0.4) 1px, transparent 1px);
//     background-size: 20px 20px;
//   }
// }