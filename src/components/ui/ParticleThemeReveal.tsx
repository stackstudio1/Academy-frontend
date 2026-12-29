import React, { useLayoutEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Particle {
  angle: number;
  offset: number;
  size: number;
  color: string;
  baseAlpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  jitterX: number;
  jitterY: number;
}

interface QuantumMote {
  angle: number;
  distanceRatio: number;
  size: number;
  color: string;
  alpha: number;
  speed: number;
  wobble: number;
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
}

// Brand color palette for microscopic atoms
const ATOM_COLORS = [
  '#6F00EE', // Vivid Indigo
  '#8FB5EB', // Steel Ice Blue
  '#C6D9F5', // Royal Ice Blue
  '#FFFFFF', // Atomic Spark White
  '#7B00FF', // Neon Indigo Highlight
];

// Harmonic multi-frequency noise to generate organic, non-circular wavefront boundary
function getOrganicRadius(
  theta: number,
  baseRadius: number,
  timeSec: number,
  seed: number
): number {
  if (baseRadius <= 0) return 0;

  const n1 = Math.sin(theta * 4 + timeSec * 3.2 + seed) * 16;
  const n2 = Math.cos(theta * 7 - timeSec * 2.1 + seed * 1.5) * 11;
  const n3 = Math.sin(theta * 12 + timeSec * 4.6) * 6;
  const n4 = Math.cos(theta * 21 - timeSec * 1.8) * 3;

  return Math.max(0, baseRadius + n1 + n2 + n3 + n4);
}

// Cubic ease-in-out for natural organic propagation
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ParticleThemeReveal() {
  const { transitionInfo, commitThemeSwap, onTransitionComplete } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (!transitionInfo || !transitionInfo.active) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      const existing = document.getElementById('theme-reveal-clone-layer');
      if (existing) existing.remove();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { origin, direction } = transitionInfo;
    const isExpand = direction === 'expand'; // true: Day -> Night (expand outward), false: Night -> Day (contract inward)

    // Calculate viewport & retina scaling
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Maximum distance from origin to farthest viewport corner + generous padding
    const maxCornerDist = Math.hypot(
      Math.max(origin.x, width - origin.x),
      Math.max(origin.y, height - origin.y)
    );
    const maxRadius = maxCornerDist + 110;

    // Simulation timing configuration
    const totalDuration = 780; // ms
    const fadeDuration = 180; // ms for final stardust dissolution
    const seed = Math.random() * 100;
    const startTime = performance.now();

    // ========================================================================
    // 1. DUAL-LAYER COMPOSITING: CREATE THE HIGH-FIDELITY CLONE LAYER
    // ========================================================================
    // Clean up any existing layer from previous interrupted transitions
    const existingLayer = document.getElementById('theme-reveal-clone-layer');
    if (existingLayer) existingLayer.remove();

    const rootContainer = document.getElementById('app-root-container');
    let cloneWrapper: HTMLDivElement | null = null;
    let cloneInner: HTMLDivElement | null = null;

    if (rootContainer) {
      cloneWrapper = document.createElement('div');
      cloneWrapper.id = 'theme-reveal-clone-layer';
      cloneWrapper.setAttribute('data-theme', 'dark'); // The overlay represents the Dark Theme in both directions
      cloneWrapper.setAttribute('aria-hidden', 'true');
      cloneWrapper.setAttribute('inert', '');
      cloneWrapper.style.position = 'fixed';
      cloneWrapper.style.top = '0';
      cloneWrapper.style.left = '0';
      cloneWrapper.style.width = '100vw';
      cloneWrapper.style.height = '100vh';
      cloneWrapper.style.pointerEvents = 'none';
      cloneWrapper.style.userSelect = 'none';
      cloneWrapper.style.zIndex = '9998'; // Below particle canvas (9999), above live DOM
      cloneWrapper.style.overflow = 'hidden';
      cloneWrapper.style.contain = 'paint layout';

      // Initially, for expand (Day->Night): 0 area visible; for contract (Night->Day): 100% full screen
      if (isExpand) {
        cloneWrapper.style.clipPath = 'polygon(0px 0px, 0px 0px, 0px 0px)';
      } else {
        cloneWrapper.style.clipPath = 'none';
      }

      cloneInner = document.createElement('div');
      cloneInner.id = 'theme-reveal-clone-inner';
      cloneInner.style.position = 'absolute';
      cloneInner.style.top = `-${window.scrollY}px`;
      cloneInner.style.left = `-${window.scrollX}px`;
      cloneInner.style.width = `${document.documentElement.clientWidth || window.innerWidth}px`;
      cloneInner.style.minHeight = '100vh';

      const clone = rootContainer.cloneNode(true) as HTMLElement;
      clone.removeAttribute('id');
      clone.setAttribute('data-theme', 'dark');

      // Strip IDs and non-essential media to prevent collisions or re-execution
      clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      clone.querySelectorAll('canvas, video, audio, script, iframe').forEach((el) => el.remove());

      cloneInner.appendChild(clone);
      cloneWrapper.appendChild(cloneInner);
      document.body.appendChild(cloneWrapper);
    }

    // For Night -> Day (contract):
    // The clone wrapper is already covering the entire viewport in Dark Mode.
    // We now switch the live DOM underneath to Light Mode.
    // The user sees 100% Dark Mode initially because the clone sits on top.
    // Then as the clone contracts toward the toggle button, Light Mode is revealed!
    if (!isExpand) {
      commitThemeSwap('light');
    }

    // ========================================================================
    // 2. GENERATE PARTICLE SIMULATION POOL
    // ========================================================================
    const particleCount = 920;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.008;
      // Gaussian-like distribution around the wavefront (-26px to +28px)
      const u1 = Math.random();
      const u2 = Math.random();
      const norm = Math.sqrt(-2.0 * Math.log(u1 || 0.001)) * Math.cos(2.0 * Math.PI * u2);
      const offset = norm * 9.5;

      const color = ATOM_COLORS[Math.floor(Math.random() * ATOM_COLORS.length)];
      particles.push({
        angle,
        offset,
        size: 0.9 + Math.random() * 1.5, // 0.9px to 2.4px micro-atoms
        color,
        baseAlpha: 0.45 + Math.random() * 0.5,
        pulseSpeed: 2.5 + Math.random() * 4.0,
        pulsePhase: Math.random() * Math.PI * 2,
        jitterX: 0,
        jitterY: 0,
      });
    }

    // Secondary floating quantum motes (100 drifting stardust specks)
    const motesCount = 100;
    const motes: QuantumMote[] = [];
    for (let i = 0; i < motesCount; i++) {
      motes.push({
        angle: Math.random() * Math.PI * 2,
        distanceRatio: 0.2 + Math.random() * 0.9,
        size: 0.8 + Math.random() * 1.2,
        color: Math.random() > 0.4 ? '#8FB5EB' : '#6F00EE',
        alpha: 0.3 + Math.random() * 0.45,
        speed: 0.0008 + Math.random() * 0.0015,
        wobble: Math.random() * Math.PI * 2,
      });
    }

    // Micro-sparks for contraction collapse finish
    const sparkles: Sparkle[] = [];
    let hasCreatedSparkles = false;
    let themeCommitted = false;

    // Boundary contour steps for silky smooth curve
    const contourSteps = 120;

    // ========================================================================
    // 3. ANIMATION RENDER LOOP
    // ========================================================================
    const render = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / totalDuration);
      const eased = easeInOutCubic(progress);
      const elapsedSec = elapsed / 1000;

      // Sync clone position in case user scrolled during transition
      if (cloneInner) {
        cloneInner.style.top = `-${window.scrollY}px`;
        cloneInner.style.left = `-${window.scrollX}px`;
      }

      // Base radius calculation depending on direction
      let currentRadius = 0;
      if (isExpand) {
        // Day -> Night: grows from 0 to maxRadius
        currentRadius = eased * maxRadius;
      } else {
        // Night -> Day: shrinks from maxRadius down to 0
        currentRadius = (1 - eased) * maxRadius;
      }

      // If expand reached full coverage, commit DOM theme switch beneath the veil
      if (isExpand && !themeCommitted && progress >= 0.95) {
        themeCommitted = true;
        commitThemeSwap('dark');
      }

      // Overall particle canvas alpha during fadeout phase
      let canvasAlpha = 1;
      if (isExpand && progress >= 0.92) {
        const fadeProgress = (elapsed - totalDuration * 0.92) / (totalDuration * 0.08 + fadeDuration);
        canvasAlpha = Math.max(0, 1 - fadeProgress);
      } else if (!isExpand && progress >= 0.96) {
        const fadeProgress = (elapsed - totalDuration * 0.96) / (totalDuration * 0.04 + 140);
        canvasAlpha = Math.max(0, 1 - fadeProgress);
      }

      // ----------------------------------------------------------------------
      // UPDATE DUAL-LAYER CLONE CLIP-PATH
      // ----------------------------------------------------------------------
      if (cloneWrapper) {
        if (isExpand && progress >= 0.98) {
          // Fully expanded: cover whole screen
          cloneWrapper.style.clipPath = 'none';
        } else if (!isExpand && currentRadius <= 2) {
          // Fully contracted: collapse to zero
          cloneWrapper.style.clipPath = 'polygon(0px 0px, 0px 0px, 0px 0px)';
        } else if (currentRadius > 0) {
          // Compute organic polygon points along wavefront
          const points: string[] = [];
          for (let i = 0; i <= contourSteps; i++) {
            const theta = (i / contourSteps) * Math.PI * 2;
            const r = getOrganicRadius(theta, currentRadius, elapsedSec, seed);
            const px = Math.round((origin.x + Math.cos(theta) * r) * 10) / 10;
            const py = Math.round((origin.y + Math.sin(theta) * r) * 10) / 10;
            points.push(`${px}px ${py}px`);
          }
          cloneWrapper.style.clipPath = `polygon(${points.join(', ')})`;
        }
      }

      // ----------------------------------------------------------------------
      // CLEAR & PREPARE TRANSPARENT CANVAS
      // ----------------------------------------------------------------------
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);
      ctx.globalAlpha = canvasAlpha;

      // ========================================================================
      // 4. DRAW LUMINOUS ORGANIC WAVEFRONT CONTOUR (NO SOLID FILL!)
      // ========================================================================
      if (currentRadius > 1) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= contourSteps; i++) {
          const theta = (i / contourSteps) * Math.PI * 2;
          const r = getOrganicRadius(theta, currentRadius, elapsedSec, seed);
          const px = origin.x + Math.cos(theta) * r;
          const py = origin.y + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        // Subtle luminous molecular frontier glow (delicate steel-ice/indigo line)
        ctx.strokeStyle = isExpand ? 'rgba(143, 181, 235, 0.45)' : 'rgba(111, 0, 238, 0.4)';
        ctx.lineWidth = 1.0;
        ctx.stroke();
        ctx.restore();
      }

      // ========================================================================
      // 5. COMPUTE PARTICLE POSITIONS & BROWNIAN MOTION
      // ========================================================================
      const computedPos: { x: number; y: number; visible: boolean }[] = [];

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];

        // Wavefront radius at this particle's angle
        const boundaryR = getOrganicRadius(p.angle, currentRadius, elapsedSec, seed);
        const dynamicOffset = p.offset + Math.sin(elapsedSec * p.pulseSpeed + p.pulsePhase) * 3;
        const particleR = boundaryR + dynamicOffset;

        // Skip particles if collapsed into negative radius
        if (particleR <= 0 || (!isExpand && particleR < 2)) {
          computedPos.push({ x: origin.x, y: origin.y, visible: false });
          continue;
        }

        // Brownian micro-jitter
        p.jitterX += (Math.random() - 0.5) * 0.35;
        p.jitterY += (Math.random() - 0.5) * 0.35;
        // Damping to keep jitter bounded
        p.jitterX *= 0.94;
        p.jitterY *= 0.94;

        // Inward suction drift for contraction; outward propagation drift for expansion
        const driftFactor = isExpand ? 1.0 : -0.8;
        const driftR = particleR + driftFactor * (p.size * 0.5);

        const px = origin.x + Math.cos(p.angle) * driftR + p.jitterX;
        const py = origin.y + Math.sin(p.angle) * driftR + p.jitterY;

        // Culling particles outside viewport bounds with margin
        const visible = px >= -40 && px <= width + 40 && py >= -40 && py <= height + 40;
        computedPos.push({ x: px, y: py, visible });
      }

      // ========================================================================
      // 6. DRAW ATOM LATTICE / CONSTELLATION BONDS (Connecting Lines)
      // ========================================================================
      ctx.lineWidth = 0.5;
      const neighborWindow = 4;

      for (let i = 0; i < particleCount; i++) {
        const posA = computedPos[i];
        if (!posA.visible) continue;

        for (let k = 1; k <= neighborWindow; k++) {
          const j = (i + k) % particleCount;
          const posB = computedPos[j];
          if (!posB.visible) continue;

          const dx = posA.x - posB.x;
          const dy = posA.y - posB.y;
          const distSq = dx * dx + dy * dy;

          // Maximum link distance: 28px (delicate molecular bond threshold)
          if (distSq < 784) {
            const dist = Math.sqrt(distSq);
            const bondAlpha = (1 - dist / 28) * 0.26 * canvasAlpha;
            ctx.strokeStyle = `rgba(143, 181, 235, ${bondAlpha})`;
            ctx.beginPath();
            ctx.moveTo(posA.x, posA.y);
            ctx.lineTo(posB.x, posB.y);
            ctx.stroke();
          }
        }
      }

      // ========================================================================
      // 7. DRAW MICROSCOPIC ATOM DOTS
      // ========================================================================
      for (let i = 0; i < particleCount; i++) {
        const pos = computedPos[i];
        if (!pos.visible) continue;

        const p = particles[i];
        const pulse = 0.8 + 0.2 * Math.sin(elapsedSec * p.pulseSpeed + p.pulsePhase);
        const finalAlpha = Math.min(1, p.baseAlpha * pulse * canvasAlpha);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = finalAlpha;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Subtle soft quantum halo around larger particles
        if (p.size > 1.8) {
          ctx.fillStyle = p.color === '#6F00EE' ? 'rgba(111, 0, 238, 0.15)' : 'rgba(143, 181, 235, 0.2)';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, p.size * 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ========================================================================
      // 8. DRAW FLOATING QUANTUM STARDUST MOTES
      // ========================================================================
      ctx.globalAlpha = 0.45 * canvasAlpha;
      for (let i = 0; i < motesCount; i++) {
        const m = motes[i];
        m.wobble += 0.04;
        const moteR = currentRadius * m.distanceRatio;
        if (moteR > 5 && moteR < maxRadius + 30) {
          const mx = origin.x + Math.cos(m.angle + m.wobble * 0.1) * moteR;
          const my = origin.y + Math.sin(m.angle + m.wobble * 0.1) * moteR;
          if (mx >= 0 && mx <= width && my >= 0 && my <= height) {
            ctx.fillStyle = m.color;
            ctx.beginPath();
            ctx.arc(mx, my, m.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // ========================================================================
      // 9. NIGHT -> DAY COLLAPSE SPARKLE (At toggle button center)
      // ========================================================================
      if (!isExpand && currentRadius <= 15 && !hasCreatedSparkles) {
        hasCreatedSparkles = true;
        for (let s = 0; s < 18; s++) {
          const angle = (s / 18) * Math.PI * 2;
          const spd = 0.8 + Math.random() * 2.2;
          sparkles.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd,
            size: 1.0 + Math.random() * 1.5,
            color: ATOM_COLORS[s % ATOM_COLORS.length],
            alpha: 1.0,
            life: 1.0,
          });
        }
      }

      if (sparkles.length > 0) {
        for (let s = sparkles.length - 1; s >= 0; s--) {
          const sp = sparkles[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.93;
          sp.vy *= 0.93;
          sp.life -= 0.05;
          if (sp.life <= 0) {
            sparkles.splice(s, 1);
            continue;
          }
          ctx.fillStyle = sp.color;
          ctx.globalAlpha = sp.life * canvasAlpha;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // ========================================================================
      // 10. CHECK COMPLETION & CLEANUP
      // ========================================================================
      const isComplete =
        progress >= 1 &&
        (isExpand ? canvasAlpha <= 0.02 : (currentRadius <= 1 && sparkles.length === 0));

      if (isComplete) {
        if (!themeCommitted && isExpand) {
          commitThemeSwap('dark');
        }
        // Remove clone overlay
        if (cloneWrapper && cloneWrapper.parentNode) {
          cloneWrapper.remove();
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onTransitionComplete();
        return;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    // Synchronously paint frame 0 before initial paint to eliminate flash
    render(performance.now());

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      const existing = document.getElementById('theme-reveal-clone-layer');
      if (existing) existing.remove();
    };
  }, [transitionInfo, commitThemeSwap, onTransitionComplete]);

  if (!transitionInfo || !transitionInfo.active) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    />
  );
}
