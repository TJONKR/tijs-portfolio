'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';

const island = islands[0];

export default function HypesIsland() {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ringsRef.current) return;
    ringsRef.current.children.forEach((ring, i) => {
      const s = 1 + Math.sin(clock.elapsedTime * 2 + i * 0.8) * 0.2;
      ring.scale.set(s, s, s);
    });
  });

  return (
    <group position={island.position}>
      {/* Oval track base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3, 3.5, 0.8, 32]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* Track markings - torus */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.08, 8, 32]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Finish arch */}
      <mesh position={[2, 1.5, 0]}>
        <boxGeometry args={[0.15, 2, 0.15]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[-2, 1.5, 0]}>
        <boxGeometry args={[0.15, 2, 0.15]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[4.15, 0.15, 0.15]} />
        <meshStandardMaterial color={island.secondaryColor} />
      </mesh>

      {/* Floating phone (box) */}
      <mesh position={[0, 2.5, 1]} rotation={[0, 0.3, 0.1]}>
        <boxGeometry args={[0.5, 0.9, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Waveform rings */}
      <group ref={ringsRef} position={[0, 1.5, -1]}>
        {[0, 1, 2].map(i => (
          <mesh key={i} position={[0, 0, 0]}>
            <torusGeometry args={[0.5 + i * 0.4, 0.03, 8, 24]} />
            <meshStandardMaterial color={island.color} transparent opacity={0.6 - i * 0.15} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
