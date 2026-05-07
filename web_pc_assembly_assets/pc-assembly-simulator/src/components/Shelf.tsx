import React from 'react';
import * as THREE from 'three';

/**
 * A fictional shelf / surface for the PC case to sit on.
 * It's a simple dark platform underneath the case.
 */
const Shelf: React.FC = () => {
  // Case bounds from manifest:
  // min: [-6.0, -1.67, -0.485]
  // max: [0.645, 0.99, 4.585]
  // So the case bottom is at Y ≈ -1.67
  // We place the shelf just below that

  return (
    <group position={[-2.68, -1.75, 2.05]}>
      {/* Main shelf surface */}
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[10, 0.2, 8]} />
        <meshStandardMaterial
          color="#1a1b2e"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      {/* Subtle edge glow line - Top edge */}
      <mesh position={[0, 0.11, 4.02]}>
        <boxGeometry args={[10, 0.02, 0.08]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      {/* Front bottom edge */}
      <mesh position={[0, -0.09, 4.02]}>
        <boxGeometry args={[10, 0.02, 0.08]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

export default React.memo(Shelf);
