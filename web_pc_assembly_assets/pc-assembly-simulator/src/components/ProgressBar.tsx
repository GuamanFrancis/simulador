import React from 'react';

interface ProgressBarProps {
  installed: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ installed, total }) => {
  const pct = Math.round((installed / total) * 100);
  const isComplete = installed === total;

  return (
    <footer className="progress-bar-container" id="progress-bar">
      <div className="progress-info">
        <span className="progress-label">
          {isComplete ? '✅ Ensamblaje completo' : '🔧 Progreso de ensamblaje'}
        </span>
        <span className="progress-pct">{pct}%</span>
      </div>
      <div className="progress-track">
        <div
          className={`progress-fill ${isComplete ? 'complete' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="progress-steps">
        {installed}/{total} componentes
      </div>
    </footer>
  );
};

export default React.memo(ProgressBar);
