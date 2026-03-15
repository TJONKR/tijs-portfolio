'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';

const island = islands[6];

export default function TagIsland() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = 2 + Math.sin(clock.elapsedTime * 2) * 0.5;
    }
  });

  return (
    <group position={island.position}>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3, 3.3, 0.8, 8]} />
        <meshStandardMaterial color="#d4a46a" />
      </mesh>

      {/* Building body */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[2.5, 2.5, 2]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 3.5, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.2, 1.2, 4]} />
        <meshStandardMaterial color="#d97706" />
      </mesh>

      {/* Windows */}
      {[[-0.6, 2, 1.01], [0.6, 2, 1.01], [-0.6, 1.2, 1.01], [0.6, 1.2, 1.01]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <planeGeometry args={[0.4, 0.5]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Door */}
      <mesh position={[0, 0.9, 1.01]}>
        <planeGeometry args={[0.5, 0.8]} />
        <meshStandardMaterial color="#92400e" />
      </mesh>

      {/* Warm interior light */}
      <pointLight
        ref={lightRef}
        position={[0, 1.5, 0]}
        color="#fbbf24"
        intensity={2}
        distance={5}
      />
    </group>
  );
}
