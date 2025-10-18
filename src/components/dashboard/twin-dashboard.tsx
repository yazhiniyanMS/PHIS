'use client';

import { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertTriangle, BarChart, Brain, Droplet, Flame, Heart, Target, TrendingUp, Bed, Dumbbell, Minus, Plus, Bot, Loader2, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Slider } from '../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { getHealthPrediction } from '@/app/actions';
import type { PredictionOutput, AssessmentData } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '../ui/separator';

const MetricCard = ({ icon, title, children, className }: { icon: React.ReactNode, title: string, children: React.ReactNode, className?: string }) => (
    <Card className={`bg-card/70 backdrop-blur-sm ${className}`}>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);

const PredictionBar = ({ prediction }: { prediction: PredictionOutput | null }) => {
    if (!prediction) {
        return (
            <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-muted-foreground" />
                        <CardTitle>Prediction Engine Offline</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center text-center text-sm text-muted-foreground h-16">
                        <p>Adjust inputs to generate predictive insights.</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    const { energyPrediction, healthRiskPrediction, stressPatternPrediction } = prediction;
    const fatigueRisk = healthRiskPrediction.riskIndicators.find(r => r.riskType.toLowerCase().includes('burnout') || r.riskType.toLowerCase().includes('fatigue'));
    const highStress = stressPatternPrediction.stressLevel === 'High';
    const energyDropIndex = energyPrediction.energyLevels.findIndex((e, i) => i > 0 && e < energyPrediction.energyLevels[i-1]);


    return (
        <Card className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-primary/10 to-accent/10">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent" />
                    <CardTitle>Predictive Insights</CardTitle>
                </div>
                <CardDescription>Your twin's forecast based on the latest simulation.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="p-3 bg-background/50 rounded-lg">
                    <p className="font-semibold text-destructive">Predicted Fatigue</p>
                    <p className="text-muted-foreground">{energyDropIndex !== -1 ? `Energy drop expected in ~${energyDropIndex + 1} hours` : 'Energy stable for now'}</p>
                </div>
                 <div className="p-3 bg-background/50 rounded-lg">
                    <p className="font-semibold text-green-400">Energy Recovery</p>
                    <p className="text-muted-foreground">{stressPatternPrediction.recommendations.find(r => r.toLowerCase().includes('sleep')) || 'Sleep is key to recharge'}</p>
                </div>
                 <div className="p-3 bg-background/50 rounded-lg">
                    <p className="font-semibold text-primary">Stress Impact</p>
                    <p className="text-muted-foreground">{highStress ? 'High stress may impact focus' : 'Stress levels appear manageable'}</p>
                </div>
                <div className="p-3 bg-background/50 rounded-lg">
                    <p className="font-semibold">Top Recommendation</p>
                    <p className="text-muted-foreground line-clamp-1">{healthRiskPrediction.riskIndicators[0]?.recommendation || stressPatternPrediction.recommendations[0] || 'Stay hydrated'}</p>
                </div>
            </CardContent>
        </Card>
    );
};


export default function TwinDashboard() {
  const [energy, setEnergy] = useState(82);
  const [sleep, setSleep] = useState('Good');
  const [activity, setActivity] = useState('Moderate');
  const [hydration, setHydration] = useState(6);
  const [nutrition, setNutrition] = useState('Salad');
  const [focus, setFocus] = useState(75);
  const [mood, setMood] = useState('Good');
  const [workload, setWorkload] = useState('Work');
  const [stress, setStress] = useState('Low');

  const [prediction, setPrediction] = useState<PredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getStressLevel = () => {
    if (sleep === 'Poor' || activity === 'Sedentary') return 'High';
    if (sleep === 'Okay' && (activity === 'Moderate' || activity === 'Light')) return 'Medium';
    return 'Low';
  }

  // Effect to run simulation whenever an input changes
  useEffect(() => {
    const runSimulation = async () => {
        setIsLoading(true);
        const assessmentData: AssessmentData = {
            mood,
            energy: String(energy),
            sleep,
            focus,
            diet: nutrition,
            stress: getStressLevel(),
            activity,
            workloadType: workload,
        };
        
        const result = await getHealthPrediction(assessmentData);
        
        if ('error' in result) {
          toast({
            variant: 'destructive',
            title: 'Prediction Error',
            description: result.error,
          });
          // Keep old prediction if new one fails
        } else {
          setPrediction(result);
        }

        setIsLoading(false);
    };

    // Debounce the simulation run
    const handler = setTimeout(() => {
        runSimulation();
    }, 500); // 500ms delay

    return () => {
        clearTimeout(handler);
    };
  }, [energy, sleep, activity, hydration, nutrition, focus, mood, workload, toast]);


  return (
    <main className="min-h-screen pt-16">
        <div className="container mx-auto py-12">
            <header className="mb-8">
                <h1 className="text-3xl font-headline font-bold">Welcome, User</h1>
                <p className="text-muted-foreground">This is your real-time health mirror. Adjust the inputs to see how they affect your twin.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <MetricCard icon={<Flame className="w-4 h-4 text-muted-foreground" />} title="Energy Status">
                    <div className="text-2xl font-bold">{energy}%</div>
                    <p className="text-xs text-muted-foreground">Current vitality level</p>
                    <Slider value={[energy]} onValueChange={(val) => setEnergy(val[0])} className="mt-4" />
                </MetricCard>

                <MetricCard icon={<Heart className="w-4 h-4 text-muted-foreground" />} title="Heart / Stress">
                    <div className="text-2xl font-bold">{getStressLevel()}</div>
                     <div className="grid grid-cols-2 gap-4 mt-2">
                        <div>
                            <label className="text-xs text-muted-foreground">Sleep</label>
                            <Select value={sleep} onValueChange={setSleep}>
                                <SelectTrigger className="h-8">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Good">Good</SelectItem>
                                    <SelectItem value="Okay">Okay</SelectItem>
                                    <SelectItem value="Poor">Poor</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs text-muted-foreground">Activity</label>
                             <Select value={activity} onValueChange={setActivity}>
                                <SelectTrigger className="h-8">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Sedentary">Sedentary</SelectItem>
                                    <SelectItem value="Light">Light</SelectItem>
                                    <SelectItem value="Moderate">Moderate</SelectItem>
                                    <SelectItem value="Vigorous">Vigorous</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </MetricCard>

                <MetricCard icon={<Brain className="w-4 h-4 text-muted-foreground" />} title="Cognitive Load">
                    <div className="text-2xl font-bold">{focus}%</div>
                    <p className="text-xs text-muted-foreground">Simulated mental focus</p>
                     <Slider value={[focus]} onValueChange={(val) => setFocus(val[0])} className="mt-4" />
                </MetricCard>

                <MetricCard icon={<Droplet className="w-4 h-4 text-muted-foreground" />} title="Hydration">
                     <div className="text-2xl font-bold">{hydration}/8 glasses</div>
                     <p className="text-xs text-muted-foreground">AI recommends {Math.max(0, 8 - hydration)} more</p>
                     <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="icon" onClick={() => setHydration(h => Math.max(0, h - 1))}>
                            <Minus className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => setHydration(h => Math.min(20, h + 1))}>
                            <Plus className="w-4 h-4" />
                        </Button>
                     </div>
                </MetricCard>

                <MetricCard icon={<Target className="w-4 h-4 text-muted-foreground" />} title="Nutrition">
                    <div className="text-2xl font-bold">B+</div>
                     <p className="text-xs text-muted-foreground">Based on your dietary log</p>
                    <Input 
                        placeholder="e.g., 'Chicken salad'" 
                        value={nutrition}
                        onChange={(e) => setNutrition(e.target.value)}
                        className="mt-4 h-8" 
                    />
                </MetricCard>

                <div className="col-span-1 md:col-span-2 lg:col-span-1 relative">
                    <Card className="h-full flex flex-col justify-center items-center">
                        <CardContent className="p-6 text-center">
                            <div className="relative">
                               <div className="absolute inset-0 flex items-center justify-center">
                                    {isLoading && <Loader2 className="w-12 h-12 text-primary animate-spin" />}
                               </div>
                               <Bot className={`w-24 h-24 text-muted-foreground transition-opacity ${isLoading ? 'opacity-20' : 'opacity-100'}`} />
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">AI Simulation Status</p>
                            <p className="font-semibold">{isLoading ? 'Recalibrating...' : 'Online'}</p>
                        </CardContent>
                    </Card>
                </div>
                
                <Separator className="col-span-1 md:col-span-2 lg:col-span-3" />

                <PredictionBar prediction={prediction} />
            </div>
        </div>
    </main>
  );
}
