"use client";

import { motion } from "framer-motion";
import { Zap, Shield, History, BarChart, Lock, Smartphone } from "lucide-react";

const features = [
    {
        icon: <Zap className="h-6 w-6 text-yellow-400" />,
        title: "Instant Execution",
        description: "Signals are copied from Discord to MT5 in milliseconds. Never miss a trade entry again."
    },
    {
        icon: <Shield className="h-6 w-6 text-blue-400" />,
        title: "Dynamic Risk Management",
        description: "Set your risk percentage per trade. The system automatically calculates the lot size for you."
    },
    {
        icon: <History className="h-6 w-6 text-green-400" />,
        title: "Trade History & Analytics",
        description: "View your past trades, profit/loss, and performance metrics directly in the dashboard."
    },
    {
        icon: <Lock className="h-6 w-6 text-red-400" />,
        title: "HWID Security",
        description: "Your license is locked to your hardware, ensuring no one else can use your subscription."
    },
    {
        icon: <BarChart className="h-6 w-6 text-purple-400" />,
        title: "Multi-TP Support",
        description: "Automatically handle signals with multiple Take Profit levels and split your positions."
    },
    {
        icon: <Smartphone className="h-6 w-6 text-pink-400" />,
        title: "Modern UI",
        description: "A beautiful, dark-themed interface that's easy on the eyes and simple to navigate."
    }
];

export function Features() {
    return (
        <section className="py-24 bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                        Everything You Need to <span className="text-primary">Dominate</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Built by traders, for traders. We've packed all the essential tools you need to automate your strategy.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-2xl border border-gray-800 bg-gray-900 hover:bg-gray-800/50 transition-colors"
                        >
                            <div className="mb-4 inline-block rounded-lg bg-gray-800 p-3">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
