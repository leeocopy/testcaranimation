"use client";

import { motion } from "framer-motion";

export default function FAQ() {
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="faq" className="bg-background py-32 px-6">
            <div className="max-w-[1200px] mx-auto flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mb-16"
                >
                    <h2 className="text-4xl font-extrabold tracking-tight mb-6">Frequently <br /> asked questions</h2>
                    <p className="text-muted text-lg">
                        Everything you need to understand regarding the GeniCar machine structure, software updates, and ownership models.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="w-full max-w-3xl flex flex-col gap-4"
                >
                    <motion.details variants={itemVariants} className="bg-surface rounded-card p-6 border border-border group cursor-pointer shadow-soft">
                        <summary className="font-bold text-lg list-none flex justify-between items-center group-open:mb-4">
                            Are software updates included?
                            <span className="text-muted group-open:rotate-45 transition-transform text-2xl font-light">+</span>
                        </summary>
                        <p className="text-muted leading-relaxed pl-2 bg-surface">
                            Yes. Over-the-air updates ensure your vehicle handles at maximum precision across environments.
                        </p>
                    </motion.details>

                    <motion.details variants={itemVariants} className="bg-surface rounded-card p-6 border border-border group cursor-pointer shadow-soft">
                        <summary className="font-bold text-lg list-none flex justify-between items-center group-open:mb-4">
                            How durable is the carbon-composite frame?
                            <span className="text-muted group-open:rotate-45 transition-transform text-2xl font-light">+</span>
                        </summary>
                        <p className="text-muted leading-relaxed pl-2 bg-surface">
                            Constructed using aerospace-level parameters, the chassis offers optimal crash rigidity while minimizing total mass footprint.
                        </p>
                    </motion.details>

                    <motion.details variants={itemVariants} className="bg-surface rounded-card p-6 border border-border group cursor-pointer shadow-soft">
                        <summary className="font-bold text-lg list-none flex justify-between items-center group-open:mb-4">
                            What is the battery efficiency ratio?
                            <span className="text-muted group-open:rotate-45 transition-transform text-2xl font-light">+</span>
                        </summary>
                        <p className="text-muted leading-relaxed pl-2 bg-surface">
                            Utilizing advanced drag limitation and frictionless powertrain metrics, you map roughly 30% higher mileage retention versus similar weights.
                        </p>
                    </motion.details>
                </motion.div>

                {/* Final CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="mt-32 w-full max-w-4xl pt-16 border-t border-border/80 flex flex-col items-center text-center"
                >
                    <h2 className="text-5xl font-extrabold tracking-tight mb-6 text-foreground">
                        Control the narrative.
                    </h2>
                    <p className="text-xl text-muted max-w-xl mb-10">
                        Get unparalleled performance straight to your driveway.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-foreground text-background font-semibold px-8 py-4 rounded-pill hover:scale-105 transition-transform shadow-lg hover:shadow-xl">
                            Reserve Yours
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
