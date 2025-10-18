'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { AssessmentData, PredictionOutput } from '@/lib/types';
import { getHealthPrediction, getRefinedHealthPrediction } from '@/app/actions';

import { LeftPanel } from '@/components/dashboard/left-panel';
import { CenterPanel } from '@/components/dashboard/center-panel';
import { RightPanel } from '@/components/dashboard/right-panel';
import { StartScreen } from './start-screen';

export default function DashboardClient() {
  const [prediction, setPrediction] = useState<PredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const { toast } = useToast();

  const handleAssessmentSubmit = async (data: AssessmentData) => {
    setIsLoading(true);
    setPrediction(null);

    const result = await getHealthPrediction(data);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Prediction Error',
        description: result.error,
      });
      setPrediction(null);
    } else {
      setPrediction(result);
    }
    setIsLoading(false);
  };
  
  const handleRefinementSubmit = async (feedback: string) => {
    if (!prediction) return;
    setIsRefining(true);

    const result = await getRefinedHealthPrediction({ originalPrediction: prediction, feedback });

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Refinement Error',
        description: result.error,
      });
    } else {
      setPrediction(result);
       toast({
        title: 'Twin Memory Updated',
        description: "The AI twin has adjusted its predictions based on your feedback.",
      });
    }
    setIsRefining(false);
  };

  if (!hasStarted) {
    return <StartScreen onStart={() => setHasStarted(true)} />;
  }


  return (
    <div className="relative min-h-screen w-full pt-16">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[80vh]">
          <div className="lg:col-span-1 h-full">
            <LeftPanel onAssessmentSubmit={handleAssessmentSubmit} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-1 h-full">
             <CenterPanel prediction={prediction} />
          </div>
          <div className="lg:col-span-1 h-full overflow-y-auto">
            <RightPanel prediction={prediction} isLoading={isRefining} onRefine={handleRefinementSubmit} />
          </div>
        </div>
      </div>
    </div>
  );
}
