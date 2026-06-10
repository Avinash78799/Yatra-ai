# 🇮🇳 YatraAI — Intelligent AI India Travel Guide

YatraAI is a futuristic, interactive web application designed to guide travelers through the diverse landscapes, cultural heritage, and culinary treasures of India. Utilizing custom hardware-accelerated 3D effects, real-time audio synthesis, and intelligent AI planning, it offers an immersive travel discovery experience.

---

## 💎 Key Features

- 🤖 **AI Trip Planner & Holographic Vault**: Generates personalized day-by-day itineraries based on travel duration, budget, and style. Includes a local multi-itinerary database ("Vault") styled with 3D cards and an empty-state suitcase layout.
- 🎡 **3D Rotating Carousel**: A hardware-accelerated 3D card wheel that showcases popular destinations with custom neon illustrations, rotating smoothly on hover or click.
- 🎵 **Ambient Web Audio Synthesizer**: Generates a warm, authentic Indian Tanpura string drone and micro-tuned generative flute swells (Raga Yaman scale) directly in the browser (100% code-synthesized, zero media files).
- 🦋 **Interactive Canvas Background**: Drifting, breathing fireflies and flapping butterflies (saffron, pink, cyan) that orient themselves to their velocity, avoid the mouse cursor, and flap faster in response to sound plucks.
- 🇮🇳 **Sovereign India SVG centerpiece map**: High-fidelity administrative state boundaries with interactive nodes, glowing hover guides, neon flight paths, and a smooth cinematic zoom transition.
- 🌦️ **3D Animated Weather Forecast**: Located on the State journey slide deck, it generates dynamic seasonal packing tips and climate forecasts utilizing pure CSS 3D rotating suns and falling snow/rain particles.
- ⚡ **Theme Selection & Custom Gradients**: A quick-departure selector card on the Hero section filter paths instantly. Features dynamic color-accent mappings (Andhra Pradesh, Assam, Karnataka, Kerala, etc.) for horizontal state slide journeys.

---

## 🛠️ Technology Stack

- **Core**: Vanilla HTML5, JavaScript (ES6+ Modules)
- **Styling**: Modern CSS3 (Translucent Glassmorphism, 3D Transforms, custom animations)
- **Bundler**: Vite
- **Services**: Google Gemini AI API (for itinerary generation), HTML5 Web Audio API (for soundscape synthesis), HTML5 Canvas 2D (for particle flows)

---

## 🚀 Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Launch dev server**:
   ```bash
   npm run dev
   ```
3. **Build production bundle**:
   ```bash
   npm run build
   ```
   *The compiled production-ready assets will be created in the `/dist` directory.*
