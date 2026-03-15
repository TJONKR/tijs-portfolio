'use client';

import dynamic from 'next/dynamic';
import HUD from './ui/HUD';
import DialogueBox from './ui/DialogueBox';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import SpaceInvaders from './easter-eggs/SpaceInvaders';

const Scene = dynamic(() => import('./scene/Scene'), { ssr: false });

export default function Experience() {
  const konamiActive = useKonamiCode();

  return (
    <div className="w-full h-full relative animate-fade-in">
      <Scene />
      <HUD />
      <DialogueBox />
      {konamiActive && <SpaceInvaders />}
    </div>
  );
}
