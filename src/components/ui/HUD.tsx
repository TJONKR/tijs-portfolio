'use client';

import { useTour } from '@/hooks/useTourState';
import { getStopNumber } from '@/systems/TourEngine';

export default function HUD() {
  const { state } = useTour();
  const currentStop = getStopNumber(state);

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Top left - wordmark */}
      <div className="absolute top-6 left-6">
        <span className="text-white font-black text-xl tracking-widest drop-shadow-lg">TIJS</span>
      </div>

      {/* Bottom left - audio toggle placeholder */}
      <div className="absolute bottom-6 left-6 pointer-events-auto">
        <button className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/50 hover:border-white/60 transition-colors">
          🔇
        </button>
      </div>

      {/* Navigation dots */}
      {currentStop > 0 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {[1, 2, 3, 4, 5, 6, 7].map(i => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentStop
                  ? 'bg-white scale-125'
                  : i < currentStop
                  ? 'bg-white/60'
                  : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
