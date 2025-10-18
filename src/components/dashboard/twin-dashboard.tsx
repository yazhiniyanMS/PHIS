'use client';

import { useState } from 'react';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertTriangle, BarChart, Brain, Droplet, Flame, Heart, Target, TrendingUp, Bed, Dumbbell, Minus, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Slider } from '../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const MetricCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <Card className="bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);

const PredictionBar = () => (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
        <CardHeader>
            <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <CardTitle>Prediction Bar</CardTitle>
            </div>
            <CardDescription>Future state simulation based on current data.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-4">
                <span className="text-sm">Now</span>
                <Progress value={33} className="flex-1" />
                <div className="flex flex-col items-center">
                    <p className="text-sm font-bold text-destructive">Fatigue</p>
                    <p className="text-xs text-muted-foreground">in 4 hours</p>
                </div>
            </div>
        </CardContent>
    </Card>
);


export default function TwinDashboard() {
  const [energy, setEnergy] = useState(82);
  const [sleep, setSleep] = useState('Good');
  const [activity, setActivity] = useState('Moderate');
  const [hydration, setHydration] = useState(6);
  const [nutrition, setNutrition] = useState('');


  const getStressLevel = () => {
    if (sleep === 'Poor' || activity === 'Sedentary') return 'High';
    if (sleep === 'Okay' && activity === 'Moderate') return 'Medium';
    return 'Low';
  }

  return (
    <main className="min-h-screen pt-16">
        <div className="container mx-auto py-12">
            <header className="mb-8">
                <h1 className="text-3xl font-headline font-bold">Welcome, User</h1>
                <p className="text-muted-foreground">This is your real-time health mirror. Adjust the inputs to see how they affect your twin.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:col-span-3 gap-6">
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
                                    <SelectItem value="Moderate">Moderate</SelectItem>
                                    <SelectItem value="Active">Active</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </MetricCard>

                <MetricCard icon={<Brain className="w-4 h-4 text-muted-foreground" />} title="Cognitive Load">
                    <div className="text-2xl font-bold">Optimal</div>
                    <p className="text-xs text-muted-foreground">Simulated mental fatigue</p>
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

                <MetricCard icon={<BarChart className="w-4 h-4 text-muted-foreground" />} title="Activity Goal">
                    <div className="text-2xl font-bold">65%</div>
                    <p className="text-xs text-muted-foreground">Goal: Stay Healthy</p>
                </MetricCard>

                <PredictionBar />
            </div>
        </div>
    </main>
  );
}

const DashboardLoadingSkeleton = () => (
    <div className="container mx-auto py-24 animate-pulse">
        <Skeleton className="h-10 w-1/3 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
                <Card key={i}>
                    <CardHeader><Skeleton className="h-5 w-3/4" /></CardHeader>
                    <CardContent>
                        <Skeleton className="h-8 w-1/2 mb-2" />
                        <Skeleton className="h-4 w-full" />
                    </CardContent>
                </Card>
            ))}
            <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                 <CardHeader><Skeleton className="h-5 w-1/4" /></CardHeader>
                 <CardContent><Skeleton className="h-10 w-full" /></CardContent>
            </Card>
        </div>
    </div>
);

const DashboardError = ({ error }: { error: Error }) => (
    <div className="container mx-auto py-24">
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error Loading Dashboard</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
        </Alert>
    </div>
);
