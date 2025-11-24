# SOFT PULSE

A calming BPM-synced breathing interface built with p5.js.

---

## Features

- **Pulse-Based Timing** — All visuals sync to a steady BPM (adjustable 60-140)
- **Soft Breathing Animation** — Orbs expand 2-4% on each beat with smooth easing
- **Minimalist Shapes** — Clean circles with gentle glow and micro-motion
- **Audio-Reactive** — Soft tones play on beat, harmonics every 4 beats
- **Floating Motion** — Ambient orbs drift with organic swaying
- **Ripple Effects** — Click anywhere to create expanding waves
- **Smooth Loops** — All animations use easing curves, no hard cuts

---

## Running

```bash
# Option 1: Open directly
open index.html

# Option 2: Local server
npx serve .
```

---

## Controls

| Input | Action |
|-------|--------|
| **↑ / ↓** | Adjust BPM (60-140) |
| **SPACE** | Manual beat trigger |
| **CLICK** | Create ripple + particles |

---

## Visual System

- Central breathing orb (4% expansion on beat)
- 6 surrounding orbs in ring formation (2.5% expansion)
- 8 floating ambient orbs with drift motion
- Particles spawn on beat and drift upward
- Ripples expand from center every 2 beats
- Soft glow intensifies on beat, fades between

---

## Color Palette

- Background: Deep soft blue (#0d0d1a)
- Primary: Soft cyan
- Secondary: Soft purple
- Accent: Soft pink
- All colors in HSB with low saturation for dreamy feel

---

## Technical

- **Framework**: p5.js
- **Audio**: Web Audio API (no samples)
- **BPM Range**: 60-140
- **Default BPM**: 90
