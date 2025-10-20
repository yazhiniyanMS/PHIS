
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Heart, Dna, Footprints, Globe, Target, Bot, Eye, Save } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const initialTwinConfig = {
    // Core Identity
    twinName: 'Apex',
    gender: 'Male',
    age: 30,
    height: 175,
    weight: 70,
    healthStatus: 'Average',
    geneticPredispositions: {
        diabetes: false,
        heartIssues: false,
        hypertension: false,
        autoimmune: false,
    },
    // Lifestyle
    sleepStart: '22:00',
    sleepEnd: '06:00',
    dietType: 'Non-Vegetarian',
    hydrationTarget: 8,
    activityLevel: 'Moderate',
    caffeineIntake: 100,
    sugarIntake: 25,
    // Regional
    country: 'USA',
    city: 'California',
    climateAdaptation: true,
    cuisinePreferences: 'Prefers Italian',
    // Goals
    primaryGoal: 'Improve Energy',
    focusArea: 'Both',
    targetTimeline: 12,
    mentalOptimization: true,
    // AI Settings
    predictionAggressiveness: 'Balanced',
    simulationDepth: 'Realistic',
    insightFrequency: 'Daily',
    realTimeSync: true,
    learningMode: 'Passive',
    // Visualization
    show3DModel: true,
    showOrganDashboard: true,
    showFutureForecasts: false,
    showWeeklyReports: true,
};

type TwinConfig = typeof initialTwinConfig;


function CoreIdentity({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    
    const handleGeneticChange = (key: keyof TwinConfig['geneticPredispositions'], checked: boolean) => {
        setConfig(prev => ({
            ...prev,
            geneticPredispositions: {
                ...prev.geneticPredispositions,
                [key]: checked,
            }
        }));
    };
    
    const predispositions = config.geneticPredispositions || {};

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                    <AvatarImage src="https://picsum.photos/seed/avatar/128/128" />
                    <AvatarFallback>AV</AvatarFallback>
                </Avatar>
                <div className="grid gap-1.5 flex-1">
                    <Label htmlFor="twin-name">Twin Name</Label>
                    <Input id="twin-name" placeholder="e.g., Apex" value={config.twinName} onChange={(e) => setConfig(p => ({ ...p, twinName: e.target.value }))} />
                </div>
                <Button variant="outline">Generate Avatar</Button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="grid gap-1.5">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={config.gender} onValueChange={(v) => setConfig(p => ({...p, gender: v}))}>
                        <SelectTrigger id="gender"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Non-binary">Non-binary</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="e.g., 30" value={config.age} onChange={(e) => setConfig(p => ({ ...p, age: Number(e.target.value) }))} />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" placeholder="e.g., 175" value={config.height} onChange={(e) => setConfig(p => ({ ...p, height: Number(e.target.value) }))} />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" placeholder="e.g., 70" value={config.weight} onChange={(e) => setConfig(p => ({ ...p, weight: Number(e.target.value) }))} />
                </div>
            </div>
             <div className="grid gap-1.5">
                <Label>Health Status</Label>
                <Select value={config.healthStatus} onValueChange={(v) => setConfig(p => ({...p, healthStatus: v}))}>
                    <SelectTrigger><SelectValue placeholder="Select health status..." /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Fit">Fit</SelectItem>
                        <SelectItem value="Average">Average</SelectItem>
                        <SelectItem value="Athlete">Athlete Mode</SelectItem>
                        <SelectItem value="Medical Conditions">Has Medical Conditions</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label className="mb-2 block">Genetic Predispositions</Label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                    <div className="flex items-center gap-2"><Checkbox id="risk-diabetes" checked={predispositions.diabetes} onCheckedChange={(c) => handleGeneticChange('diabetes', !!c)} /><Label htmlFor="risk-diabetes">Diabetes Risk</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-heart" checked={predispositions.heartIssues} onCheckedChange={(c) => handleGeneticChange('heartIssues', !!c)} /><Label htmlFor="risk-heart">Heart Issues</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-hypertension" checked={predispositions.hypertension} onCheckedChange={(c) => handleGeneticChange('hypertension', !!c)} /><Label htmlFor="risk-hypertension">Hypertension</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-autoimmune" checked={predispositions.autoimmune} onCheckedChange={(c) => handleGeneticChange('autoimmune', !!c)} /><Label htmlFor="risk-autoimmune">Autoimmune</Label></div>
                </div>
            </div>
        </div>
    );
}

