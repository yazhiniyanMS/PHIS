'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { BatteryFull, BatteryLow, BatteryMedium, Loader2, Leaf, Heart, Brain, Dumbbell, Activity, ShieldQuestion, Briefcase, Book, Bed } from 'lucide-react';
import type { AssessmentData } from '@/lib/types';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Card, CardContent } from '../ui/card';
import { useEffect } from 'react';

export const assessmentSchema = z.object({
  mood: z.string({ required_error: 'Please select your mood.' }),
  energy: z.string({ required_error: 'Please select your energy level.' }),
  sleep: z.string({ required_error: 'Please select your sleep quality.' }),
  focus: z.number().min(0).max(100),
  diet: z.string({ required_error: 'Please select your diet type.' }),
  stress: z.string({ required_error: 'Please select your stress level.' }),
  activity: z.string({ required_error: 'Please select your activity level.' }),
  workloadType: z.string({ required_error: 'Please select your workload type.' }),
});

type AssessmentFormProps = {
  onDataChange: (data: AssessmentData) => void;
  initialData: AssessmentData;
  isLoading: boolean;
};

const moods = [
  { value: 'Great', emoji: '😄' },
  { value: 'Good', emoji: '😊' },
  { value: 'Okay', emoji: '😐' },
  { value: 'Bad', emoji: '😟' },
  { value: 'Awful', emoji: '😠' },
];

const energyLevels = [
  { value: 'High', icon: <BatteryFull className="w-6 h-6" /> },
  { value: 'Medium', icon: <BatteryMedium className="w-6 h-6" /> },
  { value: 'Low', icon: <BatteryLow className="w-6 h-6" /> },
];

const sleepQualities = ['Good', 'Okay', 'Poor'];

const dietTypes = [
    { value: 'Balanced', icon: <Leaf className="w-6 h-6" />, description: "A variety of foods from all food groups." },
    { value: 'Vegetarian', icon: <Leaf className="w-6 h-6 text-green-500" />, description: "No meat, poultry, or fish." },
    { value: 'Keto', icon: <div className='text-lg font-bold'>K</div>, description: "Low-carb, high-fat diet." },
    { value: 'Other', icon: <ShieldQuestion className="w-6 h-6" />, description: "Another dietary pattern." },
];

const stressLevels = [
    { value: 'Low', icon: <Brain className="w-6 h-6" /> },
    { value: 'Moderate', icon: <Brain className="w-6 h-6" /> },
    { value: 'High', icon: <Brain className="w-6 h-6" /> },
];

const activityLevels = [
    { value: 'Sedentary', icon: <Activity className="w-6 h-6" /> },
    { value: 'Light', icon: <Dumbbell className="w-6 h-6" /> },
    { value: 'Moderate', icon: <Dumbbell className="w-6 h-6" /> },
    { value: 'Vigorous', icon: <Heart className="w-6 h-6" /> },
];

const workloadTypes = [
  { value: 'Work', icon: <Briefcase className="w-6 h-6" />, description: "Professional or job-related tasks." },
  { value: 'Study', icon: <Book className="w-6 h-6" />, description: "Educational or learning activities." },
  { value: 'Rest', icon: <Bed className="w-6 h-6" />, description: "Relaxing or taking a break." },
  { value: 'Other', icon: <ShieldQuestion className="w-6 h-6" />, description: "Other types of activities." },
]

