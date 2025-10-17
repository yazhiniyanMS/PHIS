'use client';

import type { GenerateDietPlanOutput } from "@/ai/flows/generate-diet-plan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Brain, CheckCircle2, Beef, Salad, Wheat } from "lucide-react";

type DietPlanDisplayProps = {
  plan: GenerateDietPlanOutput;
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

export function DietPlanDisplay({ plan }: DietPlanDisplayProps) {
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
    </div>
  );
}
