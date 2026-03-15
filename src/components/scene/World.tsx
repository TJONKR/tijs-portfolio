'use client';

import Ocean from '../environment/Ocean';
import Sky from '../environment/Sky';
import Clouds from '../environment/Clouds';
import Particles from '../environment/Particles';
import HypesIsland from '../islands/HypesIsland';
import LeraiIsland from '../islands/LeraiIsland';
import TasteBenchIsland from '../islands/TasteBenchIsland';
import OasisIsland from '../islands/OasisIsland';
import BrackerIsland from '../islands/BrackerIsland';
import MegasIsland from '../islands/MegasIsland';
import TagIsland from '../islands/TagIsland';
import Avatar from './Avatar';
import { islands } from '@/data/islands';
import { useTour } from '@/hooks/useTourState';
import { getIslandIndex } from '@/systems/TourEngine';

function CentralPlatform() {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh>
        <cylinderGeometry args={[3, 3.5, 1, 32]} />
        <meshStandardMaterial color="#e8d5b7" />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Trees() {
  const treePositions: [number, number, number][] = [
    [5, 0, 3], [-4, 0, 6], [3, 0, -5], [-6, 0, -3],
    [8, 0, -8], [-9, 0, 5], [7, 0, 9], [-8, 0, -9],
  ];

  return (
    <>
      {treePositions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.1, 0.15, 1.6, 6]} />
            <meshStandardMaterial color="#8B7355" />
          </mesh>
          <mesh position={[0, 2, 0]}>
            <coneGeometry args={[0.8, 1.5, 6]} />
            <meshStandardMaterial color="#4ade80" />
          </mesh>
          <mesh position={[0, 2.8, 0]}>
            <coneGeometry args={[0.5, 1, 6]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
        </group>
      ))}
    </>
  );
}

export default function World() {
  const { state } = useTour();
  const islandIdx = getIslandIndex(state);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color="#fff5e6" />
      <directionalLight
        position={[20, 30, 10]}
        intensity={1.2}
        color="#fff0d4"
        castShadow
      />
      <directionalLight position={[-10, 15, -10]} intensity={0.3} color="#87ceeb" />

      {/* Environment */}
      <Sky />
      <Ocean />
      <Clouds />
      <Particles />
      <Trees />

      {/* Central platform */}
      <CentralPlatform />

      {/* Islands */}
      <HypesIsland />
      <LeraiIsland />
      <TasteBenchIsland />
      <OasisIsland />
      <BrackerIsland />
      <MegasIsland />
      <TagIsland />

      {/* Avatar on current island */}
      {islandIdx >= 0 && (
        <Avatar position={[
          islands[islandIdx].position[0],
          islands[islandIdx].position[1] + 2,
          islands[islandIdx].position[2]
        ]} />
      )}
      {(state === 'INTRO' || state === 'FINALE') && (
        <Avatar position={[0, 1.5, 0]} />
      )}

      {/* Island point lights */}
      {islands.map((island) => (
        <pointLight
          key={island.id}
          position={[island.position[0], 4, island.position[2]]}
          color={island.color}
          intensity={2}
          distance={10}
        />
      ))}

      {/* Fog */}
      <fog attach="fog" args={['#c8e6f0', 30, 80]} />
    </>
  );
}
