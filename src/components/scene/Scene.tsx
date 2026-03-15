'use client';

import { Canvas } from '@react-three/fiber';
import World from './World';
import CameraRig from './CameraRig';

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 20, 30], fov: 50, near: 0.1, far: 200 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{ background: '#87CEEB' }}
    >
      <CameraRig />
      <World />
    </Canvas>
  );
}
