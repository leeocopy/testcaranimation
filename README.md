# Premium GeniAI-style Scroll Flipbook

This project implements an Apple/Quora/GeniAI-style premium landing page showcasing a progressive interactive scroll-flipbook of a 3D car.

## Core Features
*   **Next.js (App Router)** & **TailwindCSS** for layout and styling
*   **Framer Motion** for premium micro-interactions and scroll-reveals
*   **Canvas Scroll Animation**: Uses `requestAnimationFrame` and `IntersectionObserver` to sequentially render 192 extracted `webp` frames based on the user's scroll depth. Smooth, performant, and perfectly synced to the scrollbar.
*   **Progressive Loading**: Preloads only the initial 36 frames on initialization, and seamlessly defers the rest via `requestIdleCallback` logic to ensure instantaneous Time to Interactive (TTI).
*   **Reduced Motion Fallback**: Fully respects accessibility preference `prefers-reduced-motion` to render a single, optimal fallback frame.

## Setup Instructions

1.  Run `npm install`
2.  Start the dev server using `npm run dev`
3.  Visit `http://localhost:3000`
