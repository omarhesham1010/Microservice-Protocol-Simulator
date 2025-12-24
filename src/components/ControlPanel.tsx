import type { SimulationConfig } from '../engine/types';
import { Sliders, Activity, Wifi, ShieldAlert } from 'lucide-react';

interface ControlPanelProps {
    config: SimulationConfig;
    onUpdate: (key: keyof SimulationConfig, value: any) => void;
}

export default function ControlPanel({ config, onUpdate }: ControlPanelProps) {
    return (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-8">
            <div className="flex items-center gap-3 mb-6">
                <Sliders className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold">Configuration</h2>
            </div>

            {/* Protocol Selection */}
            <div className="space-y-3">
                <label className="text-sm font-medium text-neutral-400">Protocol Version</label>
                <div className="grid grid-cols-2 gap-2 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
                    {(['HTTP/1.1', 'HTTP/2'] as const).map((proto) => (
                        <button
                            key={proto}
                            onClick={() => onUpdate('protocol', proto)}
                            className={`py-2 px-4 rounded-md text-sm font-medium transition-all ${config.protocol === proto
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                                }`}
                        >
                            {proto}
                        </button>
                    ))}
                </div>
            </div>

            {/* Concurrency */}
            <div className="space-y-4">
                <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-neutral-300">
                        <Activity className="w-4 h-4" /> Concurrency
                    </span>
                    <span className="font-mono text-blue-400">{config.concurrency} users</span>
                </div>
                <input
                    type="range"
                    min="1"
                    max="200"
                    value={config.concurrency}
                    onChange={(e) => onUpdate('concurrency', parseInt(e.target.value))}
                    className="w-full accent-blue-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                />
            </div>

            {/* Latency */}
            <div className="space-y-4">
                <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-neutral-300">
                        <Wifi className="w-4 h-4" /> Network Latency
                    </span>
                    <span className="font-mono text-yellow-400">{config.latency} ms</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={config.latency}
                    onChange={(e) => onUpdate('latency', parseInt(e.target.value))}
                    className="w-full accent-yellow-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                />
            </div>

            {/* Packet Loss */}
            <div className="space-y-4">
                <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-neutral-300">
                        <ShieldAlert className="w-4 h-4" /> Packet Loss
                    </span>
                    <span className="font-mono text-red-400">{config.packetLoss}%</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={config.packetLoss}
                    onChange={(e) => onUpdate('packetLoss', parseFloat(e.target.value))}
                    className="w-full accent-red-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                />
            </div>

            {/* Proxy Toggle */}
            <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-neutral-300">Enable Proxy Layer</label>
                <button
                    onClick={() => onUpdate('proxyEnabled', !config.proxyEnabled)}
                    className={`w-11 h-6 flex items-center rounded-full transition-colors ${config.proxyEnabled ? 'bg-green-500' : 'bg-neutral-700'
                        }`}
                >
                    <div
                        className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${config.proxyEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                    />
                </button>
            </div>
        </div>
    );
}
