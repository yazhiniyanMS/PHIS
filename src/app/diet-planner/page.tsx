'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Loader2 } from "lucide-react";
import { DietPlannerForm } from './diet-planner-form';
import type { GenerateDietPlanInput, GenerateDietPlanOutput } from '@/lib/types';
import { getDietPlan, getRefinedDietPlan } from './actions';
import { DietPlanDisplay } from './diet-plan-display';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const LoadingState = () => (
    <div className="space-y-6 mt-6">
      <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-1/4" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
);

export default function DietPlannerPage({}: {}) {
    const [dietPlan, setDietPlan] = useState<GenerateDietPlanOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);
    const { toast } = useToast();

    const handleFormSubmit = async (data: GenerateDietPlanInput) => {
        setIsLoading(true);
        setDietPlan(null);
        const result = await getDietPlan(data);
        if ('error' in result) {
            toast({
                variant: 'destructive',
                title: 'Error Generating Plan',
                description: result.error,
            });
        } else {
            setDietPlan(result);
        }
        setIsLoading(false);
    }
    
    const handleFeedback = async (feedback: 'thumbs_up' | 'thumbs_down') => {
        if (!dietPlan) return;
        setIsLoadingFeedback(true);
        
        const result = await getRefinedDietPlan({ originalPlan: dietPlan, feedback });
        
        if ('error' in result) {
            toast({
                variant: 'destructive',
                title: 'Error Refining Plan',
                description: result.error,
            });
        } else {
            setDietPlan(result);
            toast({
                title: 'Plan Updated!',
                description: "We've adjusted your diet plan based on your feedback.",
            });
        }
        setIsLoadingFeedback(false);
    };

    return (
        <main className="min-h-screen pt-16">
            <div className="py-12 container mx-auto">
                <Card className="max-w-6xl mx-auto bg-card/70 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <Utensils className="w-6 h-6 text-primary" />
                        <div>
                            <CardTitle className="font-headline">Personalized Diet Planner</CardTitle>
                            <CardDescription>Enter your details to get a culturally-aware diet plan.</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                       <DietPlannerForm onSubmit={handleFormSubmit} isLoading={isLoading} />
                    </CardContent>
                </Card>

                {(isLoading || isLoadingFeedback) && (
                    <div className="max-w-6xl mx-auto mt-8 relative">
                        {isLoadingFeedback && (
                            <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
                                <div className="flex items-center gap-2 text-lg font-semibold">
                                    <Loader2 className="w-6 h-6 animate-spin"/>
                                    <span>Adjusting Your Plan...</span>
                                </div>
                            </div>
                        )}
                        {isLoading && <LoadingState />}
                        {isLoadingFeedback && dietPlan && (
                             <div className="opacity-50">
                                <DietPlanDisplay plan={dietPlan} onFeedback={handleFeedback} isLoadingFeedback={isLoadingFeedback} />
                            </div>
                        )}
                    </div>
                )}

                {!isLoading && !isLoadingFeedback && dietPlan && (
                    <div className="max-w-6xl mx-auto mt-8 animate-in fade-in-50 duration-500">
                        <DietPlanDisplay plan={dietPlan} onFeedback={handleFeedback} isLoadingFeedback={isLoadingFeedback} />
                    </div>
                )}
            </div>
        </main>
    );
}
