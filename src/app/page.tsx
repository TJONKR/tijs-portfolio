'use client';

import { useState, useCallback, useMemo } from 'react';
import { TourState, getNextState } from '@/systems/TourEngine';
import { TourContext } from '@/hooks/useTourState';
import SplashScreen from '@/components/screens/SplashScreen';
import LoadingScreen from '@/components/screens/LoadingScreen';
import Experience from '@/components/Experience';

export default function Home() {
  const [tourState, setTourState] = useState<TourState>('SPLASH');

  const next = useCallback(() => {
    setTourState(prev => getNextState(prev));
  }, []);

  const skip = useCallback(() => {
    setTourState('FREE');
  }, []);

  const tourStore = useMemo(() => ({
    state: tourState,
    setState: setTourState,
    next,
    skip,
  }), [tourState, next, skip]);

  return (
    <TourContext.Provider value={tourStore}>
      <div className="w-screen h-screen relative">
        {tourState === 'SPLASH' && <SplashScreen />}
        {tourState === 'LOADING' && <LoadingScreen />}
        {tourState !== 'SPLASH' && tourState !== 'LOADING' && <Experience />}
      </div>
    </TourContext.Provider>
  );
}
