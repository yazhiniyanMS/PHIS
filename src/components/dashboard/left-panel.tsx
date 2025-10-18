'use client';

import { AssessmentForm } from '@/components/dashboard/assessment-form';
import type { AssessmentData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot } from 'lucide-react';

type LeftPanelProps = {
  onAssessmentSubmit: (data: AssessmentData) => void;
  isLoading: boolean;
};

export function LeftPanel({ onAssessmentSubmit, isLoading }: LeftPanelProps) {
  return (
    <Card className="bg-card/70 backdrop-blur-sm h-full">
      <CardHeader className="flex flex-row items-center gap-3">
        <Bot className="w-6 h-6 text-primary" />
        <div>
          <CardTitle className="font-headline">Simulation Sandbox</CardTitle>
          <CardDescription>Run "what-if" scenarios on your twin.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <AssessmentForm onSubmit={onAssessmentSubmit} isLoading={isLoading} />
      </CardContent>
    </Card>
  );
}
