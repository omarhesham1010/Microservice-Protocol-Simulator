import { useState } from 'react';
import Landing from './components/Landing';
import ControlPanel from './components/ControlPanel';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import MetricsPanel from './components/MetricsPanel';
import EducationalInsights from './components/EducationalInsights';
import { useSimulation } from './hooks/useSimulation';

function App() {
  const [started, setStarted] = useState(false);
  const { config, updateConfig, requests, metrics } = useSimulation();

  if (!started) {
    return <Landing onStart={() => setStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white font-sans selection:bg-blue-500 selection:text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold tracking-tight">HTTP/1.1 vs HTTP/2 Simulator</h1>
          <div className="text-sm text-neutral-400">Microservice Protocol Visualization</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Controls & Metrics */}
        <div className="lg:col-span-4 space-y-6">
          <ControlPanel config={config} onUpdate={updateConfig} />
          <MetricsPanel metrics={metrics} protocol={config.protocol} />
          <EducationalInsights config={config} metrics={metrics} />
        </div>

        {/* Right Column: Visualization */}
        <div className="lg:col-span-8 bg-neutral-800/30 rounded-xl border border-neutral-800 p-6 min-h-[600px] relative overflow-hidden">
          <ArchitectureDiagram requests={requests} config={config} />
        </div>
      </main>
    </div>
  );
}

export default App;
