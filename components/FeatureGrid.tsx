"use client";

import { Settings, Zap, ArrowUpRight, Gauge, Cpu, Box } from "lucide-react";
import { motion } from "framer-motion";

export default function FeatureGrid() {
    const features = [
        {
            icon: <Gauge size={22} className="text-accent-mid" />,
            title: "Aerodynamic Frame",
            desc: "Precision engineering ensures minimal drag while accelerating over any surface."
        },
        {
            icon: <Cpu size={22} className="text-accent-mid" />,
            title: "Intelligent Systems",
            desc: "Powered by smart processors predicting environmental adjustments seamlessly."
        },
        {
            icon: <Zap size={22} className="text-accent-mid" />,
            title: "Instant Response",
            desc: "Next-gen cooling limits latency providing smooth shifting without hesitation."
        },
        {
            icon: <Box size={22} className="text-accent-mid" />,
            title: "Premium Composition",
            desc: "Built from a carbon-composite core, balancing structural rigidity and light weight."
        },
        {
            icon: <Settings size={22} className="text-accent-mid" />,
            title: "Configurable Matrix",
            desc: "Fine-tune handling and aerodynamics via an integrated software dashboard."
        },
        {
            icon: <ArrowUpRight size={22} className="text-accent-mid" />,
            title: "Future Ready",
            desc: "Over-the-air updates guarantee performance evolves throughout its lifespan."
        },
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section id="features" className="py-32 px-6">
            <div className="max-w-[1200px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-foreground">
                        Next-generation features
                    </h2>
                    <p className="text-muted text-lg leading-relaxed">
                        Discover precisely why GeniCar sets a new foundational standard. Unprecedented control meets bleeding-edge technological integration.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="bg-surface rounded-card p-8 border border-border shadow-soft hover:-translate-y-1 transition-transform cursor-default"
                        >
                            <div className="w-12 h-12 rounded-full border border-border/50 bg-[#F4F5F7] flex items-center justify-center mb-6">
                                {item.icon}
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-foreground">{item.title}</h3>
                            <p className="text-muted leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
