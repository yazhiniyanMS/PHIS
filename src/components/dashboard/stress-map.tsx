'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type StressMapProps = {
  stressLevel: string;
  stressFactors: string[];
  recommendations: string[];
};

export function StressMap({ stressLevel, stressFactors, recommendations }: StressMapProps) {
    const getStressColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'high': return 'bg-destructive/80 text-destructive-foreground';
            case 'medium': return 'bg-primary/80 text-primary-foreground';
            case 'low': return 'bg-green-500/80 text-white';
            default: return 'bg-muted';
        }
    }

  return (
    <div className="space-y-4 text-sm">
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground">Overall Stress Level</span>
        <Badge className={cn("text-base", getStressColor(stressLevel))}>{stressLevel}</Badge>
      </div>
      
      <div>
        <h4 className="font-semibold mb-2">Contributing Factors:</h4>
        <div className="flex flex-wrap gap-2">
            {stressFactors.length > 0 ? stressFactors.map((factor, index) => (
                <Badge key={index} variant="secondary">{factor}</Badge>
            )) : <p className="text-muted-foreground text-xs">No significant factors identified.</p>}
        </div>
      </div>
      
      <div>
        <h4 className="font-semibold mb-2">Recommendations:</h4>
        <ul className="space-y-2">
            {recommendations.length > 0 ? recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                    <span>{rec}</span>
                </li>
            )) : <p className="text-muted-foreground text-xs">You're doing great! Keep it up.</p>}
        </ul>
      </div>
    </div>
  );
}
