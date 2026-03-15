'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';

const island = islands[1];

export default function LeraiIsland() {
  const nodesRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!nodesRef.current) return;
    nodesRef.current.children.forEach((node, i) => {
      node.position.y = 2 + Math.sin(clock.elapsedTime * 1.5 + i * 1.2) * 0.3;
    });
  });

  const nodePositions: [number, number, number][] = [
    [0, 2, 0], [1.5, 2, 1], [-1.5, 2, 0.8], [0.5, 2, -1.3], [-1, 2, -1],
  ];

  return (
    <group position={island.position}>
      {/* Elevated platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.8, 3.2, 1.2, 6]} />
        <meshStandardMaterial color={island.color} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[2, 2, 0.3, 6]} />
        <meshStandardMaterial color={island.secondaryColor} transparent opacity={0.6} />
      </mesh>

      {/* Floating AI nodes */}
      <group ref={nodesRef}>
        {nodePositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color={island.color} emissive={island.color} emissiveIntensity={0.5} />
          </mesh>
        ))}
      </group>

      {/* Connection lines */}
      {nodePositions.slice(1).map((pos, i) => {
        const start = new THREE.Vector3(...nodePositions[0]);
        const end = new THREE.Vector3(...pos);
        const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
        const mat = new THREE.LineBasicMaterial({ color: island.secondaryColor, transparent: true, opacity: 0.4 });
        const lineObj = new THREE.Line(geo, mat);
        return <primitive key={i} object={lineObj} />;
      })}
    </group>
  );
}
