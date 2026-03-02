import type { Config } from "tailwindcss";

export default {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "rgb(var(--background))",
                surface: "rgb(var(--surface))",
                foreground: "rgb(var(--text))",
                muted: "rgb(var(--muted))",
                border: "rgba(var(--border-rgb), 0.08)",
                accent: {
                    from: "rgb(var(--accent-start))",
                    via: "rgb(var(--accent-mid))",
                    to: "rgb(var(--accent-end))",
                },
            },
            borderRadius: {
                card: "16px",
                pill: "999px",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
            boxShadow: {
                soft: "0 4px 40px rgba(0, 0, 0, 0.04)",
            }
        },
    },
    plugins: [],
} satisfies Config;
