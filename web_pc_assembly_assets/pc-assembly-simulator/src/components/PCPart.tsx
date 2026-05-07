import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { PCComponent, ComponentState } from '../types';

interface PCPartProps {
  component: PCComponent;
  state: ComponentState;
  onInstallComplete: (id: string) => void;
}

const PCPart: React.FC<PCPartProps> = ({ component, state, onInstallComplete }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const { scene } = useGLTF(component.file);

  const animProgress = useRef(0);
  const isAnimatingRef = useRef(false);
  const hasInitialized = useRef(false);

  // The start offset from the asset-map (where the component comes FROM)
  const startOffset = useRef(new THREE.Vector3(...component.startOffset));

  // Initialize: place case visible, others hidden
  useEffect(() => {
    if (!groupRef.current || hasInitialized.current) return;
    hasInitialized.current = true;

    if (component.installOrder === 0) {
      // Case: show immediately in final position (offset 0,0,0)
      groupRef.current.visible = true;
      groupRef.current.position.set(0, 0, 0);
      return;
    }

    if (component.interaction === 'fade-in') {
      // Cables: start fully transparent
      groupRef.current.visible = false;
      groupRef.current.position.set(0, 0, 0);
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mat = (child.material as THREE.MeshStandardMaterial).clone();
          mat.transparent = true;
          mat.opacity = 0;
          child.material = mat;
        }
      });
    } else {
      // Regular parts: start at offset position, hidden
      groupRef.current.visible = false;
      groupRef.current.position.copy(startOffset.current);
    }
  }, [scene, component]);

  // React to state changes
  useEffect(() => {
    if (!groupRef.current) return;

    if (state === 'installing') {
      groupRef.current.visible = true;
      animProgress.current = 0;
      isAnimatingRef.current = true;

      if (component.interaction === 'fade-in') {
        // Cables start at final pos but invisible
        groupRef.current.position.set(0, 0, 0);
      } else {
        // Start from offset
        groupRef.current.position.copy(startOffset.current);
      }
    } else if (state === 'installed') {
      groupRef.current.visible = true;
      isAnimatingRef.current = false;
      groupRef.current.position.set(0, 0, 0);
      if (component.interaction === 'fade-in') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            mat.opacity = 1;
          }
        });
      }
    }
  }, [state, scene, component]);

  // Animation loop
  useFrame((_, delta) => {
    if (!isAnimatingRef.current || !groupRef.current) return;

    const duration = 1.4;
    animProgress.current += delta / duration;

    if (animProgress.current >= 1) {
      animProgress.current = 1;
      isAnimatingRef.current = false;

      if (component.interaction === 'fade-in') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            mat.opacity = 1;
          }
        });
      } else {
        groupRef.current.position.set(0, 0, 0);
      }

      onInstallComplete(component.id);
      return;
    }

    // Ease-out cubic
    const t = animProgress.current;
    const eased = 1 - Math.pow(1 - t, 3);

    if (component.interaction === 'fade-in') {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mat = child.material as THREE.MeshStandardMaterial;
          mat.opacity = eased;
        }
      });
    } else {
      // Lerp from startOffset toward (0,0,0)
      groupRef.current.position.lerpVectors(startOffset.current, new THREE.Vector3(0, 0, 0), eased);
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
};

export default React.memo(PCPart);
