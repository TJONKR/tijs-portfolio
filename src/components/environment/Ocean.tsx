'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Ocean() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position;
    const t = clock.elapsedTime;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getY(i); // PlaneGeometry Y maps to world Z when rotated
      pos.setZ(i, Math.sin(x * 0.3 + t * 0.8) * 0.2 + Math.cos(z * 0.4 + t * 0.6) * 0.15);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
      <planeGeometry args={[160, 160, 80, 80]} />
      <meshStandardMaterial
        color="#5ec6d4"
        transparent
        opacity={0.85}
        roughness={0.1}
        metalness={0.1}
      />
    </mesh>
  );
}
