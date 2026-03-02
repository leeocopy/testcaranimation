"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
            {/* Background glow blobs */}
            <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vh] bg-gradient-to-r from-accent-from/30 via-accent-mid/30 to-accent-to/30 glow-blob -z-10 blur-[100px] rounded-full mix-blend-multiply opacity-50"></div>

            <div className="max-w-[1200px] mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                {/* Left Copy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-start gap-6 max-w-xl text-left z-10"
                >
                    <div className="px-3 py-1 bg-surface border shadow-sm rounded-pill text-xs font-semibold text-muted tracking-wide uppercase flex items-center gap-2">
                        Introducing GeniCar <span className="w-2 h-2 rounded-full animate-pulse bg-accent-from"></span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground leading-[1.05]">
                        The intelligent <br /> machine era.
                    </h1>

                    <p className="text-lg text-muted max-w-md leading-relaxed">
                        Experience an aerodynamic revolution. Advanced cooling, self-adjusting frames, and a beautifully smooth flipbook interaction. Designed purely for excellence.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-2">
                        <button className="bg-foreground text-background px-7 py-3.5 rounded-pill font-medium flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap">
                            Start Building <ArrowRight size={18} />
                        </button>
                        <button className="bg-surface border shadow-sm text-foreground px-7 py-3.5 rounded-pill font-medium hover:bg-gray-50 transition-colors">
                            Watch Demo
                        </button>
                    </div>
                </motion.div>

                {/* Right Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-[3/4] z-10 lg:ml-auto max-w-lg"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-white/10 rounded-[28px] border shadow-soft flex items-center justify-center p-4 backdrop-blur-3xl overflow-hidden">
                        {/* Actual visual placeholder inside the frame */}
                        <div className="relative w-full h-full bg-[#f8f9fc] rounded-[20px] shadow-inner overflow-hidden flex items-center justify-center">
                            <Image
                                src="/flipbook/car/poster.webp"
                                alt="Car Visual"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-contain scale-110"
                                priority
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
