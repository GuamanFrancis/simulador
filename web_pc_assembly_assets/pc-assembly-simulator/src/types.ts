import * as THREE from 'three';

export type ComponentState = 'locked' | 'available' | 'installing' | 'installed';

export interface PCComponent {
  id: string;
  label: string;
  selectedName: string;
  file: string;
  requiredAfter: string | null;
  installOrder: number;
  startOffset: [number, number, number];
  interaction?: 'fade-in';
  icon: string;
}

export interface ComponentRuntime {
  component: PCComponent;
  state: ComponentState;
  model: THREE.Group | null;
  finalPosition: THREE.Vector3 | null;
}

export interface AssemblyState {
  components: ComponentRuntime[];
  currentStep: number;
  isAnimating: boolean;
}
