import React from 'react';

interface HeaderProps {
  onReset: () => void;
  isAnimating: boolean;
}

const Header: React.FC<HeaderProps> = ({ onReset, isAnimating }) => {
  return (
    <header className="app-header" id="app-header">
      <div className="header-brand">
        <div className="header-logo">
          <span className="logo-icon">🖥️</span>
          <h1>NeoHW</h1>
        </div>
        <span className="header-subtitle">Simulador de Ensamblaje de PC</span>
      </div>
      <button
        className="reset-button"
        onClick={onReset}
        disabled={isAnimating}
        id="reset-button"
        title="Reiniciar ensamblaje"
      >
        <span className="reset-icon">↺</span>
        Reiniciar
      </button>
    </header>
  );
};

export default React.memo(Header);
