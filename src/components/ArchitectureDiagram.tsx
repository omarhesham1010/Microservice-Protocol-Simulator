import type { SimulationConfig, RequestEntity } from '../engine/types';
import { NODES } from '../engine/SimulationEngine';
import { motion } from 'framer-motion';
import { Server, Monitor, Database, Cloud } from 'lucide-react';

interface ArchitectureDiagramProps {
    requests: RequestEntity[];
    config: SimulationConfig;
}

const NodeIcon = ({ index }: { index: number }) => {
    switch (index) {
        case 0: return <Monitor className="w-8 h-8 text-blue-400" />;
        case 1: return <Cloud className="w-8 h-8 text-purple-400" />;
        case 2: return <Server className="w-8 h-8 text-emerald-400" />;
        case 3: return <Database className="w-8 h-8 text-orange-400" />;
        default: return <Server className="w-8 h-8 text-gray-400" />;
    }
};

export default function ArchitectureDiagram({ requests, config }: ArchitectureDiagramProps) {
    // We need to map the "progress" (0-100) and "currentNode" to X/Y coordinates or generic CSS positions.
    // Nodes are displayed in a line: Client -> Service A -> Service B -> Service C
    // Let's use a flex container for nodes and absolute positioning for particles.

    return (
        <div className="w-full h-full flex flex-col items-center justify-center py-8 lg:py-12">
            {/* Node Line */}
            <div className="flex items-center justify-between w-full max-w-4xl px-4 md:px-12 relative z-10">
                {/* Connection Line Background */}
                <div className="absolute top-1/2 left-4 right-4 md:left-12 md:right-12 h-0.5 bg-neutral-700 -z-10" />

                {NODES.map((node, index) => (
                    <div key={node} className="flex flex-col items-center gap-2 md:gap-4 bg-neutral-900 p-2 md:p-4 rounded-xl border border-neutral-800 shadow-xl relative z-20 transition-all">
                        <div className="p-2 md:p-3 bg-neutral-800 rounded-full border border-neutral-700">
                            <NodeIcon index={index} />
                        </div>
                        <span className="text-xs md:text-sm font-medium text-neutral-300">{node}</span>
                    </div>
                ))}
            </div>

            {/* Connection Pool Visualizer (HTTP/1.1 vs HTTP/2) */}
            <div className="absolute top-8 left-8 text-xs text-neutral-500 font-mono border border-neutral-800 p-2 rounded bg-neutral-900/80">
                MODE: {config.protocol} <br />
                {config.protocol === 'HTTP/1.1'
                    ? `ACTIVE CONNS: ${Math.min(requests.length, 6)}/6`
                    : `STREAM MUX: ENABLED`}
            </div>

            {/* Request Particles Layer */}
            {/* 
         We overlay this on top of the nodes. 
         Ideally, we calculate position based on % of total travel.
         Total Travel = (NODES.length - 1) segments.
         Current Position = currentNode + (progress / 100).
         
         We can use CSS variables or inline styles for left %.
         Ref: 4 Nodes = 3 Segments. 
         Total Width = 100%. Node centers at 0%, 33.3%, 66.6%, 100%.
         Wait, properly centered flex items:
         If we have padding px-12, the "track" is the inner width.
      */}

            <div className="absolute top-1/2 left-4 right-4 md:left-12 md:right-12 h-1 transform -translate-y-1/2 pointer-events-none">
                {requests.filter(r => r.status !== 'completed' && r.status !== 'failed').map((req) => {
                    // Calculate absolute position percentage
                    const segmentWidth = 100 / (NODES.length - 1); // 33.33% per jump
                    const basePos = req.currentNode * segmentWidth;
                    const additionalMatches = (req.progress / 100) * segmentWidth;
                    const totalLeft = Math.min(Math.max(basePos + additionalMatches, 0), 100);

                    return (
                        <motion.div
                            key={req.id}
                            className={`absolute w-3 h-3 rounded-full shadow-sm z-30 ${req.status === 'processing' ? 'bg-yellow-400 animate-pulse' :
                                config.protocol === 'HTTP/2' ? 'bg-purple-500 shadow-purple-500/50' : 'bg-blue-500 shadow-blue-500/50'
                                }`}
                            style={{ left: `${totalLeft}%`, top: '-4px' }}
                        // Use layout animation or just direct style updates. 
                        // Since updates come every frame from engine, style is better than Framer Motion layout animations for performance here.
                        />
                    );
                })}
            </div>
        </div>
    );
}
