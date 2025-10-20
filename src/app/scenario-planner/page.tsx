'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Zap, Wand2, AlertTriangle, ArrowRight, BrainCircuit } from 'lucide-react';
import { getWhatIfSimulation } from './actions';
import { RunWhatIfSimulationOutput, PredictionOutput } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { StressMap } from '@/components/dashboard/stress-map';
import { Skeleton } from '@/components/ui/skeleton';

const SimulationResultDisplay = ({ result }: { result: RunWhatIfSimulationOutput }) => {
    return (
        <Card className="mt-8 animate-in fade-in-50">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Simulation Outcome</CardTitle>
                <CardDescription>Predicted impact of your scenario.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h4 className="font-semibold mb-2">Most Likely Outcome</h4>
                    <p className="text-sm p-4 bg-muted/50 rounded-lg italic">{result.outcomeSummary}</p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="text-base font-semibold">Energy Forecast</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <EnergyChart energyLevels={result.predictedState.energyPrediction.energyLevels} confidenceScore={result.predictedState.energyPrediction.confidenceScore} />
                        </CardContent>
                    </Card>
                     <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="text-base font-semibold">Stress Map</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <StressMap {...result.predictedState.stressPatternPrediction} />
                        </CardContent>
                    </Card>
                     <Card className="md:col-span-1">
                        <CardHeader>
                           <CardTitle className="text-base font-semibold">Bio-Risk Assessment</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RiskAssessment {...result.predictedState.healthRiskPrediction} />
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>
    );
};

const LoadingState = () => (
     <Card className="mt-8">
        <CardHeader>
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <Skeleton className="h-5 w-1/4 mb-2" />
                <Skeleton className="h-16 w-full" />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </div>
        </CardContent>
    </Card>
);

export default function ScenarioPlannerPage() {
    const [scenario, setScenario] = useState('');
    const [timeframe, setTimeframe] = useState('24');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<RunWhatIfSimulationOutput | null>(null);
    const { toast } = useToast();

    const handleRunSimulation = async () => {
        if (!scenario) {
            toast({
                variant: 'destructive',
                title: 'Scenario Missing',
                description: 'Please describe the scenario you want to simulate.',
            });
            return;
        }

        let latestPrediction: PredictionOutput | null = null;
        try {
            const history = JSON.parse(localStorage.getItem('healthHistory') || '{}');
            const latestDate = Object.keys(history).sort().pop();
            if (latestDate) {
                latestPrediction = history[latestDate].prediction;
            }
        } catch (error) {
            console.error("Could not get latest prediction from localStorage", error);
        }

        if (!latestPrediction) {
            toast({
                variant: 'destructive',
                title: 'No Baseline Data',
                description: 'Please run at least one simulation on the AI Twin page first.',
            });
            return;
        }
        
        setIsLoading(true);
        setResult(null);

        const apiResult = await getWhatIfSimulation({
            scenario,
            timeframe: parseInt(timeframe, 10),
            currentState: latestPrediction
        });

        if ('error' in apiResult) {
            toast({
                variant: 'destructive',
                title: 'Simulation Error',
                description: apiResult.error,
            });
        } else {
            setResult(apiResult);
        }
        setIsLoading(false);
    }

    return (
        <main className="min-h-screen pt-16">
            <div className="container mx-auto py-12">
                <Card className="max-w-4xl mx-auto bg-card/70 backdrop-blur-sm">
                     <CardHeader>
                        <div className="flex items-center gap-3">
                           <Wand2 className="w-8 h-8 text-primary" />
                           <div>
                                <CardTitle className="font-headline text-2xl">Scenario Planner</CardTitle>
                                <CardDescription>Use the "What-If" tool to see how future actions might affect your Digital Twin.</CardDescription>
                           </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <Label htmlFor="scenario-input">What if I...</Label>
                            <Input 
                                id="scenario-input"
                                placeholder="e.g., 'get only 4 hours of sleep tonight' or 'go for a 5km run tomorrow morning'"
                                value={scenario}
                                onChange={(e) => setScenario(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                         <div className="max-w-xs">
                            <Label htmlFor="timeframe-select">...over the next...</Label>
                            <Select 
                                value={timeframe} 
                                onValueChange={setTimeframe}
                                disabled={isLoading}
                            >
                                <SelectTrigger id="timeframe-select">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="12">12 Hours</SelectItem>
                                    <SelectItem value="24">24 Hours</SelectItem>
                                    <SelectItem value="48">48 Hours</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button onClick={handleRunSimulation} disabled={isLoading} className="font-bold">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                            Simulate Future
                        </Button>
                        <div className="text-xs text-muted-foreground flex items-center gap-2 pt-2">
                           <AlertTriangle className="w-4 h-4" />
                           <span>This is a predictive tool, not a medical diagnosis. Results are based on AI simulations.</span>
                        </div>
                    </CardContent>
                </Card>

                {isLoading && <LoadingState />}
                {result && <SimulationResultDisplay result={result} />}
                {!isLoading && !result && (
                    <Card className="mt-8 border-dashed flex flex-col items-center justify-center p-12 text-center">
                        <BrainCircuit className="w-16 h-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-xl font-headline font-semibold">Awaiting Simulation</h3>
                        <p className="text-muted-foreground mt-2">
                            Define a scenario above and run the simulation to see the potential future state of your twin.
                        </p>
                    </Card>
                )}
            </div>
        </main>
    );
}
