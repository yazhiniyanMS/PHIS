
'use client';

import { StartScreen } from '@/components/dashboard/start-screen';
import { useRouter } from 'next/navigation';

const initialTwinConfig = {
    twinName: 'Apex',
    primaryGoal: 'Improve Energy',
    activityLevel: 'Moderate',
    healthStatus: 'Average',
};

export default function HomePage() {
  const router = useRouter();
  
  const handleStart = () => {
    try {
        // Set a default config so the AI twin page doesn't redirect.
        if (!localStorage.getItem('twinConfig')) {
            localStorage.setItem('twinConfig', JSON.stringify(initialTwinConfig));
        }
    } catch (e) {
        console.error("Failed to set item in localStorage", e);
    }
    router.push('/');
  }

  return (
    <main className="min-h-screen pt-16">
      <div className="container mx-auto py-12 h-[calc(100vh-8rem)]">
        <StartScreen onStart={handleStart} />
      </div>
    </main>
  );
}
