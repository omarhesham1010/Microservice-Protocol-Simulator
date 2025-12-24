export type Protocol = 'HTTP/1.1' | 'HTTP/2';

export interface SimulationConfig {
    protocol: Protocol;
    concurrency: number; // Number of concurrent users
    latency: number; // Base network latency in ms
    packetLoss: number; // 0.0 to 1.0 (0% to 100%)
    proxyEnabled: boolean;
}

export type RequestStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface RequestEntity {
    id: string;
    startTime: number;
    endTime?: number;
    status: RequestStatus;
    progress: number; // 0 to 100 (visual position)
    currentNode: number; // Index of the service (0=Client, 1=Service A...)
    connectionId?: number; // For HTTP/1.1 connection grouping
}

export interface SimulationMetrics {
    averageLatency: number; // ms
    p95Latency: number; // ms
    p99Latency: number; // ms
    throughput: number; // req/sec
    activeConnections: number;
    totalRequests: number;
    failedRequests: number;
}
