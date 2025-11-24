// ═══════════════════════════════════════════════════════════════════════════
// SOFT PULSE
// A Calming BPM-Synced Breathing Interface
// ═══════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STATE
// ─────────────────────────────────────────────────────────────────────────────

let bpm = 90;
let beatDuration;
let lastBeatTime = 0;
let beatPhase = 0; // 0-1 within each beat
let beatCount = 0;
let globalBreath = 0;

// Visual elements
let orbs = [];
let ripples = [];
let particles = [];

// Colors - soft, dreamy palette
let colors = {
  bg: null,
  primary: null,
  secondary: null,
  accent: null,
  glow: null
};

// Audio
let audioContext = null;
let isAudioInit = false;

// ─────────────────────────────────────────────────────────────────────────────
// SETUP
// ─────────────────────────────────────────────────────────────────────────────

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);

  beatDuration = 60000 / bpm;

  // Soft, dreamy colors
  colors.bg = color(240, 15, 12); // Deep soft blue-black
  colors.primary = color(200, 40, 90); // Soft cyan
  colors.secondary = color(280, 35, 85); // Soft purple
  colors.accent = color(320, 30, 95); // Soft pink
  colors.glow = color(180, 25, 100); // Soft white-cyan

  // Create initial orbs
  createOrbs();

  // Instructions
  document.getElementById('instructions').style.display = 'flex';
}

function createOrbs() {
  orbs = [];

  // Central breathing orb
  orbs.push(new BreathingOrb(width / 2, height / 2, 120, colors.primary, true));

  // Surrounding smaller orbs
  const numOrbs = 6;
  for (let i = 0; i < numOrbs; i++) {
    const angle = (TWO_PI / numOrbs) * i;
    const dist = 200;
    const x = width / 2 + cos(angle) * dist;
    const y = height / 2 + sin(angle) * dist;
    const size = random(40, 70);
    const col = i % 2 === 0 ? colors.secondary : colors.accent;
    orbs.push(new BreathingOrb(x, y, size, col, false));
  }

  // Floating ambient orbs
  for (let i = 0; i < 8; i++) {
    const x = random(width * 0.1, width * 0.9);
    const y = random(height * 0.1, height * 0.9);
    const size = random(20, 45);
    const col = lerpColor(colors.secondary, colors.accent, random());
    orbs.push(new BreathingOrb(x, y, size, col, false, true));
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DRAW LOOP
// ─────────────────────────────────────────────────────────────────────────────

function draw() {
  // Update beat timing
  updateBeat();

  // Soft gradient background
  drawBackground();

  // Draw and update ripples (behind orbs)
  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].update();
    ripples[i].draw();
    if (ripples[i].isDead()) {
      ripples.splice(i, 1);
    }
  }

  // Draw floating particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].isDead()) {
      particles.splice(i, 1);
    }
  }

  // Draw and update orbs
  for (let orb of orbs) {
    orb.update(beatPhase, globalBreath);
    orb.draw();
  }

  // Draw soft vignette
  drawVignette();

  // Spawn ambient particles occasionally
  if (frameCount % 30 === 0) {
    spawnAmbientParticle();
  }
}

function updateBeat() {
  const now = millis();
  const timeSinceBeat = now - lastBeatTime;

  // Calculate phase within current beat (0-1)
  beatPhase = timeSinceBeat / beatDuration;

  // Global breath follows a smooth sine curve synced to beat
  globalBreath = (sin(beatPhase * TWO_PI - HALF_PI) + 1) / 2;

  // Check for new beat
  if (timeSinceBeat >= beatDuration) {
    lastBeatTime = now;
    beatCount++;
    onBeat();
  }
}

