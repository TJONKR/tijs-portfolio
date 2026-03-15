'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Cloud({ position, scale }: { position: [number, number, number]; scale: number }) {
  const ref = useRef<THREE.Group>(null);
  const speed = useMemo(() => 0.3 + Math.random() * 0.4, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.x += delta * speed;
    if (ref.current.position.x > 50) ref.current.position.x = -50;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 8, 8]} />
        <meshStandardMaterial color="white" transparent opacity={0.8} />
      </mesh>
      <mesh position={[1.2, -0.2, 0]}>
        <sphereGeometry args={[1.2, 8, 8]} />
        <meshStandardMaterial color="white" transparent opacity={0.75} />
      </mesh>
      <mesh position={[-1.0, -0.1, 0.3]}>
        <sphereGeometry args={[1.0, 8, 8]} />
        <meshStandardMaterial color="white" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function Clouds() {
  const clouds = useMemo(() =>
    Array.from({ length: 10 }, () => ({
      position: [
        -40 + Math.random() * 80,
        12 + Math.random() * 8,
        -30 + Math.random() * 60,
      ] as [number, number, number],
      scale: 0.8 + Math.random() * 1.2,
    }))
  , []);

  return (
    <>
      {clouds.map((c, i) => (
        <Cloud key={i} position={c.position} scale={c.scale} />
      ))}
    </>
  );
}
