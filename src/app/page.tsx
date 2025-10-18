'use client';

import { useRouter } from 'next/navigation';
import { StartScreen } from '@/components/dashboard/start-screen';

export default function Home() {
  const router = useRouter();

  const handleStart = () => {
    router.push('/experiment');
  };

  return <StartScreen onStart={handleStart} />;
}
