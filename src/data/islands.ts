export interface IslandData {
  id: string;
  name: string;
  color: string;
  secondaryColor: string;
  emoji: string;
  domain: string;
  url: string | null;
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
}

const RADIUS = 18;
const angleStep = (Math.PI * 2) / 7;

export const islands: IslandData[] = [
  {
    id: 'hypes',
    name: 'Hypes',
    color: '#ff6b35',
    secondaryColor: '#ef4444',
    emoji: '🎙️',
    domain: 'hypes.app',
    url: 'https://hypes-black.vercel.app',
    position: [Math.cos(0) * RADIUS, 0, Math.sin(0) * RADIUS],
    cameraPos: [Math.cos(0) * RADIUS + 6, 5, Math.sin(0) * RADIUS + 6],
    cameraLookAt: [Math.cos(0) * RADIUS, 1, Math.sin(0) * RADIUS],
  },
  {
    id: 'lerai',
    name: 'Lerai',
    color: '#7c3aed',
    secondaryColor: '#3b82f6',
    emoji: '🤖',
    domain: 'lerai.nl',
    url: 'https://lerai-platform.vercel.app',
    position: [Math.cos(angleStep) * RADIUS, 0, Math.sin(angleStep) * RADIUS],
    cameraPos: [Math.cos(angleStep) * RADIUS + 6, 5, Math.sin(angleStep) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep) * RADIUS, 1, Math.sin(angleStep) * RADIUS],
  },
  {
    id: 'tastebench',
    name: 'Taste Bench',
    color: '#ec4899',
    secondaryColor: '#f43f5e',
    emoji: '👅',
    domain: 'taste-bench.vercel.app',
    url: 'https://taste-bench.vercel.app',
    position: [Math.cos(angleStep * 2) * RADIUS, 0, Math.sin(angleStep * 2) * RADIUS],
    cameraPos: [Math.cos(angleStep * 2) * RADIUS + 6, 5, Math.sin(angleStep * 2) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep * 2) * RADIUS, 1, Math.sin(angleStep * 2) * RADIUS],
  },
  {
    id: 'oasis',
    name: 'The Oasis',
    color: '#10b981',
    secondaryColor: '#14b8a6',
    emoji: '🌴',
    domain: 'Coming soon',
    url: null,
    position: [Math.cos(angleStep * 3) * RADIUS, 0, Math.sin(angleStep * 3) * RADIUS],
    cameraPos: [Math.cos(angleStep * 3) * RADIUS + 6, 5, Math.sin(angleStep * 3) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep * 3) * RADIUS, 1, Math.sin(angleStep * 3) * RADIUS],
  },
  {
    id: 'bracker',
    name: 'Bracker',
    color: '#f59e0b',
    secondaryColor: '#f97316',
    emoji: '🏗️',
    domain: 'bracker.vercel.app',
    url: 'https://bracker.vercel.app',
    position: [Math.cos(angleStep * 4) * RADIUS, 0, Math.sin(angleStep * 4) * RADIUS],
    cameraPos: [Math.cos(angleStep * 4) * RADIUS + 6, 5, Math.sin(angleStep * 4) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep * 4) * RADIUS, 1, Math.sin(angleStep * 4) * RADIUS],
  },
  {
    id: 'megas',
    name: 'MEGAS',
    color: '#06b6d4',
    secondaryColor: '#3b82f6',
    emoji: '⚔️',
    domain: 'megas-qjrq.vercel.app',
    url: 'https://megas-qjrq.vercel.app',
    position: [Math.cos(angleStep * 5) * RADIUS, 0, Math.sin(angleStep * 5) * RADIUS],
    cameraPos: [Math.cos(angleStep * 5) * RADIUS + 6, 5, Math.sin(angleStep * 5) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep * 5) * RADIUS, 1, Math.sin(angleStep * 5) * RADIUS],
  },
  {
    id: 'tag',
    name: 'TAG',
    color: '#f5c842',
    secondaryColor: '#ffffff',
    emoji: '🏠',
    domain: 'tag.community',
    url: null,
    position: [Math.cos(angleStep * 6) * RADIUS, 0, Math.sin(angleStep * 6) * RADIUS],
    cameraPos: [Math.cos(angleStep * 6) * RADIUS + 6, 5, Math.sin(angleStep * 6) * RADIUS + 6],
    cameraLookAt: [Math.cos(angleStep * 6) * RADIUS, 1, Math.sin(angleStep * 6) * RADIUS],
  },
];
