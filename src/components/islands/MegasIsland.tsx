'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';
import { Text } from '@react-three/drei';

const island = islands[5];

export default function MegasIsland() {
  const trophyRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (trophyRef.current) {
      trophyRef.current.rotation.y = clock.elapsedTime * 0.5;
      trophyRef.current.position.y = 3.5 + Math.sin(clock.elapsedTime * 1.5) * 0.2;
    }
  });

  return (
    <group position={island.position}>
      {/* Circular arena base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3.5, 3.5, 0.6, 32]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* Colosseum walls */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const x = Math.cos(angle) * 3;
        const z = Math.sin(angle) * 3;
        return (
          <mesh key={i} position={[x, 1.2, z]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[0.8, 2, 0.2]} />
            <meshStandardMaterial color={i % 2 === 0 ? island.color : island.secondaryColor} />
          </mesh>
        );
      })}

      {/* Floating trophy */}
      <mesh ref={trophyRef} position={[0, 3.5, 0]}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Leaderboard */}
      <group position={[0, 2.5, -2.5]} rotation={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[2, 1.5, 0.1]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <Text position={[0, 0.4, 0.06]} fontSize={0.18} color="#06b6d4" anchorX="center" font={undefined}>
          #1 Builder_42
        </Text>
        <Text position={[0, 0.1, 0.06]} fontSize={0.15} color="white" anchorX="center" font={undefined}>
          #2 CodeNinja
        </Text>
        <Text position={[0, -0.15, 0.06]} fontSize={0.15} color="white" anchorX="center" font={undefined}>
          #3 ShipperX
        </Text>
      </group>
    </group>
  );
}
