'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AvatarProps {
  position: [number, number, number];
}

export default function Avatar({ position }: AvatarProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    // Idle bob
    groupRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 2) * 0.15;
    // Gentle sway
    groupRef.current.rotation.z = Math.sin(clock.elapsedTime * 1.5) * 0.05;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Body - pill/capsule shape */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.35, 0.6, 8, 16]} />
        <meshStandardMaterial color="#c4b5fd" /> {/* lavender */}
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#fde68a" /> {/* warm skin */}
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.1, 0.9, 0.3]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Right eye */}
      <mesh position={[0.1, 0.9, 0.3]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Smile - curved tube */}
      <mesh position={[0, 0.78, 0.3]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.08, 0.02, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Gold pendant on chest */}
      <mesh position={[0, 0.1, 0.35]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.45, 0.05, 0]} rotation={[0, 0, 0.3]}>
        <capsuleGeometry args={[0.1, 0.3, 6, 8]} />
        <meshStandardMaterial color="#c4b5fd" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.45, 0.05, 0]} rotation={[0, 0, -0.3]}>
        <capsuleGeometry args={[0.1, 0.3, 6, 8]} />
        <meshStandardMaterial color="#c4b5fd" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.15, -0.65, 0]}>
        <capsuleGeometry args={[0.1, 0.2, 6, 8]} />
        <meshStandardMaterial color="#c4b5fd" />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.15, -0.65, 0]}>
        <capsuleGeometry args={[0.1, 0.2, 6, 8]} />
        <meshStandardMaterial color="#c4b5fd" />
      </mesh>
    </group>
  );
}
