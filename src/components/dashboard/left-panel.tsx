'use client';

import { useState } from 'react';
import { AssessmentForm } from '@/components/dashboard/assessment-form';
import type { AssessmentData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Bot, SlidersHorizontal, Zap, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';

type LeftPanelProps = {
  onAssessmentSubmit: (data: AssessmentData) => void;
  isLoading: boolean;
};

export function LeftPanel({ onAssessmentSubmit, isLoading }: LeftPanelProps) {
  const [formData, setFormData] = useState<AssessmentData>({
    mood: 'Good',
    energy: 'Medium',
    sleep: 'Okay',
    focus: 75,
    diet: 'Balanced',
    stress: 'Moderate',
    activity: 'Light',
    workloadType: 'Work',
  });

  const handleSubmit = () => {
    onAssessmentSubmit(formData);
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-3">
        <SlidersHorizontal className="w-6 h-6 text-primary" />
        <div>
          <CardTitle className="font-headline">Simulation Sandbox</CardTitle>
          <CardDescription>Adjust inputs to see their effect on your twin.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow overflow-y-auto">
        <AssessmentForm 
          onFormChange={setFormData} 
          initialData={formData}
          isLoading={isLoading} 
        />
      </CardContent>
      <CardFooter>
        <Button className="w-full font-bold" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" />
              <span>Simulating...</span>
            </>
          ) : (
            <>
              <Zap />
              <span>Run Simulation</span>
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
