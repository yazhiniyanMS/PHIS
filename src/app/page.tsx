'use client';

import DashboardClient from '@/components/dashboard/dashboard-client';
import { useState } from 'react';
import { StartScreen } from '@/components/dashboard/start-screen';

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);

  const handleStart = () => {
    setIsStarted(true);
  };

  if (!isStarted) {
    return <StartScreen onStart={handleStart} />;
  }
  
  return (
    <main className="min-h-screen pt-16">
      <DashboardClient />
    </main>
  );
}
