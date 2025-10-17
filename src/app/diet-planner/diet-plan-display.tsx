'use client';

import type { GenerateDietPlanOutput } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Brain, CheckCircle2, Beef, Salad, Wheat, ThumbsUp, ThumbsDown, BarChart, Target, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ChartTooltip, ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import { Separator } from "@/components/ui/separator";

type DietPlanDisplayProps = {
  plan: GenerateDietPlanOutput;
  onFeedback: (feedback: 'thumbs_up' | 'thumbs_down') => void;
  isLoadingFeedback: boolean;
};

const MealCard = ({ meal }: { meal: GenerateDietPlanOutput['meals'][0] }) => {
    let icon;
    switch(meal.mealType) {
        case 'Breakfast': icon = <Salad className="w-6 h-6 text-green-500" />; break;
        case 'Lunch': icon = <Beef className="w-6 h-6 text-red-500" />; break;
        case 'Dinner': icon = <Wheat className="w-6 h-6 text-yellow-500" />; break;
    }
    return (
        <Card className="bg-card/50">
            <CardHeader>
                <div className="flex items-center gap-3">
                    {icon}
                    <CardTitle>{meal.mealType}</CardTitle>
                </div>
                <CardDescription>{meal.calories} kcal</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                    {meal.foodItems.map((item, index) => <li key={index}>- {item}</li>)}
                </ul>
            </CardContent>
        </Card>
    );
};

const AnalyticsDashboard = ({ plan }: { plan: GenerateDietPlanOutput }) => {
    const calorieGoal = Math.round(plan.dailySummary.calories * 1.1); // Assuming goal is 10% higher for this example
    const chartData = [
        { name: 'Your Intake', value: plan.dailySummary.calories, fill: 'hsl(var(--primary))' },
        { name: 'Goal', value: calorieGoal, fill: 'hsl(var(--muted))' }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Analytics Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-background/50 rounded-lg">
                        <div className="flex items-center justify-center gap-2">
                           <BarChart className="w-5 h-5 text-primary"/>
                           <p className="text-xl font-bold">{plan.dailySummary.calories}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Calories Eaten</p>
                    </div>
                     <div className="p-4 bg-background/50 rounded-lg">
                        <div className="flex items-center justify-center gap-2">
                            <Target className="w-5 h-5 text-muted-foreground"/>
                            <p className="text-xl font-bold">{calorieGoal}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Calorie Goal</p>
                    </div>
                     <div className="p-4 bg-background/50 rounded-lg">
                        <div className="flex items-center justify-center gap-2">
                            <Calendar className="w-5 h-5 text-accent"/>
                            <p className="text-xl font-bold">Week 1</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Progress</p>
                    </div>
                </div>

                <div className="h-48 w-full">
                    <p className="text-sm font-semibold text-center mb-2">Daily Goal vs Intake</p>
                    <ChartContainer config={{}} className="w-full h-full">
                        <ResponsiveContainer>
                          <RechartsBarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                            <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" hide />
                            <Tooltip cursor={{fill: 'hsl(var(--card))'}} content={<ChartTooltipContent indicator="dot" />} />
                            <Bar dataKey="value" radius={4} />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </div>
                 <div>
                    <p className="text-sm font-semibold text-center mb-2">Weight Goal Projection</p>
                    <p className="text-center text-xs text-muted-foreground">Your current plan puts you on track to reach your target weight in approximately 8 weeks.</p>
                </div>
            </CardContent>
        </Card>
    );
};


export function DietPlanDisplay({ plan, onFeedback, isLoadingFeedback }: DietPlanDisplayProps) {
  const { dailySummary, meals, snacks, tip } = plan;

  return (
    <div className="space-y-6">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Your Personalized Plan</CardTitle>
                <CardDescription>Here is a diet plan tailored to your goals and preferences.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-background/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">{dailySummary.calories}</p>
                    <p className="text-xs text-muted-foreground">Calories</p>
                </div>
                <div className="p-4 bg-background/50 rounded-lg">
                    <p className="text-2xl font-bold">{dailySummary.protein}g</p>
                    <p className="text-xs text-muted-foreground">Protein</p>
                </div>
                <div className="p-4 bg-background/50 rounded-lg">
                    <p className="text-2xl font-bold">{dailySummary.carbs}g</p>
                    <p className="text-xs text-muted-foreground">Carbs</p>
                </div>
                <div className="p-4 bg-background/50 rounded-lg">
                    <p className="text-2xl font-bold">{dailySummary.fat}g</p>
                    <p className="text-xs text-muted-foreground">Fat</p>
                </div>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {meals.map(meal => <MealCard key={meal.mealType} meal={meal} />)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Flame className="w-6 h-6 text-primary" />
                        <CardTitle>Snacks</CardTitle>
                    </div>
                    <CardDescription>{snacks.calories} kcal</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {snacks.items.map((item, index) => <li key={index}>- {item}</li>)}
                    </ul>
                </CardContent>
            </Card>
            <Card className="bg-card/50">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Brain className="w-6 h-6 text-accent" />
                        <CardTitle>Smart Tip</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <p className="text-sm">{tip}</p>
                    </div>
                </CardContent>
            </Card>
        </div>

        <Separator />

        <div className="space-y-4">
             <AnalyticsDashboard plan={plan} />
        </div>

        <Separator />
        
        <Card>
            <CardHeader>
                <CardTitle className="text-center font-headline">Rate This Plan</CardTitle>
                <CardDescription className="text-center">Your feedback helps the AI learn and improve your next plan.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center gap-4">
                <Button variant="outline" size="lg" onClick={() => onFeedback('thumbs_up')} disabled={isLoadingFeedback}>
                    <ThumbsUp className="w-6 h-6 mr-2 text-green-500"/> I liked it
                </Button>
                <Button variant="outline" size="lg" onClick={() => onFeedback('thumbs_down')} disabled={isLoadingFeedback}>
                    <ThumbsDown className="w-6 h-6 mr-2 text-red-500"/> Not for me
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
