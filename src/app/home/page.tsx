
'use client';

import { StartScreen } from '@/components/dashboard/start-screen';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  
  const handleStart = () => {
    try {
        // We set a flag to indicate the user has passed the start screen.
        localStorage.setItem('hasStarted', 'true');
    } catch (e) {
        console.error("Failed to set item in localStorage", e);
    }
    router.push('/');
  }

  return <StartScreen onStart={handleStart} />;
}
