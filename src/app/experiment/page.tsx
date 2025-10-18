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
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, UserPlus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { initiateAnonymousSignIn, setDocumentNonBlocking } from '@/firebase';


const createTwinSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(1, { message: 'Please enter your age.' }),
  weight: z.coerce.number().min(1, { message: 'Please enter your weight.' }),
  height: z.coerce.number().min(1, { message: 'Please enter your height.' }),
  region: z.string().min(2, { message: 'Please enter your region.' }),
  foodType: z.enum(['Vegan', 'Vegetarian', 'Non-Vegetarian']),
  activityLevel: z.enum(['Sedentary', 'Moderate', 'Active']),
  goals: z.enum(['Stay Healthy', 'Build Muscle', 'Lose Fat', 'Boost Focus / Mental Energy']),
});

type CreateTwinFormValues = z.infer<typeof createTwinSchema>;

function CreateTwinForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<CreateTwinFormValues | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user } = useUser();

  const form = useForm<CreateTwinFormValues>({
    resolver: zodResolver(createTwinSchema),
    defaultValues: {
      name: 'User',
      age: 30,
      weight: 70,
      height: 175,
      region: 'California, USA',
      foodType: 'Non-Vegetarian',
      activityLevel: 'Moderate',
      goals: 'Stay Healthy',
    },
  });

  const onSubmit = (data: CreateTwinFormValues) => {
    setIsLoading(true);
    setFormData(data); // Store form data
    initiateAnonymousSignIn(auth); // Trigger anonymous sign-in
  };
  
  useEffect(() => {
    // This effect runs when the user is authenticated and form data is available
    if (user && formData && firestore) {
      const userDocRef = doc(firestore, 'users', user.uid);
      
      setDocumentNonBlocking(userDocRef, formData, { merge: true });

      toast({
          title: "Digital Twin Created!",
          description: "Redirecting you to the main dashboard.",
      });

      // Redirect to dashboard
      router.push('/');
      setIsLoading(false);
      setFormData(null); // Reset form data
    }
  }, [user, formData, firestore, router, toast]);

  return (
    <Card className="max-w-2xl mx-auto bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3">
            <UserPlus className="w-6 h-6 text-primary" />
            <div>
                <CardTitle className="font-headline">Create Your Twin</CardTitle>
                <CardDescription>Fill out your profile to generate your digital twin.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 30" {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weight (kg)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 70" {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="height"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Height (cm)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 175" {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>

                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Region</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., California, USA" {...field} />
                      </FormControl>
                       <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="foodType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Food Type</FormLabel>
                        <FormControl>
                           <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex space-x-4"
                            >
                            <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                <RadioGroupItem value="Vegan" />
                                </FormControl>
                                <FormLabel className="font-normal">Vegan</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                <RadioGroupItem value="Vegetarian" />
                                </FormControl>
                                <FormLabel className="font-normal">Vegetarian</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                <RadioGroupItem value="Non-Vegetarian" />
                                </FormControl>
                                <FormLabel className="font-normal">Non-Vegetarian</FormLabel>
                            </FormItem>
                            </RadioGroup>
                        </FormControl>
                       <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="activityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Activity Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your activity level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Sedentary">Sedentary</SelectItem>
                          <SelectItem value="Moderate">Moderate</SelectItem>
                          <SelectItem value="Active">Active</SelectItem>
                        </SelectContent>
                      </Select>
                       <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="goals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Goals</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your primary goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Stay Healthy">Stay Healthy</SelectItem>
                          <SelectItem value="Build Muscle">Build Muscle</SelectItem>
                          <SelectItem value="Lose Fat">Lose Fat</SelectItem>
                          <SelectItem value="Boost Focus / Mental Energy">Boost Focus / Mental Energy</SelectItem>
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
                        Creating Your Twin...
                        </>
                    ) : (
                        'Create Twin'
                    )}
                </Button>
              </form>
            </Form>
        </CardContent>
    </Card>
  );
}


export default function ExperimentPage() {
  return (
    <main className="min-h-screen pt-16">
      <div className="py-12 container mx-auto">
        <CreateTwinForm />
      </div>
    </main>
  );
}
