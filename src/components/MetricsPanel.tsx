import type { SimulationMetrics, Protocol } from '../engine/types';

interface MetricsPanelProps {
    metrics: SimulationMetrics;
    protocol: Protocol;
}

export default function MetricsPanel({ metrics, protocol }: MetricsPanelProps) {
    return (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Live Metrics
                <span className="text-xs font-normal text-neutral-500 ml-auto font-mono">Window: 100req</span>
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <MetricCard label="Avg Latency" value={`${metrics.averageLatency.toFixed(1)}ms`} color="text-yellow-400" />
                <MetricCard label="Throughput" value={`${metrics.throughput} req/s`} color="text-green-400" />
                <MetricCard label="p95 Latency" value={`${metrics.p95Latency.toFixed(0)}ms`} color="text-orange-400" />
                <MetricCard label="Active Conns" value={metrics.activeConnections.toString()} color="text-blue-400" />
            </div>

            <div className="mt-4 p-4 bg-neutral-950 rounded-lg border border-neutral-800">
                <div className="text-xs text-neutral-500 mb-2 font-mono uppercase">Protocol Efficiency Score</div>
                <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold">
                        {protocol === 'HTTP/2' ?
                            Math.min(100, Math.round(metrics.throughput * 2)).toString() :
                            Math.min(100, Math.round(metrics.throughput * 1.2)).toString()
                        }
                    </span>
                    <span className="text-sm text-neutral-400 mb-1">/ 100</span>
                </div>
            </div>
        </div>
    );
}

const MetricCard = ({ label, value, color }: { label: string, value: string, color: string }) => (
    <div className="bg-neutral-800/50 p-3 rounded-lg border border-neutral-800">
        <div className="text-xs text-neutral-400 mb-1">{label}</div>
        <div className={`text-xl font-mono font-medium ${color}`}>{value}</div>
    </div>
);
