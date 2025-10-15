'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { AssessmentData, PredictionOutput } from '@/lib/types';
import { getHealthPrediction } from '@/app/actions';

import { Header } from '@/components/layout/header';
import { LeftPanel } from '@/components/dashboard/left-panel';
import { CenterPanel } from '@/components/dashboard/center-panel';
import { RightPanel } from '@/components/dashboard/right-panel';
import { StartScreen } from './start-screen';

export default function DashboardClient() {
  const [prediction, setPrediction] = useState<PredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const { toast } = useToast();

  const handleAssessmentSubmit = async (data: AssessmentData) => {
    setIsLoading(true);
    setAssessmentData(data);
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

  const handleStart = () => {
    setIsStarted(true);
  };

  if (!isStarted) {
    return <StartScreen onStart={handleStart} />;
  }

  return (
    <div className="relative min-h-screen w-full">
      <Header prediction={prediction} assessmentData={assessmentData} />
      <div className="pt-24 pb-12 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <LeftPanel onAssessmentSubmit={handleAssessmentSubmit} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-5">
            <CenterPanel prediction={prediction} />
          </div>
          <div className="lg:col-span-4">
            <RightPanel prediction={prediction} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
