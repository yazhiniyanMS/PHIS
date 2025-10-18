'use client';

import { useDoc, useUser } from '@/firebase';
import { doc, FirestoreError } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertTriangle, BarChart, Brain, Droplet, Flame, Heart, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';

const MetricCard = ({ icon, title, value, description }: { icon: React.ReactNode, title: string, value: string, description: string }) => (
    <Card className="bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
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
  const { user } = useUser();
  const firestore = useFirestore();
  const userDocRef = user ? doc(firestore, 'users', user.uid) : null;
  const { data: userProfile, isLoading, error } = useDoc(userDocRef);

  if (isLoading) {
    return <DashboardLoadingSkeleton />;
  }

  if (error) {
    return <DashboardError error={error} />;
  }
  
  if (!userProfile) {
    return (
        <div className="container mx-auto py-24">
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Profile Not Found</AlertTitle>
                <AlertDescription>We couldn&apos;t find a digital twin profile for your account.</AlertDescription>
            </Alert>
        </div>
    )
  }

  return (
    <main className="min-h-screen pt-16">
        <div className="container mx-auto py-12">
            <header className="mb-8">
                <h1 className="text-3xl font-headline font-bold">Welcome, {userProfile.name}</h1>
                <p className="text-muted-foreground">This is your real-time health mirror.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <MetricCard icon={<Flame className="w-4 h-4 text-muted-foreground" />} title="Energy Status" value="82%" description="Current vitality level" />
                <MetricCard icon={<Heart className="w-4 h-4 text-muted-foreground" />} title="Heart / Stress" value="Low" description="Based on sleep & activity" />
                <MetricCard icon={<Brain className="w-4 h-4 text-muted-foreground" />} title="Cognitive Load" value="Optimal" description="Simulated mental fatigue" />
                <MetricCard icon={<Droplet className="w-4 h-4 text-muted-foreground" />} title="Hydration" value="6/8 glasses" description="AI recommends 2 more" />
                <MetricCard icon={<Target className="w-4 h-4 text-muted-foreground" />} title="Nutrition Score" value="B+" description="Based on your dietary log" />
                <MetricCard icon={<BarChart className="w-4 h-4 text-muted-foreground" />} title="Activity Goal" value="65%" description={`Goal: ${userProfile.goals}`} />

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

const DashboardError = ({ error }: { error: FirestoreError | Error }) => (
    <div className="container mx-auto py-24">
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error Loading Dashboard</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
        </Alert>
    </div>
);
