import { useState, useCallback, useRef } from 'react';
import type { ComponentState } from '../types';
import { ASSEMBLY_SEQUENCE } from '../data/components';

interface AssemblyHookState {
  states: Record<string, ComponentState>;
  currentStep: number;
  isAnimating: boolean;
  installedCount: number;
  totalCount: number;
}

export function useAssembly() {
  const totalCount = ASSEMBLY_SEQUENCE.length;

  const buildInitialStates = useCallback((): Record<string, ComponentState> => {
    const s: Record<string, ComponentState> = {};
    ASSEMBLY_SEQUENCE.forEach((comp, i) => {
      if (i === 0) {
        // Case is always installed first (base)
        s[comp.id] = 'installed';
      } else if (i === 1) {
        s[comp.id] = 'available';
      } else {
        s[comp.id] = 'locked';
      }
    });
    return s;
  }, []);

  const [states, setStates] = useState<Record<string, ComponentState>>(buildInitialStates);
  const [currentStep, setCurrentStep] = useState(1); // step 0 (case) is already done
  const [isAnimating, setIsAnimating] = useState(false);
  const isAnimatingRef = useRef(false);

  const installedCount = Object.values(states).filter((s) => s === 'installed').length;

  const canInstall = useCallback(
    (id: string): boolean => {
      if (isAnimating) return false;
      return states[id] === 'available';
    },
    [states, isAnimating]
  );

  const completeInstall = useCallback(
    (id: string) => {
      if (!isAnimatingRef.current) return;
      isAnimatingRef.current = false;
      setIsAnimating(false);
      
      setStates((prev) => {
        if (prev[id] === 'installed') return prev;
        const next = { ...prev, [id]: 'installed' as ComponentState };

        // Find the next step
        const nextStepIndex = currentStep + 1;
        if (nextStepIndex < ASSEMBLY_SEQUENCE.length) {
          const nextComp = ASSEMBLY_SEQUENCE[nextStepIndex];
          // Check if the dependency is met
          const dep = nextComp.requiredAfter;
          if (!dep || next[dep] === 'installed') {
            next[nextComp.id] = 'available';
          }
        }

        return next;
      });
      setCurrentStep((prev) => prev + 1);
    },
    [currentStep]
  );

  const startInstall = useCallback(
    (id: string) => {
      if (!canInstall(id)) return;
      setIsAnimating(true);
      isAnimatingRef.current = true;
      setStates((prev) => ({ ...prev, [id]: 'installing' }));
      
      // Failsafe en caso de que WebGL falle o no haya focus en la pestaña
      setTimeout(() => {
        if (isAnimatingRef.current) {
          completeInstall(id);
        }
      }, 2500);
    },
    [canInstall, completeInstall]
  );

  const reset = useCallback(() => {
    setStates(buildInitialStates());
    setCurrentStep(1);
    setIsAnimating(false);
    isAnimatingRef.current = false;
  }, [buildInitialStates]);

  const state: AssemblyHookState = {
    states,
    currentStep,
    isAnimating,
    installedCount,
    totalCount,
  };

  return {
    ...state,
    canInstall,
    startInstall,
    completeInstall,
    reset,
  };
}
