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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { BatteryFull, BatteryLow, BatteryMedium, Loader2 } from 'lucide-react';
import type { AssessmentData } from '@/lib/types';

export const assessmentSchema = z.object({
  mood: z.string({ required_error: 'Please select your mood.' }),
  energy: z.string({ required_error: 'Please select your energy level.' }),
  sleep: z.string({ required_error: 'Please select your sleep quality.' }),
  focus: z.number().min(0).max(100),
  workloadType: z.string({ required_error: 'Please select your workload.' }),
});

type AssessmentFormProps = {
  onSubmit: (data: AssessmentData) => void;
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

export function AssessmentForm({ onSubmit, isLoading }: AssessmentFormProps) {
  const form = useForm<AssessmentData>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      mood: 'Good',
      energy: 'Medium',
      sleep: 'Okay',
      focus: 75,
      workloadType: 'Work',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="mood"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Mood</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex justify-between"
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
        
        <FormField
          control={form.control}
          name="energy"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Energy</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex justify-between"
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
        
        <FormField
          control={form.control}
          name="sleep"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Sleep Quality (Last Night)</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-3 gap-2"
                >
                  {sleepQualities.map(quality => (
                    <FormItem key={quality}>
                      <FormControl>
                        <RadioGroupItem value={quality} className="sr-only" />
                      </FormControl>
                      <FormLabel className={cn("cursor-pointer text-center block p-2 border rounded-md transition-colors", field.value === quality ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted' )}>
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
          name="focus"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between items-center">
                <FormLabel>Focus Level</FormLabel>
                <span className="text-sm font-bold text-primary">{field.value}%</span>
              </div>
              <FormControl>
                <Slider
                  onValueChange={(value) => field.onChange(value[0])}
                  defaultValue={[field.value]}
                  max={100}
                  step={5}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="workloadType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Primary Activity Today</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your main activity" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Work">Work</SelectItem>
                  <SelectItem value="Study">Study</SelectItem>
                  <SelectItem value="Rest">Rest</SelectItem>
                  <SelectItem value="Exercise">Exercise</SelectItem>
                  <SelectItem value="Social">Social</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Generate BioForecast'
          )}
        </Button>
      </form>
    </Form>
  );
}
