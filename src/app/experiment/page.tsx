'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, Settings } from 'lucide-react';


function TwinSettings() {

  return (
    <Card className="max-w-2xl mx-auto bg-card/70 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3">
            <Settings className="w-6 h-6 text-primary" />
            <div>
                <CardTitle className="font-headline">Twin Settings</CardTitle>
                <CardDescription>Customize your digital twin's parameters and goals.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col items-center justify-center h-48 text-center border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Twin customization options will be available here in a future update.</p>
            </div>
        </CardContent>
    </Card>
  );
}


export default function ExperimentPage() {
  return (
    <main className="min-h-screen pt-16">
      <div className="py-12 container mx-auto">
        <TwinSettings />
      </div>
    </main>
  );
}
