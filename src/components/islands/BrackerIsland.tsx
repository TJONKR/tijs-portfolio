'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';
import { Text } from '@react-three/drei';

const island = islands[4];

export default function BrackerIsland() {
  const xpRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (xpRef.current) {
      // XP bar filling animation
      const fill = (Math.sin(clock.elapsedTime * 0.5) + 1) / 2;
      xpRef.current.scale.x = 0.1 + fill * 0.9;
    }
  });

  return (
    <group position={island.position}>
      {/* Voxel/stepped platform */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5, 0.8, 5]} />
        <meshStandardMaterial color={island.color} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[4, 0.4, 4]} />
        <meshStandardMaterial color={island.secondaryColor} />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3, 0.3, 3]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* XP Bar floating */}
      <group position={[0, 3, 0]}>
        {/* Background */}
        <mesh>
          <boxGeometry args={[2.5, 0.3, 0.1]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        {/* Fill */}
        <mesh ref={xpRef} position={[-0.5, 0, 0.06]}>
          <boxGeometry args={[2.4, 0.25, 0.05]} />
          <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Level number */}
      <Text
        position={[0, 3.8, 0]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        LVL 42
      </Text>

      {/* Small voxel blocks scattered */}
      {[[-1.5, 1.3, 1.5], [1.8, 0.9, -1], [-1, 0.9, -1.8]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={i % 2 === 0 ? island.color : island.secondaryColor} />
        </mesh>
      ))}
    </group>
  );
}
