'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Brain, Droplet, Flame, LineChart, TrendingUp, Zap } from 'lucide-react';
import { LineChart as RechartsLineChart, BarChart as RechartsBarChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const energyData = [
  { name: 'Mon', energy: 65, predicted: 70 },
  { name: 'Tue', energy: 72, predicted: 75 },
  { name: 'Wed', energy: 80, predicted: 82 },
  { name: 'Thu', energy: 75, predicted: 78 },
  { name: 'Fri', energy: 68, predicted: 70 },
  { name: 'Sat', energy: 85, predicted: 88 },
  { name: 'Sun', energy: 90, predicted: 92 },
];

const waterData = [
  { name: 'Mon', intake: 6 },
  { name: 'Tue', intake: 8 },
  { name: 'Wed', intake: 7 },
  { name: 'Thu', intake: 9 },
  { name: 'Fri', intake: 7 },
  { name: 'Sat', intake: 10 },
  { name: 'Sun', intake: 8 },
];

const chartConfig = {
    energy: { label: "Actual Energy", color: "hsl(var(--chart-1))" },
    predicted: { label: "Predicted Energy", color: "hsl(var(--chart-2))" },
    intake: { label: "Water Intake (glasses)", color: "hsl(var(--chart-3))" },
};

export default function AnalyticsPage() {
    return (
        <main className="min-h-screen pt-16">
            <div className="container mx-auto py-12">
                <header className="mb-8">
                    <h1 className="text-3xl font-headline font-bold">Health Timeline</h1>
                    <p className="text-muted-foreground">Visualize your past, present, and future health trends.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="col-span-1 lg:col-span-2">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <LineChart className="w-5 h-5 text-primary" />
                                <CardTitle>Energy vs. Time (Past 7 Days)</CardTitle>
                            </div>
                            <CardDescription>Track your actual and AI-predicted energy levels.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-64 w-full">
                                <ResponsiveContainer>
                                    <RechartsLineChart data={energyData}>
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
                             <CardDescription>Your hydration habits over the week.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-64 w-full">
                                <ResponsiveContainer>
                                    <RechartsBarChart data={waterData}>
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
                                     <RechartsLineChart data={energyData}>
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
