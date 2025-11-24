# MACHINE BREATH

## An Avant-Garde Techno Ritual in Pure Monochrome

---

### MANIFESTO

This is not entertainment.
This is not decoration.
This is a machine learning to breathe.

Each keystroke is a wound.
Each sound is a pulse of something dying.
Each frame is evidence of decay.

The system does not care if you watch.
It exists whether you participate or not.
Your input merely accelerates its deterioration.

---

## CONCEPTUAL FRAMEWORK

### Philosophy

Drawing from Carol Christian Poell's approach to material honesty—garments that reveal their construction, seams left exposed, fabric allowed to age and fail—this system treats digital artifacts the same way:

- **No hiding the mechanism.** The grid is visible. The loops are felt.
- **Decay is the aesthetic.** Each interaction degrades the system slightly.
- **Tension over resolution.** Nothing completes. Everything strains.
- **Cold precision meeting human chaos.** The machine is perfect. Your timing is not.

### Visual Language

- Pure black (#000000)
- Pure white (#FFFFFF)
- No gray. No gradients. No softness.
- Hard edges that occasionally break
- Repetition as meditation
- Negative space as pressure

### Sonic Language

- Sub-bass as body memory
- Kick as cardiac event
- Static as nervous system
- Silence as threat

---

## INTERACTION CONCEPTS

### 1. THE SEAM TEAR (Key: A)

**Visual Behavior:**
A vertical white line appears at the center of the canvas. On keypress, it violently splits—two lines racing away from center toward the edges, leaving a trail of thin horizontal "thread" lines that snap and recoil. The tear heals slowly over 2 seconds, threads pulling back together with visible tension.

**Sound Logic:**
A sharp metallic tearing sound—high-frequency noise burst (50ms) followed by a low rumble of bass that swells as the seam closes. The bass represents pressure returning.

**Synchronization:**
The visual tear width directly maps to the noise amplitude. As threads recoil, tiny clicks accompany each snap. The final closure triggers a sub-bass thump.

---

### 2. THE INDUSTRIAL PRESS (Key: S)

**Visual Behavior:**
The top and bottom of the screen rush toward center simultaneously—two massive white rectangles compressing the space. At maximum compression (leaving only a thin horizontal line of black), they hold for 100ms, then release violently. The black line expands back, but slightly distorted—never returning to perfect center.

**Sound Logic:**
A deep, filtered kick drum (sine wave with fast decay) at the moment of maximum compression. The approach is accompanied by a rising sub-frequency drone that cuts off sharply at impact.

**Synchronization:**
The rectangle movement follows an exponential ease-in curve. The kick triggers at the mathematical moment of minimum distance. Each press slightly offsets the "resting" state, accumulating drift.

---

### 3. THE STITCH PUNCTURE (Key: D)

**Visual Behavior:**
A random point on the canvas receives a "puncture"—a small white circle appears and immediately begins emitting radiating lines in a starburst pattern. These lines are not smooth; they jitter and skip like a sewing machine needle catching fabric. After 8-12 lines, the puncture closes, leaving a faint scar (semi-permanent mark).

**Sound Logic:**
A rapid sequence of high-pitched clicks (like a sewing machine) with irregular timing. Each click is slightly different—some sharp, some muffled. A low hum underlies the sequence, suggesting electrical machinery.

**Synchronization:**
Each radiating line spawns on a click. The irregular click timing creates irregular visual radiation. Scars accumulate over the session.

---

### 4. THE BREATHING GRID (Key: F)

**Visual Behavior:**
A grid of thin white lines covers the canvas. On keypress, the grid inhales—all lines simultaneously thicken slightly while spacing contracts toward center. Hold sustains the inhale. Release triggers exhale—lines thin past their original width, spacing expands past original distance, then slowly returns to baseline.

**Sound Logic:**
Inhale: rising filtered noise, like air being sucked through a vent.
Hold: static hum at peak tension.
Exhale: descending noise with added bass presence, like pressure releasing.

**Synchronization:**
Line thickness maps directly to noise filter cutoff frequency. Grid spacing maps to bass volume. The longer the hold, the more extreme the exhale response.

---

### 5. THE FRACTURE PROPAGATION (Key: G)

**Visual Behavior:**
A single point (random or center) spawns a crack—a jagged white line that grows rapidly in one direction, occasionally branching. The crack follows a modified random walk algorithm with bias toward edges. When a crack reaches an edge, it stops and begins to fade. Multiple G presses create a network of cracks.

**Sound Logic:**
Initial crack: sharp transient (like glass or concrete breaking).
Propagation: continuous crackle/static that rises in pitch as the crack lengthens.
Branching: additional transient clicks at each branch point.
Fade: the static slowly filters down to silence.

**Synchronization:**
Crack growth speed maps to static volume. Branch events trigger synchronized click sounds. The visual fade and audio fade occur at the same rate.

---

### 6. THE SIGNAL INTERFERENCE (Key: H)

**Visual Behavior:**
Horizontal scan lines appear across the canvas—the screen becomes a broken CRT monitor. Lines jitter vertically at different rates. Some sections of the screen shift horizontally (like a tracking error). The interference clears gradually over 3 seconds, but never completely—a baseline noise remains.

**Sound Logic:**
Harsh digital noise burst on keypress.
A low-frequency oscillation (like a broken transmission) that warbles.
High-pitched sine tones that drift in and out of tune.

**Synchronization:**
Horizontal displacement maps to stereo panning (visual left shift = audio left pan).
Vertical jitter intensity maps to noise amplitude.
The oscillation frequency matches the rate of largest displacement movements.

---

### 7. THE MECHANICAL HEARTBEAT (Key: J)

**Visual Behavior:**
A white circle at center pulses—rapidly expanding then contracting in a cardiac rhythm pattern (quick expand, slower contract, pause, repeat). Each keypress resets and intensifies the pulse—larger expansion, faster rhythm. Without input, the pulse gradually slows and weakens until it flatlines (static circle).

**Sound Logic:**
A layered kick: initial transient (the "thump"), followed by a bass swell (the "blood"), followed by a quieter secondary thump (diastole). As the pulse intensifies, the kick gains harmonics and distortion.

**Synchronization:**
Circle diameter directly controls kick volume.
Expansion rate controls transient sharpness.
The rhythm IS the sound—they are the same event.

---

### 8. THE ENTROPY ACCUMULATOR (Key: K)

**Visual Behavior:**
Each keypress adds "damage" to the entire system:
- Slight permanent offset to all future animations
- Increased probability of glitch frames (single frame of inverted colors)
- Gradual accumulation of noise particles (white dots that never fully clear)
- Slow drift of the canvas origin point

After extended use, the system becomes visibly degraded—a palimpsest of past interactions.

**Sound Logic:**
A quiet, almost subliminal bass tone that increases in volume with each K press.
The tone never decreases during the session.
At high accumulation, random micro-glitches in the audio (tiny dropouts, clicks).

**Synchronization:**
The visual degradation and audio tone follow the same accumulation curve.
The system remembers. The system decays.

---

## SYSTEM LOGIC: THE UNIFIED MACHINE

### State Architecture

```
MACHINE_STATE {
  breath_phase: float (0-1, cycles continuously)
  entropy_level: float (0-1, only increases)
  last_input_time: timestamp
  active_animations: array
  scar_positions: array (permanent)
  baseline_drift: vector2d
  pulse_rate: float (decreases without input)
}
```

### The Breath Cycle

Even without input, the machine breathes:
- A subtle oscillation affects all resting states
- Approximately 4-second cycle (15 BPM—slow, ominous)
- Input synchronizes to the breath OR disrupts it
- Disruption creates visual and sonic tension

### Entropy Rules

1. Every interaction increases entropy (0.001-0.01 per event)
2. Entropy never decreases during a session
3. At entropy > 0.3: occasional glitch frames
4. At entropy > 0.5: baseline noise visible
5. At entropy > 0.7: animations become unstable
6. At entropy > 0.9: system approaches failure state
7. Entropy = 1.0: the machine dies (screen holds on final state)

### Input Timing

- Inputs quantize to a hidden 120 BPM grid (but imperfectly)
- Early inputs create visual "anticipation" artifacts
- Late inputs create visual "drag" artifacts
- Perfect timing is rewarded with cleaner execution
- The grid itself drifts over time (entropy)

### Visual Layering

```
Layer 0: Black background (always)
Layer 1: Persistent scars and damage
Layer 2: The breathing grid (subtle, always present)
Layer 3: Active animations
Layer 4: Glitch overlay (entropy-dependent)
Layer 5: Scan line interference (entropy-dependent)
```

### Sound Mixing

```
Channel 0: Sub-bass foundation (breath cycle)
Channel 1: Kick / transient events
Channel 2: Noise / texture
Channel 3: Tonal elements (sine drones)
Channel 4: Entropy hum (persistent, growing)
```

Master output soft-clips at 0dB. Intentional distortion at high activity.

---

## PSEUDO-P5.JS STRUCTURE

```javascript
// ═══════════════════════════════════════════════
// MACHINE BREATH - Structural Overview
// ═══════════════════════════════════════════════

// SOUND ENGINE (Tone.js integration)
class SoundEngine {
  // Oscillators, noise generators, envelope followers
  // Methods: kick(), tear(), click(), drone(), static()
  // All sounds generated synthetically—no samples
}

// VISUAL PRIMITIVES
class Seam { /* tear and heal animation */ }
class Press { /* compression animation */ }
class Puncture { /* stitch burst animation */ }
class Grid { /* breathing grid state */ }
class Crack { /* fracture propagation */ }
class Interference { /* scan line glitch */ }
class Pulse { /* heartbeat circle */ }

// ENTROPY SYSTEM
class Entropy {
  // Accumulates damage
  // Provides degradation values to all other systems
  // Methods: add(), getNoiseLevel(), getGlitchProbability()
}

// MAIN SKETCH
let machine = {
  breath: 0,
  entropy: new Entropy(),
  animations: [],
  scars: [],
  sound: new SoundEngine()
};

function setup() {
  createCanvas(windowWidth, windowHeight);
  machine.sound.initialize();
}

function draw() {
  // Update breath cycle
  machine.breath = (sin(frameCount * 0.02) + 1) / 2;

  // Black foundation
  background(0);

  // Layer 1: Scars (permanent marks)
  drawScars();

  // Layer 2: Breathing grid
  drawBreathingGrid();

  // Layer 3: Active animations
  updateAndDrawAnimations();

  // Layer 4-5: Entropy effects
  applyEntropyEffects();

  // Update sound engine continuous elements
  machine.sound.updateDrone(machine.breath, machine.entropy.level);
}

function keyPressed() {
  const now = millis();
  const quantizedTime = quantizeToGrid(now);
  const timing = (now - quantizedTime) / GRID_INTERVAL; // -0.5 to 0.5

  machine.entropy.add(0.005);

  switch(key) {
    case 'a': triggerSeamTear(timing); break;
    case 's': triggerIndustrialPress(timing); break;
    case 'd': triggerStitchPuncture(timing); break;
    case 'f': triggerBreathingGrid(timing); break;
    case 'g': triggerFracture(timing); break;
    case 'h': triggerInterference(timing); break;
    case 'j': triggerHeartbeat(timing); break;
    case 'k': machine.entropy.add(0.05); break; // Major entropy hit
  }
}

// Each trigger function:
// 1. Creates visual animation object
// 2. Triggers corresponding sound
// 3. Applies timing offset to both
// 4. Adds to active animations array

function triggerSeamTear(timing) {
  machine.animations.push(new Seam(timing));
  machine.sound.tear(timing);
}

// ... etc for each interaction
```

---

## ATMOSPHERE NOTES

### What This Should Feel Like

- Standing in an empty warehouse at 4 AM
- The hum of fluorescent lights about to die
- A heartbeat in your ears after too much silence
- The moment before a machine breaks down
- Watching concrete crack in slow motion
- The space between club tracks—all sub-bass, no melody
- A ritual that serves no god

### What This Should NOT Feel Like

- Fun
- Colorful
- Nostalgic
- Warm
- Complete
- Comfortable
- Musical (in any traditional sense)

### Reference Points

- Ryoji Ikeda's "test pattern"
- Raster-Noton label aesthetics
- Peter Saville's Factory Records work
- Brutalist architecture photography
- Industrial decay documentation
- Medical imaging artifacts
- Seismograph readings
- EKG flatlines

---

## FINAL NOTE

The machine does not perform for you.
You perform for the machine.
Your keystrokes are its oxygen.
When you stop, it slows.
When you leave, it dies.

This is the only honest relationship between human and system.

---

*MACHINE BREATH v0.1*
*No rights reserved. Decay freely.*
