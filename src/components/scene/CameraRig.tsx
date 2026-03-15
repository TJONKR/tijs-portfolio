'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTour } from '@/hooks/useTourState';
import { getIslandIndex } from '@/systems/TourEngine';
import { islands } from '@/data/islands';

const HOME_POS = new THREE.Vector3(0, 20, 30);
const HOME_LOOK = new THREE.Vector3(0, 0, 0);

export default function CameraRig() {
  const { camera } = useThree();
  const { state } = useTour();
  const targetPos = useRef(new THREE.Vector3().copy(HOME_POS));
  const targetLook = useRef(new THREE.Vector3().copy(HOME_LOOK));
  const currentLook = useRef(new THREE.Vector3().copy(HOME_LOOK));
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    const islandIdx = getIslandIndex(state);

    if (islandIdx >= 0) {
      const island = islands[islandIdx];
      // Orbit around island
      const orbitAngle = time.current * 0.15;
      const orbitRadius = 8;
      targetPos.current.set(
        island.position[0] + Math.cos(orbitAngle) * orbitRadius,
        5,
        island.position[2] + Math.sin(orbitAngle) * orbitRadius
      );
      targetLook.current.set(island.position[0], 1, island.position[2]);
    } else if (state === 'INTRO' || state === 'FINALE') {
      targetPos.current.copy(HOME_POS);
      targetLook.current.copy(HOME_LOOK);
    } else if (state === 'FREE') {
      // In free mode, do a slow global orbit
      const orbitAngle = time.current * 0.05;
      targetPos.current.set(
        Math.cos(orbitAngle) * 35,
        18,
        Math.sin(orbitAngle) * 35
      );
      targetLook.current.copy(HOME_LOOK);
    }

    // Smooth lerp
    camera.position.lerp(targetPos.current, delta * 1.2);
    currentLook.current.lerp(targetLook.current, delta * 1.5);
    camera.lookAt(currentLook.current);
  });

  return null;
}
