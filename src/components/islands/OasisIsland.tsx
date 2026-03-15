'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';

const island = islands[3];

function AgentDot({ basePos }: { basePos: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const speed = useMemo(() => 0.5 + Math.random() * 1, []);
  const radius = useMemo(() => 0.5 + Math.random() * 1.5, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed;
    ref.current.position.x = basePos[0] + Math.cos(t) * radius;
    ref.current.position.z = basePos[2] + Math.sin(t) * radius;
  });

  return (
    <mesh ref={ref} position={basePos}>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial color="white" emissive="white" emissiveIntensity={1} />
    </mesh>
  );
}

export default function OasisIsland() {
  return (
    <group position={island.position}>
      {/* Organic terrain */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3.2, 3.5, 0.8, 16]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* Hills */}
      <mesh position={[0.8, 0.7, 0.5]}>
        <sphereGeometry args={[0.8, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#34d399" />
      </mesh>
      <mesh position={[-1, 0.5, -0.5]}>
        <sphereGeometry args={[0.6, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#6ee7b7" />
      </mesh>
      <mesh position={[0, 0.6, -1.2]}>
        <sphereGeometry args={[0.5, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#a7f3d0" />
      </mesh>

      {/* Small trees */}
      {[[-1.5, 0.8, 1], [1.5, 0.8, -1], [0, 0.8, 1.5]].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.6, 4]} />
            <meshStandardMaterial color="#8B7355" />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <sphereGeometry args={[0.25, 6, 6]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
        </group>
      ))}

      {/* Tiny AI agent dots */}
      {Array.from({ length: 8 }).map((_, i) => (
        <AgentDot key={i} basePos={[
          (Math.random() - 0.5) * 4,
          1,
          (Math.random() - 0.5) * 4,
        ]} />
      ))}
    </group>
  );
}
