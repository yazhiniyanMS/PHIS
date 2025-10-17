'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils } from "lucide-react";

export default function DietPlannerPage() {
    return (
        <main className="min-h-screen pt-16">
            <div className="py-12 container mx-auto">
                <Card className="max-w-4xl mx-auto bg-card/70 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <Utensils className="w-6 h-6 text-primary" />
                        <div>
                            <CardTitle className="font-headline">Personalized Diet Planner</CardTitle>
                            <CardDescription>Enter your details to get a culturally-aware diet plan.</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                       <p className="text-center text-muted-foreground py-12">Diet form will go here.</p>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}