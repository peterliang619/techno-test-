// ═══════════════════════════════════════════════════════════════════════════
// MACHINE BREATH
// An Avant-Garde Techno Ritual in Pure Monochrome
// ═══════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// SOUND ENGINE
// ─────────────────────────────────────────────────────────────────────────────

class SoundEngine {
  constructor() {
    this.initialized = false;
    this.audioContext = null;
    this.masterGain = null;
    this.entropyGain = null;
    this.entropyOsc = null;
  }

  async initialize() {
    if (this.initialized) return;

    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Master output with soft clipping
    this.masterGain = this.audioContext.createGain();
    this.masterGain.gain.value = 0.7;

    // Compressor for that industrial squeeze
    this.compressor = this.audioContext.createDynamicsCompressor();
    this.compressor.threshold.value = -24;
    this.compressor.knee.value = 30;
    this.compressor.ratio.value = 12;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.25;

    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.audioContext.destination);

    // Persistent entropy drone
    this.entropyGain = this.audioContext.createGain();
    this.entropyGain.gain.value = 0;
    this.entropyGain.connect(this.masterGain);

    this.entropyOsc = this.audioContext.createOscillator();
    this.entropyOsc.type = 'sine';
    this.entropyOsc.frequency.value = 35; // Sub-bass
    this.entropyOsc.connect(this.entropyGain);
    this.entropyOsc.start();

