# HTTP/1.1 vs HTTP/2 Microservice Simulator

An interactive educational tool demonstrating the fundamental architectural differences between HTTP/1.1 and HTTP/2 in distributed systems.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:5173`.

## Features

- **Protocol Comparison**: Visualize sequential vs multiplexed request handling.
- **Network Simulation**: Adjustable Latency, Packet Loss, and Concurrency.
- **Real-time Metrics**: Throughput, Average Latency, and p95/99 analysis.
- **Educational Mode**: Learn about Head-of-Line Blocking and TCP constraints.

## Tech Stack
- React + Vite
- TailwindCSS
- Framer Motion
- Recharts
