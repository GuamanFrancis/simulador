import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import PCPart from './PCPart';
import Shelf from './Shelf';
import { ASSEMBLY_SEQUENCE } from '../data/components';
import type { ComponentState } from '../types';

interface SceneProps {
  states: Record<string, ComponentState>;
  onInstallComplete: (id: string) => void;
}

/**
 * Replicate the exact lighting from threejs_preview.html:
 * scene.add(new THREE.HemisphereLight(0xffffff, 0x222244, 2.2));
 * Plus subtle directional lights for definition.
 */
const Lights: React.FC = () => (
  <>
    <hemisphereLight
      color="#ffffff"
      groundColor="#222244"
      intensity={2.2}
    />
    <directionalLight
      position={[5, -5, 8]}
      intensity={0.8}
    />
    <directionalLight
      position={[-3, 3, 4]}
      intensity={0.3}
    />
  </>
);

const LoadingFallback: React.FC = () => (
  <mesh>
    <boxGeometry args={[0.5, 0.5, 0.5]} />
    <meshStandardMaterial color="#4466ff" wireframe />
  </mesh>
);

// Center of the case model from the manifest
const CASE_CENTER = new THREE.Vector3(-2.68, -0.34, 2.05);

/**
 * Ensures camera points to CASE_CENTER
 */
const CameraSetup: React.FC = () => {
  const { camera } = useThree();

  useEffect(() => {
    // Relying on default camera.up = (0, 1, 0)
    camera.lookAt(CASE_CENTER);
    camera.updateProjectionMatrix();
  }, [camera]);

  return null;
};

// Fixed polar angle: 90 degrees = Math.PI / 2 (looking straight horizontally).
// Math.PI / 2.2 gives a slightly elevated view looking slightly down at the case.
const FIXED_POLAR = Math.PI / 2.2;

const Scene: React.FC<SceneProps> = ({ states, onInstallComplete }) => {
  return (
    <Canvas
      camera={{
        position: [0, 4, 12],
        fov: 40,
        near: 0.1,
        far: 1000,
      }}
      gl={{
        antialias: true,
        toneMapping: THREE.NoToneMapping,
      }}
    >
      <color attach="background" args={['#101116']} />
      <CameraSetup />
      <Lights />

      <Suspense fallback={<LoadingFallback />}>
        {ASSEMBLY_SEQUENCE.map((comp) => (
          <PCPart
            key={comp.id}
            component={comp}
            state={states[comp.id]}
            onInstallComplete={onInstallComplete}
          />
        ))}
      </Suspense>

      <Shelf />

      <OrbitControls
        target={CASE_CENTER}
        enableDamping
        dampingFactor={0.08}
        minDistance={6}
        maxDistance={16}
        enablePan={false}
        enableZoom={true}
        autoRotate={false}
        minPolarAngle={FIXED_POLAR}
        maxPolarAngle={FIXED_POLAR}
      />
    </Canvas>
  );
};

export default React.memo(Scene);
