export type TourState =
  | 'SPLASH'
  | 'LOADING'
  | 'INTRO'
  | 'STOP_1'
  | 'STOP_2'
  | 'STOP_3'
  | 'STOP_4'
  | 'STOP_5'
  | 'STOP_6'
  | 'STOP_7'
  | 'FINALE'
  | 'FREE';

const TOUR_SEQUENCE: TourState[] = [
  'SPLASH',
  'LOADING',
  'INTRO',
  'STOP_1',
  'STOP_2',
  'STOP_3',
  'STOP_4',
  'STOP_5',
  'STOP_6',
  'STOP_7',
  'FINALE',
  'FREE',
];

export function getNextState(current: TourState): TourState {
  const idx = TOUR_SEQUENCE.indexOf(current);
  if (idx === -1 || idx >= TOUR_SEQUENCE.length - 1) return 'FREE';
  return TOUR_SEQUENCE[idx + 1];
}

export function getDialogueIndex(state: TourState): number {
  switch (state) {
    case 'INTRO': return 0;
    case 'STOP_1': return 1;
    case 'STOP_2': return 2;
    case 'STOP_3': return 3;
    case 'STOP_4': return 4;
    case 'STOP_5': return 5;
    case 'STOP_6': return 6;
    case 'STOP_7': return 7;
    case 'FINALE': return 8;
    default: return -1;
  }
}

export function getIslandIndex(state: TourState): number {
  switch (state) {
    case 'STOP_1': return 0;
    case 'STOP_2': return 1;
    case 'STOP_3': return 2;
    case 'STOP_4': return 3;
    case 'STOP_5': return 4;
    case 'STOP_6': return 5;
    case 'STOP_7': return 6;
    default: return -1;
  }
}

export function getStopNumber(state: TourState): number {
  const match = state.match(/STOP_(\d)/);
  return match ? parseInt(match[1]) : -1;
}
