import { motion } from 'framer-motion';
import { ArrowRight, Network, Server, Zap } from 'lucide-react';

interface LandingProps {
    onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
    return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-center items-center p-4 md:p-6 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full px-4 md:px-12 lg:px-24 text-center space-y-6 md:space-y-10 z-10"
            >
                <div className="flex justify-center mb-4 md:mb-6">
                    <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <Network className="w-10 h-10 md:w-12 md:h-12 text-blue-400" />
                    </div>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter bg-gradient-to-br from-white via-white to-neutral-500 bg-clip-text text-transparent px-4">
                    Microservice Protocol Simulator
                </h1>

                <p className="text-base md:text-xl text-neutral-400 leading-relaxed max-w-2xl mx-auto px-4">
                    An interactive educational tool demonstrating the fundamental architectural differences
                    between <span className="text-blue-400 font-medium">HTTP/1.1</span> and <span className="text-purple-400 font-medium">HTTP/2</span> in distributed systems.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-left mt-8 md:mt-12 mb-8 md:mb-12 w-full">
                    <div className="p-4 md:p-6 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm">
                        <Server className="w-5 h-5 md:w-6 md:h-6 text-blue-400 mb-3 md:mb-4" />
                        <h3 className="text-base md:text-lg font-semibold mb-2">Protocol Behavior</h3>
                        <p className="text-xs md:text-sm text-neutral-400">Visualize connection management, head-of-line blocking, and multiplexing in real-time.</p>
                    </div>
                    <div className="p-4 md:p-6 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm">
                        <Zap className="w-5 h-5 md:w-6 md:h-6 text-yellow-400 mb-3 md:mb-4" />
                        <h3 className="text-base md:text-lg font-semibold mb-2">Network Conditions</h3>
                        <p className="text-xs md:text-sm text-neutral-400">Simulate latency, packet loss, and high concurrency to observe performance degradation.</p>
                    </div>
                    <div className="p-4 md:p-6 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm">
                        <Network className="w-5 h-5 md:w-6 md:h-6 text-purple-400 mb-3 md:mb-4" />
                        <h3 className="text-base md:text-lg font-semibold mb-2">Microservice Flow</h3>
                        <p className="text-xs md:text-sm text-neutral-400">Track request propagation through a multi-node service chain.</p>
                    </div>
                </div>

                <div className="px-4">
                    <button
                        onClick={onStart}
                        className="group relative w-full md:w-auto inline-flex justify-center items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all active:scale-95"
                    >
                        Launch Simulator
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
