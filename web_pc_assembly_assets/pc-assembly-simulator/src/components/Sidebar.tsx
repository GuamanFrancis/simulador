import React, { useState } from 'react';
import ComponentCard from './ComponentCard';
import { ASSEMBLY_SEQUENCE } from '../data/components';
import type { ComponentState } from '../types';

interface SidebarProps {
  states: Record<string, ComponentState>;
  canInstall: (id: string) => boolean;
  onInstall: (id: string) => void;
  installedCount: number;
  totalCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({
  states,
  canInstall,
  onInstall,
  installedCount,
  totalCount,
}) => {
  const [activeId, setActiveId] = useState<string | null>(
    // Default to the first available component
    ASSEMBLY_SEQUENCE.find((c) => states[c.id] === 'available')?.id ?? null
  );

  // Auto-select the next available when state changes
  const nextAvailable = ASSEMBLY_SEQUENCE.find((c) => states[c.id] === 'available');

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <h2>📋 Componentes</h2>
        <div className="sidebar-progress-text">
          {installedCount}/{totalCount} instalados
        </div>
      </div>

      <div className="component-list">
        {ASSEMBLY_SEQUENCE.map((comp) => (
          <ComponentCard
            key={comp.id}
            component={comp}
            state={states[comp.id]}
            isActive={activeId === comp.id}
            canInstall={canInstall(comp.id)}
            onInstall={() => onInstall(comp.id)}
            onSelect={() => setActiveId(activeId === comp.id ? null : comp.id)}
          />
        ))}
      </div>

      {installedCount === totalCount && (
        <div className="assembly-complete" id="assembly-complete">
          <div className="complete-icon">🎉</div>
          <h3>¡Ensamblaje Completo!</h3>
          <p>Tu PC ha sido ensamblada exitosamente.</p>
        </div>
      )}

      {nextAvailable && activeId !== nextAvailable.id && (
        <button
          className="next-step-hint"
          onClick={() => setActiveId(nextAvailable.id)}
        >
          Siguiente: {nextAvailable.icon} {nextAvailable.label}
        </button>
      )}
    </aside>
  );
};

export default React.memo(Sidebar);
