'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Brain, Droplet, Flame, LineChart, TrendingUp, Zap } from 'lucide-react';
import { LineChart as RechartsLineChart, BarChart as RechartsBarChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const generateChartData = (config: any | null) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // --- Energy Data ---
    const activityMultiplier = config?.activityLevel === 'Active' ? 1.2 : (config?.activityLevel === 'Sedentary' ? 0.8 : 1);
    const baseEnergy = [65, 72, 80, 75, 68, 85, 90];
    const energyData = days.map((day, i) => {
        const actual = Math.min(100, Math.round(baseEnergy[i] * activityMultiplier));
        return {
            name: day,
            energy: actual,
            predicted: Math.min(100, actual + 5),
        };
    });

    // --- Water Data ---
    const hydrationTarget = config?.hydrationTarget || 8;
    const waterData = days.map(day => ({
        name: day,
        intake: Math.max(1, hydrationTarget + Math.round((Math.random() - 0.5) * 4)),
    }));

    return { energyData, waterData };
}

const chartConfig = {
    energy: { label: "Actual Energy", color: "hsl(var(--chart-1))" },
    predicted: { label: "Predicted Energy", color: "hsl(var(--chart-2))" },
    intake: { label: "Water Intake (glasses)", color: "hsl(var(--chart-3))" },
};

export default function AnalyticsPage() {
    const [chartData, setChartData] = useState({ energyData: [], waterData: [] });

    useEffect(() => {
        try {
            const savedConfig = localStorage.getItem('twinConfig');
            const config = savedConfig ? JSON.parse(savedConfig) : null;
            setChartData(generateChartData(config));
        } catch (error) {
            console.error("Failed to parse twin config or generate chart data", error);
            setChartData(generateChartData(null)); // Fallback to default
        }
    }, []);

    return (
        <main className="min-h-screen pt-16">
            <div className="container mx-auto py-12">
                <header className="mb-8">
                    <h1 className="text-3xl font-headline font-bold">Health Timeline</h1>
                    <p className="text-muted-foreground">Visualize your past, present, and future health trends based on your twin's settings.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="col-span-1 lg:col-span-2">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <LineChart className="w-5 h-5 text-primary" />
                                <CardTitle>Energy vs. Time (Simulated Past 7 Days)</CardTitle>
                            </div>
                            <CardDescription>Tracks your actual and AI-predicted energy levels based on activity settings.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-64 w-full">
                                <ResponsiveContainer>
                                    <RechartsLineChart data={chartData.energyData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip content={<ChartTooltipContent />} />
                                        <Legend />
                                        <Line type="monotone" dataKey="energy" stroke="var(--color-energy)" strokeWidth={2} />
                                        <Line type="monotone" dataKey="predicted" stroke="var(--color-predicted)" strokeDasharray="5 5" />
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                           </ChartContainer>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Droplet className="w-5 h-5 text-blue-400" />
                                <CardTitle>Water Intake</CardTitle>
                            </div>
                             <CardDescription>Your simulated hydration habits vs. your goal.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-64 w-full">
                                <ResponsiveContainer>
                                    <RechartsBarChart data={chartData.waterData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip content={<ChartTooltipContent hideLabel />} />
                                        <Bar dataKey="intake" fill="var(--color-intake)" radius={4} />
                                    </RechartsBarChart>
                                </ResponsiveContainer>
                           </ChartContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                           <div className="flex items-center gap-2">
                                <Brain className="w-5 h-5 text-accent" />
                                <CardTitle>Mental Energy Trend</CardTitle>
                            </div>
                             <CardDescription>A predictive curve of your cognitive state.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-64 w-full">
                                <ResponsiveContainer>
                                     <RechartsLineChart data={chartData.energyData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip content={<ChartTooltipContent />} />
                                        <Legend />
                                        <Line type="monotone" dataKey="predicted" name="Mental Energy" stroke="var(--color-predicted)" strokeWidth={3} />
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                           </ChartContainer>
                        </CardContent>
                    </Card>

                    <Card className="col-span-1 lg:col-span-2">
                        <CardHeader>
                             <div className="flex items-center gap-2">
                                <Flame className="w-5 h-5 text-destructive" />
                                <CardTitle>Metabolism Load (Placeholder)</CardTitle>
                            </div>
                            <CardDescription>An indicator of how your metabolism is performing.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-center h-48 text-muted-foreground">
                            <p>Data visualization coming soon.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    )
}
