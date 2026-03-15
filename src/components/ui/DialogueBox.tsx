'use client';

import { useTour } from '@/hooks/useTourState';
import { getDialogueIndex, getIslandIndex } from '@/systems/TourEngine';
import { tourDialogue } from '@/data/dialogue';
import { islands } from '@/data/islands';

export default function DialogueBox() {
  const { state, next, skip } = useTour();
  const dialogueIdx = getDialogueIndex(state);
  const islandIdx = getIslandIndex(state);

  if (dialogueIdx < 0 || state === 'FREE') return null;

  const dialogue = tourDialogue[dialogueIdx];
  const island = islandIdx >= 0 ? islands[islandIdx] : null;

  return (
    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 animate-slide-up pointer-events-auto" style={{ maxWidth: '560px', width: '90%' }}>
      <div className="bg-white rounded-2xl shadow-2xl p-6 relative">
        {/* Speaker label */}
        <div className="absolute -top-3 left-6 bg-[#0a0a0a] text-white text-xs font-bold px-3 py-1 rounded-full">
          {dialogue.speaker}
        </div>

        {/* Dialogue text */}
        <p className="text-gray-800 text-sm md:text-base leading-relaxed mt-1 mb-4">
          {dialogue.text}
        </p>

        {/* Island link */}
        {island && (
          <div className="mb-3">
            {island.url ? (
              <a
                href={island.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full transition-colors"
                style={{ backgroundColor: island.color + '20', color: island.color }}
              >
                {island.domain} <span>Visit →</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-gray-400 px-4 py-1.5 rounded-full bg-gray-100">
                {island.domain}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={skip}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Skip tour
          </button>
          <button
            onClick={next}
            className="bg-[#0a0a0a] text-white text-sm font-medium px-6 py-2 rounded-full hover:bg-[#222] transition-colors"
          >
            {state === 'FINALE' ? 'Explore freely' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
