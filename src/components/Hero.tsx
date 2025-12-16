"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, BarChart3 } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-3xl"
                >
                    <div className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                        v2.0 Now Available with Dynamic Lot Sizing
                    </div>

                    <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-7xl">
                        Automate Your Trading <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                            With Precision
                        </span>
                    </h1>

                    <p className="mb-10 text-lg text-gray-400 sm:text-xl max-w-2xl mx-auto">
                        Copy signals from Discord directly to MetaTrader 5 with zero latency.
                        Manage risk automatically and track your performance in real-time.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a
                            href="#pricing"
                            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary/90 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-900"
                        >
                            Get Started Now
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="https://discord.gg/bUzRN5ebfY"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-lg border border-gray-700 bg-gray-800/50 px-8 py-4 text-lg font-semibold text-gray-300 transition-all hover:bg-gray-800 hover:text-white focus:outline-none"
                        >
                            View Documentation
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-20 relative mx-auto max-w-5xl"
                >
                    <div className="relative rounded-xl border border-gray-800 bg-gray-900/50 p-2 shadow-2xl backdrop-blur-sm">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 blur-lg rounded-xl"></div>
                        <img
                            src="/dashboard-preview.png"
                            alt="Dashboard Preview"
                            className="relative rounded-lg border border-gray-800 shadow-lg"
                        />

                        {/* Floating Badges */}
                        <div className="absolute -left-4 top-10 hidden lg:block">
                            <div className="flex items-center gap-3 rounded-lg border border-gray-700 bg-gray-900/90 p-4 shadow-xl backdrop-blur-md">
                                <div className="rounded-full bg-green-500/20 p-2">
                                    <Zap className="h-6 w-6 text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Execution Speed</p>
                                    <p className="font-bold text-white">~50ms</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -right-4 bottom-20 hidden lg:block">
                            <div className="flex items-center gap-3 rounded-lg border border-gray-700 bg-gray-900/90 p-4 shadow-xl backdrop-blur-md">
                                <div className="rounded-full bg-blue-500/20 p-2">
                                    <ShieldCheck className="h-6 w-6 text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Risk Management</p>
                                    <p className="font-bold text-white">Auto-Lot Calc</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Background Gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl mix-blend-screen"></div>
                <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl mix-blend-screen"></div>
            </div>
        </section>
    );
}
