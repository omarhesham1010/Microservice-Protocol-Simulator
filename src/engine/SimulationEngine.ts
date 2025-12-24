import type { SimulationConfig, RequestEntity, SimulationMetrics } from './types';

export const NODES = ['Client', 'Service A', 'Service B', 'Service C'];

export class SimulationEngine {
    private config: SimulationConfig;
    private requests: RequestEntity[] = [];
    private completedRequests: RequestEntity[] = [];
    private lastFrameTime: number = 0;

    // HTTP/1.1 Constraints
    private readonly MAX_CONNECTIONS_H1 = 6; // Per browser standard

    constructor(config: SimulationConfig) {
        this.config = config;
    }

    public updateConfig(newConfig: SimulationConfig) {
        this.config = newConfig;
    }

    public tick(timestamp: number): { requests: RequestEntity[], metrics: SimulationMetrics } {
        if (!this.lastFrameTime) this.lastFrameTime = timestamp;
        const deltaTime = timestamp - this.lastFrameTime;
        this.lastFrameTime = timestamp;

        this.spawnNewRequests(timestamp);
        this.updateRequests(deltaTime, timestamp);
        this.cleanupCompleted();

        return {
            requests: [...this.requests],
            metrics: this.calculateMetrics(timestamp)
        };
    }

    private spawnNewRequests(timestamp: number) {
        const activeCount = this.requests.filter(r => r.status !== 'completed' && r.status !== 'failed').length;
        const needed = this.config.concurrency - activeCount;

        if (needed <= 0) return;

        // Spawn rate limiter
        const spawnLimit = Math.ceil(this.config.concurrency * 0.1);
        const toSpawn = Math.min(needed, spawnLimit);

        for (let i = 0; i < toSpawn; i++) {
            if (this.canSpawnRequest()) {
                this.requests.push({
                    id: crypto.randomUUID(),
                    startTime: timestamp,
                    status: 'pending',
                    progress: 0,
                    currentNode: 0,
                    connectionId: this.assignConnection()
                });
            }
        }
    }

    private canSpawnRequest(): boolean {
        if (this.config.protocol === 'HTTP/2') return true;

        const activeReqs = this.requests.filter(r => r.status !== 'completed' && r.status !== 'failed');
        if (this.config.protocol === 'HTTP/1.1') {
            return activeReqs.length < this.MAX_CONNECTIONS_H1;
        }
        return true;
    }

    private assignConnection(): number {
        if (this.config.protocol === 'HTTP/1.1') {
            return Math.floor(Math.random() * this.MAX_CONNECTIONS_H1);
        }
        return 1;
    }

    private updateRequests(deltaTime: number, timestamp: number) {
        const BASE_SPEED = 0.05;

        this.requests.forEach(req => {
            if (req.status === 'completed' || req.status === 'failed') return;

            let speed = BASE_SPEED;

            // Latency Impact
            speed = speed / (1 + (this.config.latency / 50));

            // Proxy Delay
            if (this.config.proxyEnabled) {
                speed = speed * 0.8;
            }

            // H2 Packet Loss penalty (Global Slowdown)
            if (this.config.protocol === 'HTTP/2' && this.config.packetLoss > 0) {
                if (Math.random() < (this.config.packetLoss * 0.05)) {
                    speed = 0;
                }
            }

            // H1 Packet Loss - Independent
            if (this.config.protocol === 'HTTP/1.1' && this.config.packetLoss > 0) {
                if (Math.random() < (this.config.packetLoss * 0.05)) {
                    speed = 0;
                }
            }

            req.progress += speed * deltaTime;

            if (req.progress >= 100) {
                req.progress = 0;
                req.currentNode++;

                if (req.currentNode >= NODES.length - 1) { // Reached end
                    req.status = 'completed';
                    req.endTime = timestamp;
                    this.completedRequests.push(req);
                }
            }
        });
    }

    private cleanupCompleted() {
        if (this.completedRequests.length > 2000) {
            this.completedRequests.splice(0, this.completedRequests.length - 2000);
        }
        this.requests = this.requests.filter(r => r.status !== 'completed');
    }

    private calculateMetrics(timestamp: number): SimulationMetrics {
        const recent = this.completedRequests.slice(-100);

        const totalLatency = recent.reduce((sum, r) => sum + ((r.endTime || timestamp) - r.startTime), 0);
        const avg = recent.length ? totalLatency / recent.length : 0;

        const sortedLatencies = recent.map(r => (r.endTime || timestamp) - r.startTime).sort((a, b) => a - b);
        const p95Index = Math.floor(sortedLatencies.length * 0.95);
        const p99Index = Math.floor(sortedLatencies.length * 0.99);

        const completedLastSecond = this.completedRequests.filter(r => (r.endTime || 0) > timestamp - 1000).length;

        return {
            averageLatency: avg,
            p95Latency: sortedLatencies[p95Index] || 0,
            p99Latency: sortedLatencies[p99Index] || 0,
            throughput: completedLastSecond,
            activeConnections: this.config.protocol === 'HTTP/2' ? 1 : Math.min(this.requests.length, this.MAX_CONNECTIONS_H1),
            totalRequests: this.completedRequests.length,
            failedRequests: 0
        };
    }
}
