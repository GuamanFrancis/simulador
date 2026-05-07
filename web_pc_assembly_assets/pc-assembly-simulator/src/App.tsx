import React, { Suspense } from 'react';
import Header from './components/Header';
import Scene from './components/Scene';
import Sidebar from './components/Sidebar';
import ProgressBar from './components/ProgressBar';
import { useAssembly } from './hooks/useAssembly';

const App: React.FC = () => {
  const assembly = useAssembly();

  return (
    <div className="app" id="app">
      <Header onReset={assembly.reset} isAnimating={assembly.isAnimating} />

      <main className="main-content" id="main-content">
        <section className="viewport" id="viewport">
          <div className="viewport-canvas">
            <Suspense fallback={<div className="loading-overlay"><div className="loader" /><p>Cargando modelos 3D...</p></div>}>
              <Scene
                states={assembly.states}
                onInstallComplete={assembly.completeInstall}
              />
            </Suspense>
          </div>
          <div className="viewport-hint">
            Arrastra para rotar • Scroll para zoom • Click derecho para mover
          </div>
        </section>

        <Sidebar
          states={assembly.states}
          canInstall={assembly.canInstall}
          onInstall={assembly.startInstall}
          installedCount={assembly.installedCount}
          totalCount={assembly.totalCount}
        />
      </main>

      <ProgressBar
        installed={assembly.installedCount}
        total={assembly.totalCount}
      />
    </div>
  );
};

export default App;
