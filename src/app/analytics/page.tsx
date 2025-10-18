'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, FileText, BarChart, Brain, Droplet, Flame, LineChart, TrendingUp, Zap, Wind } from 'lucide-react';
import { LineChart as RechartsLineChart, BarChart as RechartsBarChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { StressMap } from '@/components/dashboard/stress-map';
import { AssessmentData, PredictionOutput } from '@/lib/types';


type DailyReport = {
  assessment: AssessmentData;
  prediction: PredictionOutput;
}

const EmptyState = () => (
    <Card className="col-span-1 lg:col-span-3 flex flex-col items-center justify-center h-96 border-dashed">
        <Wind className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <CardTitle>No Data Available</CardTitle>
        <CardDescription>No simulation was run on this day. Select another date.</CardDescription>
    </Card>
);

const DailyReportDisplay = ({ report }: { report: DailyReport }) => {
    const { assessment, prediction } = report;
    
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Daily Summary</CardTitle>
                    <CardDescription>Your inputs and the AI's predictions for this day.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <h4 className="font-semibold">Your Inputs</h4>
                             <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                                <li><strong>Mood:</strong> {assessment.mood}</li>
                                <li><strong>Energy:</strong> {assessment.energy}</li>
                                <li><strong>Sleep:</strong> {assessment.sleep}</li>
                                <li><strong>Focus:</strong> {assessment.focus}%</li>
                            </ul>
                        </div>
                        <div className="lg:col-span-1">
                            <h4 className="font-semibold">Energy Forecast</h4>
                            <EnergyChart energyLevels={prediction.energyPrediction.energyLevels} confidenceScore={prediction.energyPrediction.confidenceScore} />
                        </div>
                        <div className="lg:col-span-1">
                            <h4 className="font-semibold">Stress Map</h4>
                            <StressMap {...prediction.stressPatternPrediction} />
                        </div>
                         <div className="lg:col-span-1">
                            <h4 className="font-semibold">Risk Assessment</h4>
                            <RiskAssessment {...prediction.healthRiskPrediction} />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
};


export default function AnalyticsPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);

    useEffect(() => {
        if (date) {
            try {
                const history = JSON.parse(localStorage.getItem('healthHistory') || '{}');
                const dateString = format(date, 'yyyy-MM-dd');
                setDailyReport(history[dateString] || null);
            } catch (error) {
                console.error("Failed to parse health history", error);
                setDailyReport(null);
            }
        }
    }, [date]);

    return (
        <main className="min-h-screen pt-16">
            <div className="container mx-auto py-12">
                <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-headline font-bold">Health Timeline</h1>
                        <p className="text-muted-foreground">Review your historical health data and AI reports.</p>
                    </div>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className="w-[280px] justify-start text-left font-normal"
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-3">
                        <Card>
                             <CardHeader>
                                <div className="flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-primary" />
                                    <CardTitle>Daily Report for {date ? format(date, "PPP") : 'Today'}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {dailyReport ? <DailyReportDisplay report={dailyReport} /> : <EmptyState />}
                            </CardContent>
                        </Card>
                   </div>
                </div>
            </div>
        </main>
    )
}
