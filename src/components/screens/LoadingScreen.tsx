'use client';

import { useEffect } from 'react';
import { useTour } from '@/hooks/useTourState';

export default function LoadingScreen() {
  const { next } = useTour();

  useEffect(() => {
    const timer = setTimeout(next, 2500);
    return () => clearTimeout(timer);
  }, [next]);

  return (
    <div className="absolute inset-0 z-50 bg-[#0a0a0a] flex flex-col items-center justify-center">
      <div className="text-6xl animate-pulse-glow mb-8">⚡</div>
      <p className="text-white/40 text-sm tracking-[0.2em] uppercase">
        Loading worlds...
      </p>
    </div>
  );
}