    this.initialized = true;
  }

  updateEntropyDrone(level) {
    if (!this.initialized) return;
    this.entropyGain.gain.linearRampToValueAtTime(level * 0.3, this.audioContext.currentTime + 0.1);
  }

  // SEAM TEAR - metallic rip + bass swell
  tear() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    // High frequency noise burst
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.value = 3000;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, now);
    noiseGain.gain.exponentialDecayTo = 0.01;
    noiseGain.gain.linearRampToValueAtTime(0.01, now + 0.05);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noiseSource.start(now);
    noiseSource.stop(now + 0.05);

    // Bass swell for closing
    const bassOsc = ctx.createOscillator();
    bassOsc.type = 'sine';
    bassOsc.frequency.value = 50;

    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0, now);
    bassGain.gain.linearRampToValueAtTime(0.4, now + 1.5);
    bassGain.gain.linearRampToValueAtTime(0, now + 2);

    bassOsc.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + 2);
  }

  // INDUSTRIAL PRESS - deep kick with drone
  kick() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    // Kick oscillator with pitch drop
    const kickOsc = ctx.createOscillator();
    kickOsc.type = 'sine';
    kickOsc.frequency.setValueAtTime(150, now);
    kickOsc.frequency.exponentialRampToValueAtTime(30, now + 0.15);

    const kickGain = ctx.createGain();
    kickGain.gain.setValueAtTime(1, now);
    kickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    // Add slight distortion
    const distortion = ctx.createWaveShaper();
    distortion.curve = this.makeDistortionCurve(50);

    kickOsc.connect(distortion);
    distortion.connect(kickGain);
    kickGain.connect(this.masterGain);
    kickOsc.start(now);
    kickOsc.stop(now + 0.4);

    // Rising drone before impact
    const droneOsc = ctx.createOscillator();
    droneOsc.type = 'sawtooth';
    droneOsc.frequency.setValueAtTime(40, now);
    droneOsc.frequency.linearRampToValueAtTime(80, now + 0.15);

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 200;

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.3, now);
    droneGain.gain.linearRampToValueAtTime(0, now + 0.15);

    droneOsc.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(this.masterGain);
    droneOsc.start(now);
    droneOsc.stop(now + 0.15);
  }

  // STITCH PUNCTURE - sewing machine clicks
  stitch(duration = 0.5) {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    const numClicks = Math.floor(8 + Math.random() * 4);

    for (let i = 0; i < numClicks; i++) {
      const clickTime = now + (i / numClicks) * duration + (Math.random() - 0.5) * 0.02;

      // High pitched click
      const clickOsc = ctx.createOscillator();
      clickOsc.type = 'square';
      clickOsc.frequency.value = 2000 + Math.random() * 1000;

      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0, clickTime);
      clickGain.gain.linearRampToValueAtTime(0.2, clickTime + 0.002);
      clickGain.gain.exponentialRampToValueAtTime(0.01, clickTime + 0.015);

      clickOsc.connect(clickGain);
      clickGain.connect(this.masterGain);
      clickOsc.start(clickTime);
      clickOsc.stop(clickTime + 0.02);
    }

    // Underlying electrical hum
    const humOsc = ctx.createOscillator();
    humOsc.type = 'sawtooth';
    humOsc.frequency.value = 60;

    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 150;

    const humGain = ctx.createGain();
    humGain.gain.setValueAtTime(0.15, now);
    humGain.gain.linearRampToValueAtTime(0, now + duration);

    humOsc.connect(humFilter);
    humFilter.connect(humGain);
    humGain.connect(this.masterGain);
    humOsc.start(now);
    humOsc.stop(now + duration);
  }

  // BREATHING GRID - filtered noise inhale/exhale
  breathIn() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.8, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.linearRampToValueAtTime(2000, now + 0.8);
    filter.Q.value = 2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.8);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noiseSource.start(now);
  }

  breathOut() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2000, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + 1.2);
    filter.Q.value = 1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.linearRampToValueAtTime(0, now + 1.2);

    // Add bass on exhale
    const bassOsc = ctx.createOscillator();
    bassOsc.type = 'sine';
    bassOsc.frequency.value = 45;

    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.25, now);
    bassGain.gain.linearRampToValueAtTime(0, now + 1.2);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noiseSource.start(now);

    bassOsc.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + 1.2);
  }

  // FRACTURE - breaking sound with propagating crackle
  fracture() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    // Initial crack transient
    const crackBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.03, ctx.sampleRate);
    const crackData = crackBuffer.getChannelData(0);
    for (let i = 0; i < crackData.length; i++) {
      crackData[i] = (Math.random() * 2 - 1) * (1 - i / crackData.length);
    }

    const crackSource = ctx.createBufferSource();
    crackSource.buffer = crackBuffer;

    const crackGain = ctx.createGain();
    crackGain.gain.value = 0.7;

    crackSource.connect(crackGain);
    crackGain.connect(this.masterGain);
    crackSource.start(now);

    // Continuing crackle
    const crackleBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const crackleData = crackleBuffer.getChannelData(0);
    for (let i = 0; i < crackleData.length; i++) {
      crackleData[i] = Math.random() < 0.02 ? (Math.random() * 2 - 1) : 0;
    }

    const crackleSource = ctx.createBufferSource();
    crackleSource.buffer = crackleBuffer;

    const crackleFilter = ctx.createBiquadFilter();
    crackleFilter.type = 'highpass';
    crackleFilter.frequency.setValueAtTime(1000, now);
    crackleFilter.frequency.linearRampToValueAtTime(4000, now + 2);

    const crackleGain = ctx.createGain();
    crackleGain.gain.setValueAtTime(0.4, now);
    crackleGain.gain.linearRampToValueAtTime(0, now + 2);

    crackleSource.connect(crackleFilter);
    crackleFilter.connect(crackleGain);
    crackleGain.connect(this.masterGain);
    crackleSource.start(now);
  }

  // INTERFERENCE - digital noise and warble
  interference() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    // Harsh digital noise burst
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      // Bit-crushed noise
      noiseData[i] = Math.floor((Math.random() * 2 - 1) * 8) / 8;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.5, now);
    noiseGain.gain.linearRampToValueAtTime(0.1, now + 0.1);

    noiseSource.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noiseSource.start(now);

    // Warbling oscillator
    const warbleOsc = ctx.createOscillator();
    warbleOsc.type = 'sine';

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 3;

    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 50;

    lfo.connect(lfoGain);
    lfoGain.connect(warbleOsc.frequency);
    warbleOsc.frequency.value = 200;

    const warbleGain = ctx.createGain();
    warbleGain.gain.setValueAtTime(0.2, now);
    warbleGain.gain.linearRampToValueAtTime(0, now + 3);

    warbleOsc.connect(warbleGain);
    warbleGain.connect(this.masterGain);

    lfo.start(now);
    warbleOsc.start(now);
    warbleOsc.stop(now + 3);
    lfo.stop(now + 3);
  }

  // HEARTBEAT - cardiac kick pattern
  heartbeat(intensity = 1) {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    // Systole - main thump
    const sys = ctx.createOscillator();
    sys.type = 'sine';
    sys.frequency.setValueAtTime(80 * intensity, now);
    sys.frequency.exponentialRampToValueAtTime(30, now + 0.15);

    const sysGain = ctx.createGain();
    sysGain.gain.setValueAtTime(0.6 * intensity, now);
    sysGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    sys.connect(sysGain);
    sysGain.connect(this.masterGain);
    sys.start(now);
    sys.stop(now + 0.2);

    // Diastole - secondary thump
    const dia = ctx.createOscillator();
    dia.type = 'sine';
    dia.frequency.setValueAtTime(60 * intensity, now + 0.15);
    dia.frequency.exponentialRampToValueAtTime(25, now + 0.3);

    const diaGain = ctx.createGain();
    diaGain.gain.setValueAtTime(0, now);
    diaGain.gain.setValueAtTime(0.3 * intensity, now + 0.15);
    diaGain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    dia.connect(diaGain);
    diaGain.connect(this.masterGain);
    dia.start(now);
    dia.stop(now + 0.35);
  }

  // ENTROPY HIT - deep rumble
  entropyHit() {
    if (!this.initialized) return;
    const ctx = this.audioContext;
    const now = ctx.currentTime;

    const rumble = ctx.createOscillator();
    rumble.type = 'sine';
    rumble.frequency.value = 25;

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.5, now);
    rumbleGain.gain.linearRampToValueAtTime(0, now + 1);

    rumble.connect(rumbleGain);
    rumbleGain.connect(this.masterGain);
    rumble.start(now);
    rumble.stop(now + 1);
  }

  makeDistortionCurve(amount) {
    const samples = 44100;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// VISUAL CLASSES
// ─────────────────────────────────────────────────────────────────────────────

class Seam {
  constructor(x) {
    this.x = x || width / 2;
    this.leftX = this.x;
    this.rightX = this.x;
    this.threads = [];
    this.phase = 'tearing'; // tearing, healing
    this.life = 1;
    this.tearSpeed = width * 0.02;
    this.maxTear = width * 0.4;
  }

  update() {
    if (this.phase === 'tearing') {
      this.leftX -= this.tearSpeed;
      this.rightX += this.tearSpeed;

      // Spawn threads
      if (frameCount % 2 === 0 && Math.random() > 0.3) {
        const y = random(height * 0.2, height * 0.8);
        this.threads.push({
          y: y,
          leftX: this.leftX,
          rightX: this.rightX,
          broken: false,
          tension: 1
        });
      }

      if (this.rightX - this.leftX > this.maxTear) {
        this.phase = 'healing';
      }
    } else {
      // Healing
      this.leftX += this.tearSpeed * 0.3;
      this.rightX -= this.tearSpeed * 0.3;
      this.life -= 0.008;

      // Threads snap and recoil
      for (let t of this.threads) {
        if (!t.broken && Math.random() > 0.95) {
          t.broken = true;
        }
        if (t.broken) {
          t.tension *= 0.9;
        }
      }
    }
  }

  draw() {
    stroke(255);
    strokeWeight(2);

    // Main tear lines
    line(this.leftX, 0, this.leftX, height);
    line(this.rightX, 0, this.rightX, height);

    // Threads
    strokeWeight(1);
    for (let t of this.threads) {
      if (!t.broken) {
        line(this.leftX, t.y, this.rightX, t.y);
      } else {
        // Broken thread recoils
        const recoilL = lerp(this.leftX, t.leftX, t.tension);
        const recoilR = lerp(this.rightX, t.rightX, t.tension);
        line(this.leftX, t.y, recoilL, t.y + random(-2, 2));
        line(this.rightX, t.y, recoilR, t.y + random(-2, 2));
      }
    }
  }

  isDead() {
    return this.life <= 0;
  }
}

class Press {
  constructor() {
    this.topY = 0;
    this.bottomY = height;
    this.phase = 'compressing';
    this.compressionTarget = height / 2;
    this.speed = height * 0.08;
    this.holdFrames = 6;
    this.holdCount = 0;
    this.drift = random(-10, 10);
  }

  update() {
    if (this.phase === 'compressing') {
      this.topY += this.speed;
      this.bottomY -= this.speed;

      if (this.bottomY - this.topY < 20) {
        this.phase = 'holding';
      }
    } else if (this.phase === 'holding') {
      this.holdCount++;
      if (this.holdCount > this.holdFrames) {
        this.phase = 'releasing';
      }
    } else {
      this.topY -= this.speed * 1.5;
      this.bottomY += this.speed * 1.5;
    }
  }

  draw() {
    fill(255);
    noStroke();
    rect(0, 0, width, this.topY);
    rect(0, this.bottomY, width, height - this.bottomY);

    // Compression line
    if (this.phase === 'holding') {
      stroke(0);
      strokeWeight(3);
      line(0, height / 2 + this.drift, width, height / 2 + this.drift);
    }
  }

  isDead() {
    return this.topY < 0 && this.bottomY > height;
  }
}

class Puncture {
  constructor(x, y) {
    this.x = x || random(width * 0.2, width * 0.8);
    this.y = y || random(height * 0.2, height * 0.8);
    this.lines = [];
    this.maxLines = floor(random(8, 13));
    this.spawnRate = 3;
    this.frameCount = 0;
    this.closing = false;
    this.radius = 5;
  }

  update() {
    this.frameCount++;

    if (!this.closing && this.frameCount % this.spawnRate === 0) {
      const angle = random(TWO_PI);
      const length = random(30, 100);
      this.lines.push({
        angle: angle,
        length: 0,
        maxLength: length,
        jitter: random(0.5, 1.5)
      });

      if (this.lines.length >= this.maxLines) {
        this.closing = true;
      }
    }

    for (let l of this.lines) {
      if (l.length < l.maxLength) {
        l.length += l.jitter * 3;
      }
    }

    if (this.closing) {
      this.radius *= 0.95;
    }
  }

  draw() {
    stroke(255);
    strokeWeight(1);

    // Radiating lines with jitter
    for (let l of this.lines) {
      const jitterX = random(-1, 1) * l.jitter;
      const jitterY = random(-1, 1) * l.jitter;
      const endX = this.x + cos(l.angle) * l.length + jitterX;
      const endY = this.y + sin(l.angle) * l.length + jitterY;
      line(this.x, this.y, endX, endY);
    }

    // Central puncture
    fill(255);
    noStroke();
    ellipse(this.x, this.y, this.radius * 2);
  }

  isDead() {
    return this.radius < 0.5;
  }

  getScar() {
    return { x: this.x, y: this.y, lines: this.lines.map(l => ({ angle: l.angle, length: l.length * 0.3 })) };
  }
}

class BreathingGrid {
  constructor() {
    this.baseSpacing = 40;
    this.baseWeight = 1;
    this.spacing = this.baseSpacing;
    this.weight = this.baseWeight;
    this.phase = 'inhale';
    this.intensity = 0;
    this.maxIntensity = 1;
    this.isHolding = false;
  }

  inhale() {
    this.phase = 'inhale';
    this.isHolding = false;
  }

  hold() {
    this.isHolding = true;
  }

  exhale() {
    this.phase = 'exhale';
    this.isHolding = false;
  }

  update() {
    if (this.phase === 'inhale' && !this.isHolding) {
      this.intensity = min(this.intensity + 0.05, this.maxIntensity);
    } else if (this.phase === 'exhale') {
      this.intensity = max(this.intensity - 0.03, -0.5);
      if (this.intensity <= -0.5) {
        this.phase = 'return';
      }
    } else if (this.phase === 'return') {
      this.intensity *= 0.95;
      if (abs(this.intensity) < 0.01) {
        this.intensity = 0;
        this.phase = 'idle';
      }
    }

    this.spacing = this.baseSpacing * (1 - this.intensity * 0.3);
    this.weight = this.baseWeight * (1 + this.intensity * 0.5);
  }

  draw() {
    stroke(255, 100);
    strokeWeight(this.weight);

    const offsetX = (width / 2) * this.intensity * 0.1;
    const offsetY = (height / 2) * this.intensity * 0.1;

    // Vertical lines
    for (let x = offsetX; x < width; x += this.spacing) {
      line(x, 0, x, height);
    }
    for (let x = -offsetX + this.spacing; x > 0; x -= this.spacing) {
      line(x, 0, x, height);
    }

    // Horizontal lines
    for (let y = offsetY; y < height; y += this.spacing) {
      line(0, y, width, y);
    }
    for (let y = -offsetY + this.spacing; y > 0; y -= this.spacing) {
      line(0, y, width, y);
    }
  }

  isActive() {
    return this.phase !== 'idle';
  }
}

class Crack {
  constructor(x, y) {
    this.segments = [{ x: x || width / 2, y: y || height / 2 }];
    this.growing = true;
    this.growSpeed = 8;
    this.direction = random(TWO_PI);
    this.life = 1;
    this.branches = [];
  }

  update() {
    if (this.growing) {
      const last = this.segments[this.segments.length - 1];

      // Jagged movement
      this.direction += random(-0.3, 0.3);

      const newX = last.x + cos(this.direction) * this.growSpeed;
      const newY = last.y + sin(this.direction) * this.growSpeed;

      this.segments.push({ x: newX, y: newY });

      // Branching
      if (Math.random() > 0.92 && this.branches.length < 3) {
        this.branches.push(new Crack(last.x, last.y));
      }

      // Stop at edges
      if (newX < 0 || newX > width || newY < 0 || newY > height) {
        this.growing = false;
      }
    } else {
      this.life -= 0.01;
    }

    for (let b of this.branches) {
      b.update();
    }
  }

  draw() {
    stroke(255, this.life * 255);
    strokeWeight(2);
    noFill();

    beginShape();
    for (let s of this.segments) {
      vertex(s.x, s.y);
    }
    endShape();

    for (let b of this.branches) {
      b.draw();
    }
  }

  isDead() {
    return this.life <= 0;
  }
}

class Interference {
  constructor() {
    this.scanLines = [];
    this.numLines = floor(height / 4);
    for (let i = 0; i < this.numLines; i++) {
      this.scanLines.push({
        y: (i / this.numLines) * height,
        offsetX: 0,
        jitterSpeed: random(0.5, 2)
      });
    }
    this.intensity = 1;
    this.baselineNoise = 0.1;
  }

  update() {
    this.intensity *= 0.98;

    for (let line of this.scanLines) {
      if (Math.random() > 0.7) {
        line.offsetX = (random(-1, 1) * width * 0.1) * this.intensity;
      }
      line.offsetX *= 0.9;

      // Vertical jitter
      line.y += random(-1, 1) * line.jitterSpeed * this.intensity;
    }
  }

  draw() {
    stroke(255);
    strokeWeight(1);

    for (let line of this.scanLines) {
      const alpha = map(this.intensity, 0, 1, 50, 255);
      stroke(255, alpha);

      // Draw scan line with offset
      const y = line.y % height;
      beginShape();
      for (let x = 0; x < width; x += 10) {
        const noise = random(-2, 2) * this.intensity;
        vertex(x + line.offsetX, y + noise);
      }
      endShape();
    }
  }

  isDead() {
    return this.intensity < this.baselineNoise;
  }
}

class Pulse {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
    this.radius = 50;
    this.targetRadius = 50;
    this.baseRadius = 50;
    this.phase = 'rest'; // rest, expand, contract, pause
    this.intensity = 1;
    this.bpm = 60;
    this.framesSinceInput = 0;
  }

  trigger() {
    this.intensity = min(this.intensity + 0.3, 2);
    this.bpm = min(this.bpm + 20, 180);
    this.framesSinceInput = 0;
    this.phase = 'expand';
  }

  update() {
    this.framesSinceInput++;

    // Decay without input
    if (this.framesSinceInput > 120) {
      this.bpm = max(this.bpm - 0.5, 30);
      this.intensity = max(this.intensity - 0.005, 0.3);
    }

    const beatFrames = (60 / this.bpm) * 60;

    if (this.phase === 'expand') {
      this.radius += (this.baseRadius * this.intensity * 0.5 - (this.radius - this.baseRadius)) * 0.3;
      if (this.radius > this.baseRadius * (1 + this.intensity * 0.4)) {
        this.phase = 'contract';
      }
    } else if (this.phase === 'contract') {
      this.radius += (this.baseRadius * 0.8 - this.radius) * 0.15;
      if (this.radius < this.baseRadius * 0.85) {
        this.phase = 'pause';
        this.pauseFrames = 0;
      }
    } else if (this.phase === 'pause') {
      this.pauseFrames++;
      if (this.pauseFrames > beatFrames * 0.3) {
        this.phase = 'rest';
      }
    } else {
      // Rest - slowly return to base
      this.radius += (this.baseRadius - this.radius) * 0.05;
    }
  }

  draw() {
    noFill();
    stroke(255);
    strokeWeight(2);
    ellipse(this.x, this.y, this.radius * 2);

    // Inner ring
    strokeWeight(1);
    ellipse(this.x, this.y, this.radius * 1.5);
  }

  isFlatlining() {
    return this.bpm <= 30 && this.intensity <= 0.3;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ENTROPY SYSTEM
// ─────────────────────────────────────────────────────────────────────────────

class Entropy {
  constructor() {
    this.level = 0;
    this.noiseParticles = [];
    this.drift = { x: 0, y: 0 };
  }

  add(amount) {
    this.level = min(this.level + amount, 1);

    // Add noise particles
    const numParticles = floor(amount * 100);
    for (let i = 0; i < numParticles; i++) {
      this.noiseParticles.push({
        x: random(width),
        y: random(height),
        life: random(0.5, 1)
      });
    }

    // Add drift
    this.drift.x += random(-2, 2) * amount;
    this.drift.y += random(-2, 2) * amount;
  }

  update() {
    // Noise particles fade slowly
    for (let i = this.noiseParticles.length - 1; i >= 0; i--) {
      this.noiseParticles[i].life -= 0.001;
      if (this.noiseParticles[i].life <= 0) {
        this.noiseParticles.splice(i, 1);
      }
    }
  }

  draw() {
    // Noise particles
    noStroke();
    fill(255);
    for (let p of this.noiseParticles) {
      const size = p.life * 3;
      rect(p.x, p.y, size, size);
    }

    // Glitch frames
    if (this.level > 0.3 && random() < this.level * 0.02) {
      // Invert flash
      blendMode(DIFFERENCE);
      fill(255);
      rect(0, 0, width, height);
      blendMode(BLEND);
    }

    // High entropy scan lines
    if (this.level > 0.5) {
      stroke(255, this.level * 50);
      strokeWeight(1);
      for (let i = 0; i < 10; i++) {
        const y = random(height);
        line(0, y, width, y);
      }
    }
  }

  getGlitchProbability() {
    return this.level * 0.1;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SKETCH
// ─────────────────────────────────────────────────────────────────────────────

let machine = {
  breath: 0,
  entropy: null,
  animations: [],
  scars: [],
  sound: null,
  grid: null,
  pulse: null,
  initialized: false,
  heldKeys: {}
};

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);

  machine.entropy = new Entropy();
  machine.sound = new SoundEngine();
  machine.grid = new BreathingGrid();
  machine.pulse = new Pulse();

  // Instructions overlay
  document.getElementById('instructions').style.display = 'block';
}

function draw() {
  // Update breath cycle (4 second period)
  machine.breath = (sin(frameCount * 0.026) + 1) / 2;

  // Apply entropy drift
  translate(machine.entropy.drift.x, machine.entropy.drift.y);

  // Pure black background
  background(0);

  // Layer 1: Permanent scars
  drawScars();

  // Layer 2: Breathing grid (subtle ambient)
  machine.grid.update();
  if (machine.grid.isActive() || machine.breath > 0) {
    push();
    // Subtle breath influence on idle grid
    if (!machine.grid.isActive()) {
      stroke(255, 30 + machine.breath * 20);
      strokeWeight(0.5);
      const spacing = 60 - machine.breath * 5;
      for (let x = 0; x < width; x += spacing) {
        line(x, 0, x, height);
      }
      for (let y = 0; y < height; y += spacing) {
        line(0, y, width, y);
      }
    } else {
      machine.grid.draw();
    }
    pop();
  }

  // Layer 3: Active animations
  for (let i = machine.animations.length - 1; i >= 0; i--) {
    machine.animations[i].update();
    machine.animations[i].draw();

    if (machine.animations[i].isDead()) {
      // Save scars from punctures
      if (machine.animations[i] instanceof Puncture) {
        machine.scars.push(machine.animations[i].getScar());
      }
      machine.animations.splice(i, 1);
    }
  }

  // Pulse (always visible, varies in activity)
  machine.pulse.update();
  machine.pulse.draw();

  // Layer 4-5: Entropy effects
  machine.entropy.update();
  machine.entropy.draw();

  // Update sound engine
  if (machine.sound.initialized) {
    machine.sound.updateEntropyDrone(machine.entropy.level);
  }

  // Check for held F key (breathing)
  if (machine.heldKeys['f']) {
    machine.grid.hold();
  }
}

function drawScars() {
  stroke(255, 40);
  strokeWeight(0.5);

  for (let scar of machine.scars) {
    for (let l of scar.lines) {
      const endX = scar.x + cos(l.angle) * l.length;
      const endY = scar.y + sin(l.angle) * l.length;
      line(scar.x, scar.y, endX, endY);
    }
  }
}

async function initSound() {
  if (!machine.initialized) {
    await machine.sound.initialize();
    machine.initialized = true;
    document.getElementById('instructions').style.opacity = '0';
    setTimeout(() => {
      document.getElementById('instructions').style.display = 'none';
    }, 500);
  }
}

function keyPressed() {
  initSound();

  machine.heldKeys[key.toLowerCase()] = true;

  // Base entropy for any key
  machine.entropy.add(0.003);

  switch(key.toLowerCase()) {
    case 'a': // SEAM TEAR
      machine.animations.push(new Seam());
      machine.sound.tear();
      break;

    case 's': // INDUSTRIAL PRESS
      machine.animations.push(new Press());
      machine.sound.kick();
      break;

    case 'd': // STITCH PUNCTURE
      machine.animations.push(new Puncture());
      machine.sound.stitch();
      break;

    case 'f': // BREATHING GRID
      machine.grid.inhale();
      machine.sound.breathIn();
      break;

    case 'g': // FRACTURE
      machine.animations.push(new Crack());
      machine.sound.fracture();
      break;

    case 'h': // INTERFERENCE
      machine.animations.push(new Interference());
      machine.sound.interference();
      break;

    case 'j': // HEARTBEAT
      machine.pulse.trigger();
      machine.sound.heartbeat(machine.pulse.intensity);
      break;

    case 'k': // ENTROPY
      machine.entropy.add(0.05);
      machine.sound.entropyHit();
      break;
  }
}

function keyReleased() {
  machine.heldKeys[key.toLowerCase()] = false;

  if (key.toLowerCase() === 'f') {
    machine.grid.exhale();
    machine.sound.breathOut();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  machine.pulse.x = width / 2;
  machine.pulse.y = height / 2;
}

function mousePressed() {
  initSound();
}
