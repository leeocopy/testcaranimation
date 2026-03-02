"use client";

import { useEffect, useRef, useState } from "react";

interface Manifest {
    basePath: string;
    pattern: string;
    frameCount: number;
    width: number;
    height: number;
    fps: number;
}

const PRELOAD_INITIAL = 36;
const MANIFEST_URL = "/flipbook/car/manifest.json";
const POSTER_URL = "/flipbook/car/poster.webp";

export default function ScrollFlipbook() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const manifestRef = useRef<Manifest | null>(null);
    const loadingRemainingRef = useRef(false);
    const fallbackRef = useRef<HTMLImageElement | null>(null);

    const [isReducedMotion, setIsReducedMotion] = useState(false);
    const targetFrameRef = useRef(0);
    const tickingRef = useRef(false);

    useEffect(() => {
        // 1. Reduced motion check
        const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        setIsReducedMotion(mql.matches);

        // 2. Fetch manifest
        const init = async () => {
            try {
                const res = await fetch(MANIFEST_URL);
                const data: Manifest = await res.json();
                manifestRef.current = data;
                imagesRef.current = new Array(data.frameCount).fill(null);
                setupCanvas(data);

                if (mql.matches) {
                    await loadFallbackImage(data);
                } else {
                    await preloadInitial(data);
                    setupIntersectionObserver(data);
                    handleScroll(); // initial draw
                }
            } catch (err) {
                console.error("Flipbook manifest load failed", err);
            }
        };
        init();

        // Event listeners
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleResize, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const setupCanvas = (man: Manifest) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        // Set internal resolution scaled
        canvas.width = man.width * dpr;
        canvas.height = man.height * dpr;
        // Scale drawings
        ctx.scale(dpr, dpr);
    };

    const handleResize = () => {
        if (manifestRef.current) {
            setupCanvas(manifestRef.current);
            renderFrame(); // redraw immediately
        }
    };

    const getFrameUrl = (man: Manifest, index: number) => {
        const parsedIdx = index.toString().padStart(4, "0");
        return `${man.basePath}/${man.pattern.replace("%04d", parsedIdx)}`;
    };

    const loadImage = (man: Manifest, index: number): Promise<HTMLImageElement> => {
        return new Promise((resolve) => {
            if (imagesRef.current[index]) {
                return resolve(imagesRef.current[index]!);
            }
            const img = new Image();
            img.src = getFrameUrl(man, index);
            img.onload = () => {
                imagesRef.current[index] = img;
                resolve(img);
            };
            img.onerror = () => {
                resolve(img);
            };
        });
    };

    const loadFallbackImage = async (man: Manifest) => {
        return new Promise<void>((resolve) => {
            const img = new Image();
            img.src = POSTER_URL;
            img.onload = () => {
                fallbackRef.current = img;
                const canvas = canvasRef.current;
                const ctx = canvas?.getContext("2d");
                if (ctx && canvas) {
                    ctx.clearRect(0, 0, man.width, man.height);
                    ctx.drawImage(img, 0, 0, man.width, man.height);
                }
                resolve();
            };
        });
    };

    const preloadInitial = async (man: Manifest) => {
        const limit = Math.min(man.frameCount, PRELOAD_INITIAL);
        const promises = [];
        for (let i = 0; i < limit; i++) {
            promises.push(loadImage(man, i));
        }
        await Promise.all(promises);

        // Fallback poster as frame 0 backup
        if (!imagesRef.current[0]) {
            await loadFallbackImage(man);
            imagesRef.current[0] = fallbackRef.current;
        }
    };

    const preloadRemaining = async (man: Manifest) => {
        if (loadingRemainingRef.current) return;
        loadingRemainingRef.current = true;

        for (let i = PRELOAD_INITIAL; i < man.frameCount; i++) {
            // Chunking to avoid main thread block
            if (i % 8 === 0) {
                await new Promise<void>((resolve) => {
                    // TS safe Idle callback
                    if ("requestIdleCallback" in window) {
                        (window as any).requestIdleCallback(() => resolve());
                    } else {
                        setTimeout(resolve, 10);
                    }
                });
            }
            if (!imagesRef.current[i]) {
                loadImage(man, i);
            }
        }
    };

    const setupIntersectionObserver = (man: Manifest) => {
        const target = sectionRef.current;
        if (!target) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    preloadRemaining(man);
                    obs.disconnect();
                }
            });
        }, { rootMargin: "600px" });
        obs.observe(target);
    };

    const handleScroll = () => {
        if (isReducedMotion || !sectionRef.current || !manifestRef.current) return;

        const sect = sectionRef.current;
        const man = manifestRef.current;
        const rect = sect.getBoundingClientRect();
        const start = 0;
        const end = rect.height - window.innerHeight;
        const scrolled = -rect.top;

        const progress = Math.max(0, Math.min(1, scrolled / end));
        targetFrameRef.current = Math.round(progress * (man.frameCount - 1));

        if (!tickingRef.current) {
            requestAnimationFrame(renderFrame);
            tickingRef.current = true;
        }
    };

    const renderFrame = () => {
        tickingRef.current = false;
        const man = manifestRef.current;
        const canvas = canvasRef.current;
        if (!man || !canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[targetFrameRef.current];
        if (img) {
            ctx.clearRect(0, 0, man.width, man.height);
            ctx.drawImage(img, 0, 0, man.width, man.height);
        }
    };

    return (
        <section
            id="demo"
            ref={sectionRef}
            className="relative bg-background border-y border-border"
            style={{ height: "320vh" }}
        >
            <div className="sticky top-0 w-full h-screen flex items-center justify-center p-6 lg:p-12 overflow-hidden">

                {/* Soft backdrop glow mimicking geniai template */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] bg-gradient-to-tr from-accent-from/10 via-accent-mid/10 to-accent-to/10 blur-[120px] rounded-full z-0"></div>

                {/* Premium rounded container for flipbook */}
                <div className="relative w-[95vw] lg:w-[80vw] h-[85vh] lg:h-[80vh] bg-surface rounded-[24px] lg:rounded-[40px] shadow-soft border border-border p-2 md:p-4 z-10 mx-auto">
                    <div className="w-full h-full bg-[#f8f9fc] rounded-[16px] lg:rounded-[32px] shadow-inner overflow-hidden relative">
                        <canvas
                            ref={canvasRef}
                            className="w-full h-full object-contain"
                        />

                        {/* Overlay caption (minimal) */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-pill shadow-sm border text-xs font-semibold tracking-wide text-foreground uppercase opacity-0 lg:opacity-100 transition-opacity">
                            100% Interactive View
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
