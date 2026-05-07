import React from 'react';
import type { PCComponent, ComponentState } from '../types';

interface ComponentCardProps {
  component: PCComponent;
  state: ComponentState;
  isActive: boolean;
  canInstall: boolean;
  onInstall: () => void;
  onSelect: () => void;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  component,
  state,
  isActive,
  canInstall,
  onInstall,
  onSelect,
}) => {
  const stateLabels: Record<ComponentState, string> = {
    locked: 'Bloqueado',
    available: 'Disponible',
    installing: 'Instalando...',
    installed: 'Instalado',
  };

  const stateIcons: Record<ComponentState, string> = {
    locked: '🔒',
    available: '▶️',
    installing: '⏳',
    installed: '✅',
  };

  return (
    <div
      className={`component-card ${state} ${isActive ? 'active' : ''}`}
      onClick={onSelect}
      id={`card-${component.id}`}
    >
      <div className="card-header">
        <span className="card-icon">{component.icon}</span>
        <div className="card-info">
          <span className="card-order">{component.installOrder + 1}.</span>
          <span className="card-label">{component.label}</span>
        </div>
        <span className="card-state-icon">{stateIcons[state]}</span>
      </div>

      {isActive && (
        <div className="card-details">
          <div className="card-selected-name">
            <span className="detail-label">Componente:</span>
            <span className="detail-value">{component.selectedName}</span>
          </div>
          <div className="card-status">
            <span className="detail-label">Estado:</span>
            <span className={`detail-badge ${state}`}>{stateLabels[state]}</span>
          </div>
          {canInstall && (
            <button
              className="install-button"
              onClick={(e) => {
                e.stopPropagation();
                onInstall();
              }}
              id={`install-${component.id}`}
            >
              <span className="btn-icon">⚙️</span>
              Instalar Componente
            </button>
          )}
          {state === 'installing' && (
            <div className="installing-indicator">
              <div className="spinner" />
              <span>Instalando...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default React.memo(ComponentCard);
