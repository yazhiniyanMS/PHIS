'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, FileText, Bot, Target, Zap, Activity, Loader2, Download } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { format, parseISO } from 'date-fns';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { StressMap } from '@/components/dashboard/stress-map';
import { AssessmentData, PredictionOutput } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import jsPDF from 'jspdf';
import { useToast } from '@/hooks/use-toast';


type DailyReport = {
  assessment: AssessmentData;
  prediction: PredictionOutput;
}

// A simplified type for the twin config to avoid importing everything
type TwinConfig = {
    twinName?: string;
    primaryGoal?: string;
    activityLevel?: string;
    healthStatus?: string;
}

const EmptyState = ({ for: stateFor }: { for: 'report' | 'config' }) => (
    <Card className="col-span-1 lg:col-span-3 flex flex-col items-center justify-center h-full border-dashed min-h-64">
        {stateFor === 'report' ? <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" /> : <Bot className="w-12 h-12 text-muted-foreground/50 mb-4" />}
        <CardTitle>
            {stateFor === 'report' ? 'No Report for this Day' : 'No Twin Configuration Found'}
        </CardTitle>
        <CardDescription>
            {stateFor === 'report' ? 'No simulation was run. Select another date or run one on the AI Twin page.' : 'Go to Twin Settings to create your digital twin.'}
        </CardDescription>
    </Card>
);

const DailyReportDisplay = ({ report, date }: { report: DailyReport, date: Date }) => {
    const { assessment, prediction } = report;
    const { toast } = useToast();

    const handleExport = () => {
        const doc = new jsPDF();
        const twinConfig = JSON.parse(localStorage.getItem('twinConfig') || '{}');

        doc.setFontSize(22);
        doc.setFont(undefined, 'bold');
        doc.text(`Health Report for ${twinConfig.twinName || 'Digital Twin'}`, 105, 20, { align: 'center' });
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        doc.text(format(date, "PPP"), 105, 27, { align: 'center' });

        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text("Daily Summary", 14, 40);
        
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        let y = 50;
        doc.text(`Mood: ${assessment.mood}`, 14, y);
        doc.text(`Energy: ${assessment.energy}`, 70, y);
        doc.text(`Sleep: ${assessment.sleep}`, 140, y);
        y += 7;
        doc.text(`Focus: ${assessment.focus}%`, 14, y);
        doc.text(`Activity: ${assessment.activity}`, 70, y);
        
        y += 15;
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text("AI Risk Assessment", 14, y);
        y += 8;
        doc.setFontSize(10);
        doc.setFont(undefined, 'italic');
        const overallText = doc.splitTextToSize(`"${prediction.healthRiskPrediction.overallRiskAssessment}"`, 180);
        doc.text(overallText, 14, y);
        y += overallText.length * 4 + 4;
        
        doc.setFont(undefined, 'bold');
        prediction.healthRiskPrediction.riskIndicators.forEach(risk => {
            doc.text(`${risk.riskType} (${risk.riskLevel}):`, 14, y);
            y+= 5;
            doc.setFont(undefined, 'normal');
            const recommendationText = doc.splitTextToSize(risk.recommendation, 170);
            doc.text(recommendationText, 20, y);
            y += recommendationText.length * 4 + 4;
        });

        y += 5;
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text("AI Stress Map", 14, y);
        y += 8;
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        doc.text(`Overall Stress: ${prediction.stressPatternPrediction.stressLevel}`, 14, y);
        y+=7;
        doc.text(`Factors: ${prediction.stressPatternPrediction.stressFactors.join(', ')}`, 14, y);

        doc.save(`Health_Report_${format(date, "yyyy-MM-dd")}.pdf`);
        toast({
            title: 'Report Exported',
            description: 'Your health summary has been saved as a PDF.',
        });
    }
    
    return (
        <div className="space-y-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <div className='flex justify-between items-center'>
                        <div>
                            <CardTitle className="font-headline">Daily Summary</CardTitle>
                            <CardDescription>Your inputs and the AI's predictions for this day.</CardDescription>
                        </div>
                        <Button onClick={handleExport} variant="outline" size="sm"><Download className="mr-2 h-4 w-4"/>Export PDF</Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <h4 className="font-semibold text-sm mb-2">Your Inputs</h4>
                             <ul className="text-xs text-muted-foreground mt-2 space-y-1 bg-background/50 p-3 rounded-md">
                                <li><strong>Mood:</strong> {assessment.mood}</li>
                                <li><strong>Energy:</strong> {assessment.energy}</li>
                                <li><strong>Sleep:</strong> {assessment.sleep}</li>
                                <li><strong>Focus:</strong> {assessment.focus}%</li>
                                <li><strong>Activity:</strong> {assessment.activity}</li>
                             </ul>
                        </div>
                        <div className="lg:col-span-1">
                            <h4 className="font-semibold text-sm text-center mb-2">Energy Forecast</h4>
                            <EnergyChart energyLevels={prediction.energyPrediction.energyLevels} confidenceScore={prediction.energyPrediction.confidenceScore} />
                        </div>
                        <div className="lg:col-span-1">
                            <h4 className="font-semibold text-sm mb-2">Stress Map</h4>
                            <StressMap {...prediction.stressPatternPrediction} />
                        </div>
                         <div className="lg:col-span-1">
                            <h4 className="font-semibold text-sm mb-2">Risk Assessment</h4>
                            <RiskAssessment {...prediction.healthRiskPrediction} />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
};

const TwinConfigDisplay = ({ config }: { config: TwinConfig }) => {
    return (
        <Card className="bg-card/50 h-full">
            <CardHeader>
                 <div className="flex items-center gap-3">
                    <Bot className="w-6 h-6 text-primary" />
                    <CardTitle className="font-headline">Digital Twin Blueprint</CardTitle>
                </div>
                <CardDescription>The core configuration of your digital twin.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between items-center p-3 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Twin Name</span>
                    <span className="font-bold text-primary">{config.twinName}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Primary Goal</span>
                    <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-accent"/>
                        <span className="font-semibold">{config.primaryGoal}</span>
                    </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Base Activity Level</span>
                     <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-accent"/>
                        <span className="font-semibold">{config.activityLevel}</span>
                    </div>
                </div>
                 <div className="flex justify-between items-center p-3 bg-background/50 rounded-md">
                    <span className="text-muted-foreground">Assumed Health Status</span>
                     <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-accent"/>
                        <span className="font-semibold">{config.healthStatus}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

const LoadingView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                     <div className="col-span-1 lg:col-span-3 flex flex-col items-center justify-center h-full min-h-64">
                        <Loader2 className="w-12 h-12 text-muted-foreground/50 mb-4 animate-spin" />
                        <CardTitle>Loading Timeline</CardTitle>
                        <CardDescription>Fetching your historical health data...</CardDescription>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);


export default function AnalyticsPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);
    const [twinConfig, setTwinConfig] = useState<TwinConfig | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [reportedDays, setReportedDays] = useState<Date[]>([]);

    useEffect(() => {
        setIsLoading(true);
        try {
            const savedConfig = localStorage.getItem('twinConfig');
            if (savedConfig) {
                setTwinConfig(JSON.parse(savedConfig));
            } else {
                setTwinConfig(null);
            }

            const history = JSON.parse(localStorage.getItem('healthHistory') || '{}');
            const datesWithReports = Object.keys(history).map(dateString => parseISO(dateString));
            setReportedDays(datesWithReports);

            if (date) {
                const dateString = format(date, 'yyyy-MM-dd');
                setDailyReport(history[dateString] || null);
            }
        } catch (error) {
            console.error("Failed to parse data from localStorage", error);
            setTwinConfig(null);
            setDailyReport(null);
            setReportedDays([]);
        }

        setIsLoading(false);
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
                            disabled={isLoading}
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
                            modifiers={{ reported: reportedDays }}
                            modifiersClassNames={{
                                reported: 'bg-primary/20 text-primary-foreground',
                            }}
                        />
                        </PopoverContent>
                    </Popover>
                </header>

                {isLoading ? <LoadingView /> : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       <div className="lg:col-span-1">
                            {twinConfig ? <TwinConfigDisplay config={twinConfig} /> : <EmptyState for="config" />}
                       </div>
                       <div className="lg:col-span-2">
                            <Card>
                                 <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-6 h-6 text-primary" />
                                        <CardTitle className="font-headline">Daily Report for {date ? format(date, "PPP") : 'Today'}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    {dailyReport && date ? <DailyReportDisplay report={dailyReport} date={date} /> : <EmptyState for="report" />}
                                </CardContent>
                            </Card>
                       </div>
                    </div>
                )}
            </div>
        </main>
    )
}
