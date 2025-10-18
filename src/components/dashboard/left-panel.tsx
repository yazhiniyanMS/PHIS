'use client';

import { useState, useEffect } from 'react';
import { AssessmentForm } from '@/components/dashboard/assessment-form';
import type { AssessmentData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, SlidersHorizontal } from 'lucide-react';

type LeftPanelProps = {
  onAssessmentSubmit: (data: AssessmentData) => void;
  isLoading: boolean;
};

export function LeftPanel({ onAssessmentSubmit, isLoading }: LeftPanelProps) {
  // Local state to manage form data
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
  
  // Debounce effect
  useEffect(() => {
    const handler = setTimeout(() => {
      onAssessmentSubmit(formData);
    }, 500); // 500ms delay

    return () => {
      clearTimeout(handler);
    };
  }, [formData, onAssessmentSubmit]);

  return (
    <Card className="bg-card/70 backdrop-blur-sm h-full overflow-y-auto">
      <CardHeader className="flex flex-row items-center gap-3">
        <SlidersHorizontal className="w-6 h-6 text-primary" />
        <div>
          <CardTitle className="font-headline">Simulation Sandbox</CardTitle>
          <CardDescription>Adjust inputs to see their effect on your twin.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <AssessmentForm 
          onFormChange={setFormData} 
          initialData={formData}
          isLoading={isLoading} 
        />
      </CardContent>
    </Card>
  );
}
