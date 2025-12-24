import { useState, useEffect, useRef } from 'react';
import { SimulationEngine } from '../engine/SimulationEngine';
import type { SimulationConfig, RequestEntity, SimulationMetrics } from '../engine/types';

const DEFAULT_CONFIG: SimulationConfig = {
    protocol: 'HTTP/1.1',
    concurrency: 10,
    latency: 50,
    packetLoss: 0,
    proxyEnabled: false,
};

export const useSimulation = () => {
    const [config, setConfig] = useState<SimulationConfig>(DEFAULT_CONFIG);
    const [requests, setRequests] = useState<RequestEntity[]>([]);
    const [metrics, setMetrics] = useState<SimulationMetrics>({
        averageLatency: 0,
        p95Latency: 0,
        p99Latency: 0,
        throughput: 0,
        activeConnections: 0,
        totalRequests: 0,
        failedRequests: 0,
    });

    const engineRef = useRef<SimulationEngine>(new SimulationEngine(DEFAULT_CONFIG));

    useEffect(() => {
        engineRef.current.updateConfig(config);
    }, [config]);

    useEffect(() => {
        let animationFrameId: number;

        const animate = (time: number) => {
            const state = engineRef.current.tick(time);
            setRequests(state.requests);
            setMetrics(state.metrics);
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const updateConfig = (key: keyof SimulationConfig, value: any) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return {
        config,
        updateConfig,
        requests,
        metrics
    };
};