function LifestyleParameters({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-1.5">
                    <Label>Sleep Cycle</Label>
                    <div className="flex items-center gap-2">
                        <Input type="time" value={config.sleepStart} onChange={e => setConfig(p => ({...p, sleepStart: e.target.value}))} />
                        <span className="text-muted-foreground">to</span>
                        <Input type="time" value={config.sleepEnd} onChange={e => setConfig(p => ({...p, sleepEnd: e.target.value}))} />
                    </div>
                </div>
                <div className="grid gap-1.5">
                    <Label>Diet Type</Label>
                    <Select value={config.dietType} onValueChange={(v) => setConfig(p => ({...p, dietType: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select diet..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Vegan">Vegan</SelectItem>
                            <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                            <SelectItem value="Non-Vegetarian">Non-Vegetarian</SelectItem>
                            <SelectItem value="Keto">Keto</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="grid gap-1.5">
                    <Label>Hydration Target</Label>
                    <div className="flex items-center gap-2">
                        <Input type="number" value={config.hydrationTarget} onChange={e => setConfig(p => ({...p, hydrationTarget: Number(e.target.value)}))} />
                        <span className="text-sm text-muted-foreground">glasses/day</span>
                    </div>
                </div>
                 <div className="grid gap-1.5">
                    <Label>Activity Level</Label>
                    <Select value={config.activityLevel} onValueChange={(v) => setConfig(p => ({...p, activityLevel: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select level..." /></SelectTrigger>
                        <SelectContent>
                           <SelectItem value="Sedentary">Sedentary</SelectItem>
                           <SelectItem value="Moderate">Moderate</SelectItem>
                           <SelectItem value="Active">Active</SelectItem>
                           <SelectItem value="Athlete">Athlete</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-1.5">
                    <Label>Caffeine Intake (mg/day) - {config.caffeineIntake}mg</Label>
                    <Slider value={[config.caffeineIntake]} onValueChange={(v) => setConfig(p => ({...p, caffeineIntake: v[0]}))} max={400} step={10} />
                </div>
                 <div className="grid gap-1.5">
                    <Label>Sugar Intake (g/day) - {config.sugarIntake}g</Label>
                    <Slider value={[config.sugarIntake]} onValueChange={(v) => setConfig(p => ({...p, sugarIntake: v[0]}))} max={100} step={5} />
                </div>
            </div>
        </div>
    );
}

function RegionalAdaptation({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    return (
        <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-1.5">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" placeholder="e.g., India" value={config.country} onChange={e => setConfig(p => ({...p, country: e.target.value}))} />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="e.g., Mumbai" value={config.city} onChange={e => setConfig(p => ({...p, city: e.target.value}))} />
                </div>
                 <div className="grid gap-1.5">
                    <Label>Climate Adaptation</Label>
                     <div className="flex items-center space-x-2 h-10">
                        <Checkbox id="climate-mode" checked={config.climateAdaptation} onCheckedChange={c => setConfig(p => ({...p, climateAdaptation: !!c}))} />
                        <label htmlFor="climate-mode" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Adapt to local climate
                        </label>
                    </div>
                </div>
            </div>
            <div className="grid gap-1.5">
                <Label>Local Cuisine Preferences</Label>
                <Input placeholder="e.g., Prefers North Indian, avoids spicy food" value={config.cuisinePreferences} onChange={e => setConfig(p => ({...p, cuisinePreferences: e.target.value}))} />
            </div>
        </div>
    );
}

function GoalsAndOptimization({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="grid gap-1.5">
                    <Label>Primary Goal</Label>
                    <Select value={config.primaryGoal} onValueChange={v => setConfig(p => ({...p, primaryGoal: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select goal..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Lose Fat">Lose Fat</SelectItem>
                            <SelectItem value="Gain Muscle">Gain Muscle</SelectItem>
                            <SelectItem value="Improve Energy">Improve Energy</SelectItem>
                            <SelectItem value="Longevity">Longevity</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Focus Area</Label>
                     <RadioGroup value={config.focusArea} onValueChange={v => setConfig(p => ({...p, focusArea: v}))} className="flex items-center h-10 gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="Mind" id="mind" /><Label htmlFor="mind">Mind</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="Body" id="body" /><Label htmlFor="body">Body</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="Both" id="both" /><Label htmlFor="both">Both</Label></div>
                    </RadioGroup>
                </div>
            </div>
             <div className="grid gap-1.5">
                <Label>Target Timeline (Weeks) - {config.targetTimeline} weeks</Label>
                <Slider value={[config.targetTimeline]} onValueChange={v => setConfig(p => ({...p, targetTimeline: v[0]}))} max={52} step={1} />
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="mental-opt-mode" checked={config.mentalOptimization} onCheckedChange={c => setConfig(p => ({...p, mentalOptimization: !!c}))} />
                <label htmlFor="mental-opt-mode" className="text-sm font-medium leading-none">
                    Enable Mental Optimization Mode (Focus & Stress Analytics)
                </label>
            </div>
        </div>
    );
}

function AiIntelligenceSettings({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    return (
        <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-1.5">
                    <Label>Prediction Aggressiveness</Label>
                    <Select value={config.predictionAggressiveness} onValueChange={v => setConfig(p => ({...p, predictionAggressiveness: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Conservative">Conservative</SelectItem>
                            <SelectItem value="Balanced">Balanced</SelectItem>
                            <SelectItem value="Experimental">Experimental</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Simulation Depth</Label>
                    <Select value={config.simulationDepth} onValueChange={v => setConfig(p => ({...p, simulationDepth: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Shallow">Shallow</SelectItem>
                            <SelectItem value="Realistic">Realistic</SelectItem>
                            <SelectItem value="Deep Time Model">Deep Time Model</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Insight Frequency</Label>
                    <Select value={config.insightFrequency} onValueChange={v => setConfig(p => ({...p, insightFrequency: v}))}>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Daily">Daily</SelectItem>
                            <SelectItem value="Weekly">Weekly</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                    <Label>Real-Time Sync</Label>
                    <p className="text-xs text-muted-foreground">Live updates from wearables or manual logs.</p>
                </div>
                 <Checkbox checked={config.realTimeSync} onCheckedChange={c => setConfig(p => ({...p, realTimeSync: !!c}))} />
            </div>
            <div className="grid gap-1.5">
                <Label>Learning Mode</Label>
                <RadioGroup value={config.learningMode} onValueChange={v => setConfig(p => ({...p, learningMode: v}))} className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="Passive" id="passive" className="peer sr-only" />
                        <Label htmlFor="passive" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            Passive
                            <span className="text-xs text-muted-foreground mt-1 text-center">AI learns quietly in the background.</span>
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="Active" id="active" className="peer sr-only" />
                        <Label htmlFor="active" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            Active
                            <span className="text-xs text-muted-foreground mt-1 text-center">AI asks questions to adapt faster.</span>
                        </Label>
                    </div>
                </RadioGroup>
            </div>
        </div>
    );
}

function VisualizationAndOutput({ config, setConfig }: { config: TwinConfig, setConfig: React.Dispatch<React.SetStateAction<TwinConfig>> }) {
    return (
        <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Choose which data visualizations and reports are most important to you.</p>
            <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>3D Health Model View</Label><Checkbox checked={config.show3DModel} onCheckedChange={c => setConfig(p => ({...p, show3DModel: !!c}))} /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Organ Dashboard (Heart, Brain, etc.)</Label><Checkbox checked={config.showOrganDashboard} onCheckedChange={c => setConfig(p => ({...p, showOrganDashboard: !!c}))} /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Future Disease Forecasts</Label><Checkbox checked={config.showFutureForecasts} onCheckedChange={c => setConfig(p => ({...p, showFutureForecasts: !!c}))} /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Weekly Progress Reports</Label><Checkbox checked={config.showWeeklyReports} onCheckedChange={c => setConfig(p => ({...p, showWeeklyReports: !!c}))} /></div>
            </div>
        </div>
    )
}

export default function ExperimentPage({}: {}) {
  const [config, setConfig] = useState<TwinConfig>(initialTwinConfig);
  const { toast } = useToast();

  useEffect(() => {
    try {
        const savedConfig = localStorage.getItem('twinConfig');
        if (savedConfig) {
            const parsedConfig = JSON.parse(savedConfig);
            // Merge with initial config to ensure all fields are present
            setConfig(prev => ({...initialTwinConfig, ...parsedConfig}));
        }
    } catch (error) {
        console.error("Failed to parse twin config from localStorage", error);
    }
  }, []);

  const handleSave = () => {
    try {
        localStorage.setItem('twinConfig', JSON.stringify(config));
        toast({
            title: 'Configuration Saved',
            description: 'Your AI Twin settings have been successfully saved.',
        });
    } catch (error) {
        console.error("Failed to save twin config to localStorage", error);
        toast({
            variant: 'destructive',
            title: 'Error Saving',
            description: 'Could not save your settings. Please try again.',
        });
    }
  };

  return (
    <main className="min-h-screen pt-16">
      <div className="py-12 container mx-auto">
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">AI Twin Configuration</CardTitle>
                <CardDescription>Customize the biological, lifestyle, and intelligence parameters of your digital twin.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><User className="w-5 h-5 text-primary" />Core Identity</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <CoreIdentity config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Footprints className="w-5 h-5 text-primary" />Lifestyle Parameters</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <LifestyleParameters config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Globe className="w-5 h-5 text-primary" />Regional & Environmental</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <RegionalAdaptation config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Target className="w-5 h-5 text-primary" />Goals & Optimization</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <GoalsAndOptimization config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-5">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Bot className="w-5 h-5 text-primary" />AI Intelligence</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <AiIntelligenceSettings config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-6">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Eye className="w-5 h-5 text-primary" />Visualization & Output</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <VisualizationAndOutput config={config} setConfig={setConfig} />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                 <div className="mt-8 flex justify-end">
                    <Button size="lg" className="font-bold" onClick={handleSave}>
                        <Save className="mr-2" />
                        Save Twin Configuration
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