export function AssessmentForm({ onDataChange, initialData, isLoading }: AssessmentFormProps) {
  const form = useForm<AssessmentData>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: initialData,
  });

  const watchedValues = form.watch();

  useEffect(() => {
    onDataChange(watchedValues);
  }, [watchedValues, onDataChange]);

  return (
    <Form {...form}>
      <form className="space-y-6">
        <FormField
          control={form.control}
          name="mood"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mood</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="flex justify-between"
                  disabled={isLoading}
                >
                  {moods.map(({ value, emoji }) => (
                    <FormItem key={value}>
                      <FormControl>
                        <RadioGroupItem value={value} className="sr-only" />
                      </FormControl>
                      <FormLabel className={cn("cursor-pointer text-3xl p-2 rounded-lg transition-all", field.value === value ? 'bg-primary/20 scale-125' : 'opacity-50 hover:opacity-100' )}>
                        {emoji}
                      </FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="sleep"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sleep Quality</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="grid grid-cols-3 gap-2"
                      disabled={isLoading}
                    >
                      {sleepQualities.map(quality => (
                        <FormItem key={quality}>
                          <FormControl>
                            <RadioGroupItem value={quality} className="sr-only" />
                          </FormControl>
                          <FormLabel className={cn("cursor-pointer text-center block p-2 border text-xs rounded-md transition-colors", field.value === quality ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted' )}>
                            {quality}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
            control={form.control}
            name="energy"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Energy</FormLabel>
                <FormControl>
                    <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="flex justify-around items-center h-[40px]"
                    disabled={isLoading}
                    >
                    {energyLevels.map(({ value, icon }) => (
                        <FormItem key={value}>
                        <FormControl>
                            <RadioGroupItem value={value} className="sr-only" />
                        </FormControl>
                        <FormLabel className={cn("cursor-pointer p-3 rounded-lg transition-all", field.value === value ? 'bg-primary/20 text-primary scale-110' : 'text-muted-foreground hover:text-foreground' )}>
                            {icon}
                        </FormLabel>
                        </FormItem>
                    ))}
                    </RadioGroup>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        
        <FormField
          control={form.control}
          name="workloadType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Primary Activity / Workload</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-4 gap-2"
                  disabled={isLoading}
                >
                  {workloadTypes.map(({ value, icon, description }) => (
                    <FormItem key={value}>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Card className={cn('cursor-pointer transition-all overflow-hidden', field.value === value ? 'border-primary' : '')}>
                            <CardContent className="p-0">
                              <FormControl>
                                <RadioGroupItem value={value} className="sr-only" />
                              </FormControl>
                              <FormLabel className={cn("cursor-pointer p-3 rounded-lg flex flex-col gap-2 items-center justify-center transition-all w-full h-full", field.value === value ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50' )}>
                                {icon}
                                <span className="text-xs">{value}</span>
                              </FormLabel>
                            </CardContent>
                          </Card>
                        </PopoverTrigger>
                        <PopoverContent className='w-40 text-sm'>
                          <p className="font-bold">{value}</p>
                          <p className='text-xs text-muted-foreground'>{description}</p>
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-6">

        <FormField
          control={form.control}
          name="diet"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Diet Type</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-2 gap-2"
                  disabled={isLoading}
                >
                  {dietTypes.map(({ value, icon, description }) => (
                     <FormItem key={value}>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Card className={cn('cursor-pointer transition-all overflow-hidden', field.value === value ? 'border-primary' : '')}>
                            <CardContent className="p-0">
                              <FormControl>
                                <RadioGroupItem value={value} className="sr-only" />
                              </FormControl>
                              <FormLabel className={cn("cursor-pointer p-3 rounded-lg flex flex-col gap-2 items-center justify-center transition-all w-full h-full", field.value === value ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50' )}>
                                {icon}
                                <span className='text-xs'>{value}</span>
                              </FormLabel>
                            </CardContent>
                          </Card>
                        </PopoverTrigger>
                        <PopoverContent className='w-40 text-sm'>
                          <p className="font-bold">{value}</p>
                          <p className='text-xs text-muted-foreground'>{description}</p>
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="stress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Stress Level</FormLabel>
              <FormControl>
                 <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-3 gap-2"
                  disabled={isLoading}
                >
                  {stressLevels.map(({value}) => (
                    <FormItem key={value}>
                      <FormControl>
                        <RadioGroupItem value={value} className="sr-only" />
                      </FormControl>
                      <FormLabel className={cn("cursor-pointer text-center block p-2 border text-xs rounded-md transition-colors", field.value === value ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted' )}>
                        {value}
                      </FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        </div>
        
        <FormField
          control={form.control}
          name="activity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Physical Activity</FormLabel>
              <FormControl>
                 <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-4 gap-2"
                  disabled={isLoading}
                >
                  {activityLevels.map(({value}) => (
                    <FormItem key={value}>
                      <FormControl>
                        <RadioGroupItem value={value} className="sr-only" />
                      </FormControl>
                      <FormLabel className={cn("cursor-pointer text-center block p-2 border rounded-md transition-colors text-xs", field.value === value ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted' )}>
                        {value}
                      </FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="focus"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between items-center">
                <FormLabel>Focus / Productivity</FormLabel>
                <span className="text-sm font-bold text-primary">{field.value}%</span>
              </div>
              <FormControl>
                <Slider
                  onValueChange={(value) => field.onChange(value[0])}
                  value={[field.value]}
                  max={100}
                  step={5}
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Removed the submit button as updates are now automatic */}
      </form>
    </Form>
  );
}
