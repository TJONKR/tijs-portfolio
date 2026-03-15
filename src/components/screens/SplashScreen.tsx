'use client';

import { useTour } from '@/hooks/useTourState';

export default function SplashScreen() {
  const { next } = useTour();

  return (
    <div className="absolute inset-0 z-50 bg-[#0a0a0a] flex flex-col items-center justify-center animate-fade-in">
      {/* Subtle gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]" />

      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tight leading-none mb-4">
          TIJS
          <br />
          NIEUWBOER
        </h1>
        <p className="text-lg md:text-xl text-white/50 tracking-[0.3em] uppercase mb-16">
          Builder. Founder. Maker.
        </p>

        <button
          onClick={next}
          className="group relative w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-white/30 hover:border-white/70 transition-all duration-500 flex items-center justify-center mx-auto"
        >
          <span className="text-white text-lg md:text-xl font-medium tracking-wide">
            ENTER ⚡
          </span>
          <div className="absolute inset-0 rounded-full border border-white/10 scale-110 group-hover:scale-125 transition-transform duration-700" />
        </button>
      </div>
    </div>
  );
}