function onBeat() {
  // Trigger beat response on all orbs
  for (let orb of orbs) {
    orb.onBeat();
  }

  // Spawn ripple from center orb every 2 beats
  if (beatCount % 2 === 0 && orbs.length > 0) {
    ripples.push(new Ripple(orbs[0].x, orbs[0].y, colors.glow));
  }

  // Spawn particles on beat
  spawnBeatParticles();

  // Play soft sound
  if (isAudioInit) {
    playBeatSound();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// BREATHING ORB CLASS
// ─────────────────────────────────────────────────────────────────────────────

class BreathingOrb {
  constructor(x, y, baseSize, col, isMain = false, isFloating = false) {
    this.x = x;
    this.y = y;
    this.baseX = x;
    this.baseY = y;
    this.baseSize = baseSize;
    this.size = baseSize;
    this.color = col;
    this.isMain = isMain;
    this.isFloating = isFloating;

    this.breathScale = 1;
    this.targetBreathScale = 1;
    this.glowIntensity = 0;
    this.targetGlow = 0;

    // Floating motion
    this.floatOffset = random(TWO_PI);
    this.floatSpeed = random(0.005, 0.015);
    this.floatRadius = random(10, 30);

    // Sway
    this.swayAngle = random(TWO_PI);
    this.swaySpeed = random(0.01, 0.02);
  }

  onBeat() {
    // Expand slightly on beat (2-4%)
    this.targetBreathScale = this.isMain ? 1.04 : 1.025;
    this.targetGlow = 1;
  }

  update(beatPhase, globalBreath) {
    // Smooth interpolation back to base
    this.breathScale = lerp(this.breathScale, 1, 0.08);
    this.breathScale = lerp(this.breathScale, this.targetBreathScale, 0.3);
    this.targetBreathScale = lerp(this.targetBreathScale, 1, 0.05);

    // Glow fades smoothly
    this.glowIntensity = lerp(this.glowIntensity, this.targetGlow, 0.2);
    this.targetGlow = lerp(this.targetGlow, 0, 0.03);

    // Continuous subtle breathing tied to global breath
    const breathAdd = globalBreath * (this.isMain ? 0.02 : 0.015);
    this.size = this.baseSize * (this.breathScale + breathAdd);

    // Floating motion for ambient orbs
    if (this.isFloating) {
      this.floatOffset += this.floatSpeed;
      this.x = this.baseX + cos(this.floatOffset) * this.floatRadius;
      this.y = this.baseY + sin(this.floatOffset * 0.7) * this.floatRadius * 0.6;
    }

    // Gentle sway for all orbs
    this.swayAngle += this.swaySpeed;
    const swayX = sin(this.swayAngle) * 3;
    const swayY = cos(this.swayAngle * 0.8) * 2;
    this.x += swayX * 0.1;
    this.y += swayY * 0.1;
  }

  draw() {
    push();
    translate(this.x, this.y);

    // Outer glow layers
    noStroke();
    const glowLayers = this.isMain ? 5 : 3;
    for (let i = glowLayers; i > 0; i--) {
      const glowSize = this.size * (1 + i * 0.15 + this.glowIntensity * 0.1);
      const alpha = (10 - i * 1.5) * (0.5 + this.glowIntensity * 0.5);

      let glowCol = color(
        hue(this.color),
        saturation(this.color) * 0.5,
        brightness(this.color),
        alpha
      );
      fill(glowCol);
      ellipse(0, 0, glowSize, glowSize);
    }

    // Main orb with soft gradient effect (simulated with layers)
    const layers = 8;
    for (let i = layers; i > 0; i--) {
      const t = i / layers;
      const layerSize = this.size * t;
      const layerCol = color(
        hue(this.color),
        saturation(this.color) * t,
        brightness(this.color) * (0.8 + t * 0.2),
        60 + t * 40
      );
      fill(layerCol);
      ellipse(0, 0, layerSize, layerSize);
    }

    // Bright center highlight
    fill(hue(this.color), saturation(this.color) * 0.2, 100, 40 + this.glowIntensity * 30);
    ellipse(0, 0, this.size * 0.3, this.size * 0.3);

    pop();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// RIPPLE CLASS
// ─────────────────────────────────────────────────────────────────────────────

class Ripple {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.color = col;
    this.radius = 0;
    this.maxRadius = min(width, height) * 0.6;
    this.speed = 3;
    this.alpha = 50;
  }

  update() {
    this.radius += this.speed;
    // Smooth ease-out
    this.speed *= 0.98;
    this.alpha = map(this.radius, 0, this.maxRadius, 50, 0);
    this.alpha = max(0, this.alpha);
  }

  draw() {
    noFill();
    stroke(hue(this.color), saturation(this.color) * 0.5, brightness(this.color), this.alpha);
    strokeWeight(2);
    ellipse(this.x, this.y, this.radius * 2, this.radius * 2);

    // Inner ripple
    stroke(hue(this.color), saturation(this.color) * 0.3, brightness(this.color), this.alpha * 0.5);
    strokeWeight(1);
    ellipse(this.x, this.y, this.radius * 1.5, this.radius * 1.5);
  }

  isDead() {
    return this.alpha <= 0;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// PARTICLE CLASS
// ─────────────────────────────────────────────────────────────────────────────

class Particle {
  constructor(x, y, col, isBeat = false) {
    this.x = x;
    this.y = y;
    this.color = col;
    this.size = random(3, 8);
    this.alpha = random(40, 70);
    this.life = 1;
    this.decay = random(0.005, 0.015);

    if (isBeat) {
      // Beat particles move outward
      const angle = random(TWO_PI);
      this.vx = cos(angle) * random(0.5, 2);
      this.vy = sin(angle) * random(0.5, 2);
    } else {
      // Ambient particles drift slowly upward
      this.vx = random(-0.3, 0.3);
      this.vy = random(-0.5, -0.1);
    }
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.99;
    this.vy *= 0.99;
    this.life -= this.decay;

    // Gentle floating
    this.x += sin(frameCount * 0.02 + this.y * 0.01) * 0.2;
  }

  draw() {
    const a = this.alpha * this.life;
    noStroke();

    // Soft glow
    fill(hue(this.color), saturation(this.color) * 0.3, brightness(this.color), a * 0.3);
    ellipse(this.x, this.y, this.size * 2, this.size * 2);

    // Core
    fill(hue(this.color), saturation(this.color) * 0.5, brightness(this.color), a);
    ellipse(this.x, this.y, this.size, this.size);
  }

  isDead() {
    return this.life <= 0;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

function drawBackground() {
  // Soft gradient background
  noStroke();

  // Base color
  background(colors.bg);

  // Subtle radial gradient from center
  const centerX = width / 2;
  const centerY = height / 2;
  const maxDist = dist(0, 0, centerX, centerY);

  // Draw gradient circles
  for (let r = maxDist; r > 0; r -= 50) {
    const t = r / maxDist;
    const col = lerpColor(
      color(220, 20, 18), // Slightly lighter center
      colors.bg,
      t
    );
    fill(col);
    ellipse(centerX, centerY, r * 2, r * 2);
  }

  // Breathing background pulse
  const breathAlpha = globalBreath * 8;
  fill(200, 30, 50, breathAlpha);
  ellipse(centerX, centerY, width * 0.8, height * 0.8);
}

function drawVignette() {
  // Soft vignette effect
  noFill();
  for (let i = 0; i < 50; i++) {
    const alpha = map(i, 0, 50, 0, 40);
    stroke(0, 0, 0, alpha);
    strokeWeight(20);
    const inset = i * 10;
    rect(inset / 2, inset / 2, width - inset, height - inset, 100);
  }
}

function spawnBeatParticles() {
  const numParticles = 5;
  const centerOrb = orbs[0];

  for (let i = 0; i < numParticles; i++) {
    const col = random() > 0.5 ? colors.secondary : colors.accent;
    particles.push(new Particle(centerOrb.x, centerOrb.y, col, true));
  }
}

function spawnAmbientParticle() {
  const x = random(width);
  const y = height + 20;
  const col = lerpColor(colors.secondary, colors.accent, random());
  particles.push(new Particle(x, y, col, false));
}

// ─────────────────────────────────────────────────────────────────────────────
// AUDIO
// ─────────────────────────────────────────────────────────────────────────────

function initAudio() {
  if (isAudioInit) return;

  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  isAudioInit = true;

  document.getElementById('instructions').style.opacity = '0';
  setTimeout(() => {
    document.getElementById('instructions').style.display = 'none';
  }, 500);
}

function playBeatSound() {
  if (!audioContext) return;

  const now = audioContext.currentTime;

  // Soft, warm sine tone
  const osc = audioContext.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now); // A3 - warm base note
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.3);

  // Gentle envelope
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

  // Soft filter
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  filter.Q.value = 1;

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);

  osc.start(now);
  osc.stop(now + 0.4);

  // Add soft high harmonic on every 4th beat
  if (beatCount % 4 === 0) {
    const harm = audioContext.createOscillator();
    harm.type = 'sine';
    harm.frequency.value = 440;

    const harmGain = audioContext.createGain();
    harmGain.gain.setValueAtTime(0, now);
    harmGain.gain.linearRampToValueAtTime(0.05, now + 0.01);
    harmGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    harm.connect(harmGain);
    harmGain.connect(audioContext.destination);

    harm.start(now);
    harm.stop(now + 0.6);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTION
// ─────────────────────────────────────────────────────────────────────────────

function keyPressed() {
  initAudio();

  // Adjust BPM with arrow keys
  if (keyCode === UP_ARROW) {
    bpm = min(bpm + 5, 140);
    beatDuration = 60000 / bpm;
  } else if (keyCode === DOWN_ARROW) {
    bpm = max(bpm - 5, 60);
    beatDuration = 60000 / bpm;
  }

  // Manual beat trigger with spacebar
  if (key === ' ') {
    onBeat();
    lastBeatTime = millis();
  }
}

function mousePressed() {
  initAudio();

  // Create ripple at mouse position
  ripples.push(new Ripple(mouseX, mouseY, colors.accent));

  // Spawn particles at click
  for (let i = 0; i < 8; i++) {
    const col = lerpColor(colors.primary, colors.accent, random());
    particles.push(new Particle(mouseX, mouseY, col, true));
  }

  // Trigger beat response on nearby orbs
  for (let orb of orbs) {
    const d = dist(mouseX, mouseY, orb.x, orb.y);
    if (d < 200) {
      orb.onBeat();
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  createOrbs();
}
