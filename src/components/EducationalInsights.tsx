import type { SimulationConfig, SimulationMetrics } from '../engine/types';
import { Info } from 'lucide-react';

interface EducationalInsightsProps {
    config: SimulationConfig;
    metrics: SimulationMetrics;
}

export default function EducationalInsights({ config, metrics: _metrics }: EducationalInsightsProps) {
    // _metrics is optional if we don't use it, but keeping it in props for future use. Used prefix to suppress unused warning.
    const getInsight = () => {
        if (config.protocol === 'HTTP/1.1' && config.concurrency > 6) {
            return {
                title: "Head-of-Line Blocking Detected",
                text: "Notice how requests queue up? HTTP/1.1 is limited to ~6 parallel connections per browser. Additional requests must wait for a slot to free up, increasing latency significantly under load.",
                color: "text-orange-400",
                bg: "bg-orange-950/30 border-orange-900/50"
            };
        }

        if (config.protocol === 'HTTP/2' && config.packetLoss > 0) {
            return {
                title: "TCP Head-of-Line Blocking (Packet Loss)",
                text: "While active, you might see global stuttering. In HTTP/2, all streams share one TCP connection. If a single packet is lost, the operating system holds back all streams until it's retransmitted, potentially halting the entire application.",
                color: "text-red-400",
                bg: "bg-red-950/30 border-red-900/50"
            };
        }

        if (config.protocol === 'HTTP/2') {
            return {
                title: "Multiplexing Efficiency",
                text: "HTTP/2 sends multiple requests in parallel over a single TCP connection. This eliminates the 6-connection limit and allows higher throughput for concurrent requests.",
                color: "text-purple-400",
                bg: "bg-purple-950/30 border-purple-900/50"
            };
        }

        return {
            title: "Standard HTTP/1.1 Behavior",
            text: "Requests are handled sequentially on limited connections. This works fine for low concurrency but scales poorly as user load increases.",
            color: "text-blue-400",
            bg: "bg-blue-950/30 border-blue-900/50"
        };
    };

    const insight = getInsight();

    return (
        <div className={`rounded-xl p-5 border ${insight.bg} transition-all duration-500`}>
            <div className="flex items-start gap-3">
                <Info className={`w-5 h-5 flex-shrink-0 mt-0.5 ${insight.color}`} />
                <div>
                    <h3 className={`font-semibold mb-2 ${insight.color}`}>{insight.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                        {insight.text}
                    </p>
                </div>
            </div>
        </div>
    );
}
