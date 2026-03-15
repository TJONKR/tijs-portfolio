'use client';
import { TourState } from '@/systems/TourEngine';
import { createContext, useContext } from 'react';

export interface TourStore {
  state: TourState;
  setState: (s: TourState) => void;
  next: () => void;
  skip: () => void;
}

export const TourContext = createContext<TourStore>({
  state: 'SPLASH',
  setState: () => {},
  next: () => {},
  skip: () => {},
});

export const useTour = () => useContext(TourContext);
