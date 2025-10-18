'use client';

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


function CoreIdentity() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                    <AvatarImage src="https://picsum.photos/seed/avatar/128/128" />
                    <AvatarFallback>AV</AvatarFallback>
                </Avatar>
                <div className="grid gap-1.5 flex-1">
                    <Label htmlFor="twin-name">Twin Name</Label>
                    <Input id="twin-name" placeholder="e.g., Apex" />
                </div>
                <Button variant="outline">Generate Avatar</Button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="grid gap-1.5">
                    <Label htmlFor="gender">Gender</Label>
                    <Select>
                        <SelectTrigger id="gender"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="non-binary">Non-binary</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="e.g., 30" />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" placeholder="e.g., 175" />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" placeholder="e.g., 70" />
                </div>
            </div>
             <div className="grid gap-1.5">
                <Label>Health Status</Label>
                <Select>
                    <SelectTrigger><SelectValue placeholder="Select health status..." /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="fit">Fit</SelectItem>
                        <SelectItem value="average">Average</SelectItem>
                        <SelectItem value="athlete">Athlete Mode</SelectItem>
                        <SelectItem value="conditions">Has Medical Conditions</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label className="mb-2 block">Genetic Predispositions</Label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                    <div className="flex items-center gap-2"><Checkbox id="risk-diabetes" /><Label htmlFor="risk-diabetes">Diabetes Risk</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-heart" /><Label htmlFor="risk-heart">Heart Issues</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-hypertension" /><Label htmlFor="risk-hypertension">Hypertension</Label></div>
                    <div className="flex items-center gap-2"><Checkbox id="risk-autoimmune" /><Label htmlFor="risk-autoimmune">Autoimmune</Label></div>
                </div>
            </div>
        </div>
    );
}

function LifestyleParameters() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-1.5">
                    <Label>Sleep Cycle</Label>
                    <div className="flex items-center gap-2">
                        <Input type="time" defaultValue="22:00" />
                        <span className="text-muted-foreground">to</span>
                        <Input type="time" defaultValue="06:00" />
                    </div>
                </div>
                <div className="grid gap-1.5">
                    <Label>Diet Type</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select diet..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="vegan">Vegan</SelectItem>
                            <SelectItem value="vegetarian">Vegetarian</SelectItem>
                            <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                            <SelectItem value="keto">Keto</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="grid gap-1.5">
                    <Label>Hydration Target</Label>
                    <div className="flex items-center gap-2">
                        <Input type="number" defaultValue="8" />
                        <span className="text-sm text-muted-foreground">glasses/day</span>
                    </div>
                </div>
                 <div className="grid gap-1.5">
                    <Label>Activity Level</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select level..." /></SelectTrigger>
                        <SelectContent>
                           <SelectItem value="sedentary">Sedentary</SelectItem>
                           <SelectItem value="moderate">Moderate</SelectItem>
                           <SelectItem value="active">Active</SelectItem>
                           <SelectItem value="athlete">Athlete</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-1.5">
                    <Label>Caffeine Intake (mg/day)</Label>
                    <Slider defaultValue={[100]} max={400} step={10} />
                </div>
                 <div className="grid gap-1.5">
                    <Label>Sugar Intake (g/day)</Label>
                    <Slider defaultValue={[25]} max={100} step={5} />
                </div>
            </div>
        </div>
    );
}

function RegionalAdaptation() {
    return (
        <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-1.5">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" placeholder="e.g., India" />
                </div>
                <div className="grid gap-1.5">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="e.g., Mumbai" />
                </div>
                 <div className="grid gap-1.5">
                    <Label>Climate Adaptation</Label>
                     <div className="flex items-center space-x-2 h-10">
                        <Checkbox id="climate-mode" defaultChecked />
                        <label htmlFor="climate-mode" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Adapt to local climate
                        </label>
                    </div>
                </div>
            </div>
            <div className="grid gap-1.5">
                <Label>Local Cuisine Preferences</Label>
                <Input placeholder="e.g., Prefers North Indian, avoids spicy food" />
            </div>
        </div>
    );
}

function GoalsAndOptimization() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="grid gap-1.5">
                    <Label>Primary Goal</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select goal..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="lose-fat">Lose Fat</SelectItem>
                            <SelectItem value="gain-muscle">Gain Muscle</SelectItem>
                            <SelectItem value="improve-energy">Improve Energy</SelectItem>
                            <SelectItem value="longevity">Longevity</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Focus Area</Label>
                     <RadioGroup defaultValue="both" className="flex items-center h-10 gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="mind" id="mind" /><Label htmlFor="mind">Mind</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="body" id="body" /><Label htmlFor="body">Body</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="both" id="both" /><Label htmlFor="both">Both</Label></div>
                    </RadioGroup>
                </div>
            </div>
             <div className="grid gap-1.5">
                <Label>Target Timeline (Weeks)</Label>
                <Slider defaultValue={[12]} max={52} step={1} />
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="mental-opt-mode" />
                <label htmlFor="mental-opt-mode" className="text-sm font-medium leading-none">
                    Enable Mental Optimization Mode (Focus & Stress Analytics)
                </label>
            </div>
        </div>
    );
}

function AiIntelligenceSettings() {
    return (
        <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-1.5">
                    <Label>Prediction Aggressiveness</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="conservative">Conservative</SelectItem>
                            <SelectItem value="balanced">Balanced</SelectItem>
                            <SelectItem value="experimental">Experimental</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Simulation Depth</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="shallow">Shallow</SelectItem>
                            <SelectItem value="realistic">Realistic</SelectItem>
                            <SelectItem value="deep">Deep Time Model</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-1.5">
                    <Label>Insight Frequency</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                    <Label>Real-Time Sync</Label>
                    <p className="text-xs text-muted-foreground">Live updates from wearables or manual logs.</p>
                </div>
                 <Checkbox defaultChecked />
            </div>
            <div className="grid gap-1.5">
                <Label>Learning Mode</Label>
                <RadioGroup defaultValue="passive" className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="passive" id="passive" className="peer sr-only" />
                        <Label htmlFor="passive" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            Passive
                            <span className="text-xs text-muted-foreground mt-1 text-center">AI learns quietly in the background.</span>
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="active" id="active" className="peer sr-only" />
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

function VisualizationAndOutput() {
    return (
        <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Choose which data visualizations and reports are most important to you.</p>
            <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>3D Health Model View</Label><Checkbox defaultChecked /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Organ Dashboard (Heart, Brain, etc.)</Label><Checkbox defaultChecked /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Future Disease Forecasts</Label><Checkbox /></div>
                <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm"><Label>Weekly Progress Reports</Label><Checkbox defaultChecked /></div>
            </div>
        </div>
    )
}

export default function ExperimentPage() {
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
                            <CoreIdentity />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Footprints className="w-5 h-5 text-primary" />Lifestyle Parameters</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <LifestyleParameters />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Globe className="w-5 h-5 text-primary" />Regional & Environmental</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <RegionalAdaptation />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Target className="w-5 h-5 text-primary" />Goals & Optimization</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <GoalsAndOptimization />
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-5">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Bot className="w-5 h-5 text-primary" />AI Intelligence</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <AiIntelligenceSettings />
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-6">
                        <AccordionTrigger className="text-lg font-semibold"><div className="flex items-center gap-3"><Eye className="w-5 h-5 text-primary" />Visualization & Output</div></AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <VisualizationAndOutput />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                 <div className="mt-8 flex justify-end">
                    <Button size="lg" className="font-bold">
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
