'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { AssessmentData, PredictionOutput } from '@/lib/types';
import { getHealthPrediction, getRefinedHealthPrediction } from '@/app/actions';

import { LeftPanel } from '@/components/dashboard/left-panel';
import { CenterPanel } from '@/components/dashboard/center-panel';
import { RightPanel } from '@/components/dashboard/right-panel';

export default function DashboardClient() {
  const [prediction, setPrediction] = useState<PredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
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


  return (
    <div className="relative min-h-screen w-full">
      <div className="py-12 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <LeftPanel onAssessmentSubmit={handleAssessmentSubmit} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-5">
            <CenterPanel prediction={prediction} />
          </div>
          <div className="lg:col-span-4">
            <RightPanel 
              prediction={prediction} 
              isLoading={isLoading || isRefining} 
              onRefine={handleRefinementSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
