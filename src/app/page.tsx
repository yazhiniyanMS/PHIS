
'use client';

import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { AssessmentData, FullPredictionOutput } from '@/lib/types';
import { getHealthPrediction, getRefinedHealthPrediction } from '@/app/actions';

import { LeftPanel } from '@/components/dashboard/left-panel';
import { CenterPanel } from '@/components/dashboard/center-panel';
import { RightPanel } from '@/components/dashboard/right-panel';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [prediction, setPrediction] = useState<FullPredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  // Redirect to home if twin isn't configured.
  useEffect(() => {
    try {
      if (!localStorage.getItem('twinConfig')) {
        router.replace('/home');
      }
    } catch (e) {
      console.error("Failed to access localStorage", e);
      // If localStorage is not available, we can't check, so maybe we stay.
      // Or we could redirect to an error page or the home page as a fallback.
      router.replace('/home');
    }
  }, [router]);

  const handleAssessmentSubmit = useCallback(async (data: AssessmentData) => {
    if (isLoading) return;
    
    setIsLoading(true);

    const result = await getHealthPrediction(data);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Prediction Error',
        description: result.error,
      });
    } else {
      setPrediction(result);
      try {
        const today = new Date().toISOString().split('T')[0];
        const history = JSON.parse(localStorage.getItem('healthHistory') || '{}');
        history[today] = { assessment: data, prediction: result };
        localStorage.setItem('healthHistory', JSON.stringify(history));
         toast({
          title: 'Simulation Saved',
          description: `Today's health snapshot has been saved to your timeline.`,
        });
      } catch (e) {
        console.error("Failed to save to localStorage", e);
      }
    }
    setIsLoading(false);
  }, [isLoading, toast]);
  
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
      <main className="min-h-screen pt-16">
        <div className="container mx-auto py-12">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:h-[80vh]">
            <div className="lg:col-span-1 h-full">
              <LeftPanel onAssessmentSubmit={handleAssessmentSubmit} isLoading={isLoading} />
            </div>
            <div className="lg:col-span-2 h-full">
                <CenterPanel prediction={prediction} />
            </div>
            <div className="lg:col-span-1 h-full overflow-y-auto">
              <RightPanel prediction={prediction} isLoading={isRefining} onRefine={handleRefinementSubmit} />
            </div>
            </div>
        </div>
    </main>
  );
}
