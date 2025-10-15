'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type Risk = {
  riskType: string;
  riskLevel: string;
  recommendation: string;
};

type RiskAssessmentProps = {
  riskIndicators: Risk[];
  overallAssessment: string;
};

const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
        case 'high': return 'bg-destructive text-destructive-foreground';
        case 'medium': return 'bg-primary text-primary-foreground';
        case 'low': return 'bg-green-500 text-white';
        default: return 'bg-muted';
    }
}

export function RiskAssessment({ riskIndicators, overallAssessment }: RiskAssessmentProps) {
  return (
    <div className="space-y-4 text-sm">
      <div className="p-3 bg-muted/50 rounded-lg">
        <p className="font-semibold italic">"{overallAssessment}"</p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Identified Risk Indicators:</h4>
        <div className="space-y-3">
          {riskIndicators.length > 0 ? riskIndicators.map((risk, index) => (
            <div key={index} className="p-3 border rounded-md">
                <div className="flex justify-between items-center mb-1">
                    <h5 className="font-semibold">{risk.riskType}</h5>
                    <Badge className={cn(getRiskColor(risk.riskLevel))}>{risk.riskLevel}</Badge>
                </div>
                <p className="text-muted-foreground">{risk.recommendation}</p>
            </div>
          )) : (
            <p className="text-muted-foreground text-xs">No significant risks detected. Keep up the healthy habits!</p>
          )}
        </div>
      </div>
    </div>
  );
}
