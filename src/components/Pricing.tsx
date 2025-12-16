"use client";

import { Check, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Monthly",
        price: "150,000",
        period: "/month",
        description: "Perfect for testing the waters.",
        features: [
            "Unlimited Signals",
            "Instant Execution",
            "Dynamic Lot Sizing",
            "Trade History",
            "Basic Support"
        ],
        popular: false
    },
    {
        name: "Lifetime",
        price: "1,500,000",
        period: "/one-time",
        description: "Pay once, own it forever.",
        features: [
            "Everything in Monthly",
            "Priority Support",
            "Future Updates",
            "Private Community Access",
            "1-on-1 Setup Help"
        ],
        popular: true
    }
];

export function Pricing() {
    const handleContact = () => {
        // Since we don't have the numeric ID for a direct link (https://discord.com/users/ID),
        // we'll guide them to add the username.
        navigator.clipboard.writeText(".naban");
        alert("Username '.naban' copied to clipboard! Open Discord to add/DM.");
        window.open("https://discord.com/app", "_blank");
    };

    return (
        <section className="py-24 bg-background" id="pricing">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                        Simple, Transparent <span className="text-primary">Pricing</span>
                    </h2>
                    <p className="text-gray-400">
                        Ready to start? Contact us on Discord to purchase.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className={`relative rounded-2xl border p-8 shadow-xl flex flex-col ${plan.popular
                                    ? "border-primary bg-gray-900/80"
                                    : "border-gray-800 bg-gray-900/40"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-white shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                                <p className="mt-2 text-gray-400">{plan.description}</p>
                                <div className="mt-6 flex items-baseline">
                                    <span className="text-4xl font-bold text-white">Rp {plan.price}</span>
                                    <span className="ml-2 text-gray-400">{plan.period}</span>
                                </div>
                            </div>

                            <ul className="mb-8 space-y-4 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center text-gray-300">
                                        <Check className="mr-3 h-5 w-5 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={handleContact}
                                className={`w-full rounded-lg px-4 py-3 text-center font-semibold transition-all flex items-center justify-center gap-2 ${plan.popular
                                        ? "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25"
                                        : "bg-gray-800 text-white hover:bg-gray-700"
                                    }`}
                            >
                                <MessageCircle className="h-5 w-5" />
                                Contact .naban to Buy
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
