'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { islands } from '@/data/islands';

const island = islands[2];

export default function TasteBenchIsland() {
  const chartRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (chartRef.current) {
      chartRef.current.rotation.y = clock.elapsedTime * 0.2;
    }
  });

  // 6-axis radar chart
  const axes = useMemo(() => {
    const points: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      points.push([Math.cos(angle) * 1.5, 0, Math.sin(angle) * 1.5]);
    }
    return points;
  }, []);

  return (
    <group position={island.position}>
      {/* Hexagonal platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3, 3.2, 0.8, 6]} />
        <meshStandardMaterial color={island.color} />
      </mesh>

      {/* 3D Radar chart */}
      <group ref={chartRef} position={[0, 2, 0]}>
        {/* Axes */}
        {axes.map((pos, i) => {
          const geo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(...pos),
          ]);
          const mat = new THREE.LineBasicMaterial({ color: 'white', transparent: true, opacity: 0.5 });
          const lineObj = new THREE.Line(geo, mat);
          return <primitive key={i} object={lineObj} />;
        })}
        {/* Data points */}
        {axes.map((pos, i) => {
          const r = 0.5 + Math.random() * 0.8;
          return (
            <mesh key={`dot-${i}`} position={[pos[0] * r, 0, pos[2] * r]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color={island.secondaryColor} emissive={island.secondaryColor} emissiveIntensity={0.5} />
            </mesh>
          );
        })}
        {/* Center sphere */}
        <mesh>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  );
}
