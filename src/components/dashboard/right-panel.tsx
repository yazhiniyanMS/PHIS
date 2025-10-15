'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, ShieldAlert, BarChart3, BrainCircuit } from 'lucide-react';
import type { PredictionOutput } from '@/lib/types';
import { EnergyChart } from './energy-chart';
import { StressMap } from './stress-map';
import { RiskAssessment } from './risk-assessment';

type RightPanelProps = {
  prediction: PredictionOutput | null;
  isLoading: boolean;
};

const LoadingState = () => (
  <div className="space-y-6">
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-40 w-full" />
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </CardContent>
    </Card>
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8 border-2 border-dashed rounded-lg">
    <BrainCircuit className="w-16 h-16 text-muted-foreground/50 mb-4" />
    <h3 className="text-xl font-headline font-semibold">BioForecast Awaits</h3>
    <p className="text-muted-foreground mt-2">
      Complete your Mind Scan on the left to generate predictions.
    </p>
  </div>
);

export function RightPanel({ prediction, isLoading }: RightPanelProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!prediction) {
    return <EmptyState />;
  }

  const { energyPrediction, stressPatternPrediction, healthRiskPrediction } = prediction;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <Card className="bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3">
          <BarChart3 className="w-6 h-6 text-primary" />
          <div>
            <CardTitle className="font-headline">Energy Forecast</CardTitle>
            <CardDescription>Predicted energy for the next 6 hours.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <EnergyChart 
            energyLevels={energyPrediction.energyLevels} 
            confidenceScore={energyPrediction.confidenceScore} 
          />
        </CardContent>
      </Card>
      
      <Card className="bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3">
          <Lightbulb className="w-6 h-6 text-accent" />
          <div>
            <CardTitle className="font-headline">Mental Stress Map</CardTitle>
            <CardDescription>Key factors and recommendations.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <StressMap 
            stressLevel={stressPatternPrediction.stressLevel}
            stressFactors={stressPatternPrediction.stressFactors}
            recommendations={stressPatternPrediction.recommendations}
          />
        </CardContent>
      </Card>
      
      <Card className="bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-destructive" />
          <div>
            <CardTitle className="font-headline">Bio-Risk Assessment</CardTitle>
            <CardDescription>Potential health risks identified.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <RiskAssessment
            riskIndicators={healthRiskPrediction.riskIndicators}
            overallAssessment={healthRiskPrediction.overallRiskAssessment}
          />
        </CardContent>
      </Card>
    </div>
  );
}
