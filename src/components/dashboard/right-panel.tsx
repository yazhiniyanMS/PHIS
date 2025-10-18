'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, ShieldAlert, BarChart3, BrainCircuit, MessageSquare, Loader2 } from 'lucide-react';
import type { PredictionOutput } from '@/lib/types';
import { EnergyChart } from './energy-chart';
import { StressMap } from './stress-map';
import { RiskAssessment } from './risk-assessment';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Separator } from '../ui/separator';

type RightPanelProps = {
  prediction: PredictionOutput | null;
  isLoading: boolean;
  onRefine: (feedback: string) => void;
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
  <div className="flex flex-col items-center justify-center h-full text-center p-8 border-2 border-dashed rounded-lg bg-card/50 backdrop-blur-sm">
    <BrainCircuit className="w-16 h-16 text-muted-foreground/50 mb-4" />
    <h3 className="text-xl font-headline font-semibold">AI Simulation Engine</h3>
    <p className="text-muted-foreground mt-2">
      Your twin's foresight engine is offline. Complete the Mind Scan on the left to generate predictions and simulate future states.
    </p>
  </div>
);

const RefinementZone = ({ onRefine, isLoading }: { onRefine: (feedback: string) => void, isLoading: boolean }) => {
    const [feedback, setFeedback] = useState('');
    const [isWriting, setIsWriting] = useState(false);

    if (!isWriting) {
        return (
            <Button variant="outline" className="w-full" onClick={() => setIsWriting(true)}>
                <MessageSquare className="mr-2" />
                Refine Predictions
            </Button>
        )
    }

    const handleSubmit = () => {
        if (!feedback.trim()) return;
        onRefine(feedback);
        setFeedback('');
        setIsWriting(false);
    }
    
    return (
        <div className="space-y-3 p-4 border rounded-lg bg-muted/20">
            <h4 className="font-semibold text-sm">Provide Feedback</h4>
            <Textarea 
                placeholder="e.g., 'The energy forecast was too high, I felt more tired.' or 'The stress factors were accurate.'"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                disabled={isLoading}
            />
            <div className="flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => setIsWriting(false)} disabled={isLoading}>Cancel</Button>
                <Button size="sm" onClick={handleSubmit} disabled={isLoading || !feedback.trim()}>
                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : null}
                    Update Twin Memory
                </Button>
            </div>
        </div>
    );
};

export function RightPanel({ prediction, isLoading, onRefine }: RightPanelProps) {
  if (isLoading && !prediction) {
    return <LoadingState />;
  }

  if (!prediction) {
    return <EmptyState />;
  }

  const { energyPrediction, stressPatternPrediction, healthRiskPrediction } = prediction;

  return (
    <div className="relative">
      {isLoading && prediction && (
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
            <div className="flex items-center gap-2 text-lg font-semibold">
                <Loader2 className="w-6 h-6 animate-spin"/>
                <span>Evolving Memory...</span>
            </div>
        </div>
      )}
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

        <Separator />

        <Card className="bg-card/70 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="font-headline">Dynamic Learning</CardTitle>
                <CardDescription>Help your AI Twin learn. If the predictions feel off, provide feedback to refine its model.</CardDescription>
            </CardHeader>
            <CardContent>
                <RefinementZone onRefine={onRefine} isLoading={isLoading} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
