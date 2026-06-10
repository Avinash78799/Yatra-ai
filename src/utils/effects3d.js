/**
 * YatraAI — Premium 3D Effects Suite
 * Pure CSS + Vanilla JS + HTML5 Canvas
 * Zero external libraries, high performance, mobile responsive, accessible.
 */

/**
 * 1. 🎴 3D Tilt Cards (Vanilla-tilt style)
 * Applies an interactive 3D tilting effect, a dynamic directional box-shadow,
 * and a holographic gloss shine layer on desktop hover. Clamped and smoothed.
 */
export function initTiltCards() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Skip on touch devices or if the user prefers reduced motion (Accessibility)
  if (isTouch || prefersReducedMotion) return;

  const cardSelectors = '.state-card, .place-card, .tilt-card, .category-card, .bookmark-card, .circular-carousel-card, .weather-widget-container';
  const cards = document.querySelectorAll(cardSelectors);

  cards.forEach(card => {
    // Prevent duplicate event bindings
    if (card.dataset.tiltInit) return;
    card.dataset.tiltInit = 'true';

    // Check/create dynamic gloss shine layer
    let gloss = card.querySelector('.card-gloss');
    if (!gloss) {
      gloss = document.createElement('div');
      gloss.className = 'card-gloss';
      card.appendChild(gloss);
    }

    // Force inline pointerEvents and 3D rendering modes
    gloss.style.pointerEvents = 'none';
    card.style.transformStyle = 'preserve-3d';
    card.style.willChange = 'transform';

    // Remember baseline transform style (crucial for card resets)
    if (!card.dataset.origTransform) {
      card.dataset.origTransform = card.style.transform || '';
    }

    const maxRotate = 12; // Maximum tilt angle in degrees

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;

      // Calculate relative offsets (-maxRotate to +maxRotate)
      const rawRotateX = ((cy - y) / cy) * maxRotate;
      const rawRotateY = ((x - cx) / cx) * maxRotate;
      
      // Clamp angles strictly to +/-12 degrees
      const rotateX = Math.max(-12, Math.min(12, rawRotateX));
      const rotateY = Math.max(-12, Math.min(12, rawRotateY));

      // Calculate directional box-shadow shift (lightsource illusion)
      const shadowX = -rotateY * 0.9;
      const shadowY = rotateX * 0.9;

      // Apply 3D transform combining perspective, rotation angles, lift scale(1.02) and translateZ
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02) translateZ(12px)`;
      card.style.boxShadow = `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 25px rgba(0, 229, 255, 0.18), var(--shadow-xl)`;

      // Map holographic cursor position percentage
      const glossX = (x / w) * 100;
      const glossY = (y / h) * 100;
      gloss.style.background = `radial-gradient(circle 140px at ${glossX}% ${glossY}%, rgba(255, 255, 255, 0.15) 0%, transparent 80%)`;
      gloss.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      // Smooth reset transition
      card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease';
      card.style.transform = card.dataset.origTransform || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateZ(0px)';
      card.style.boxShadow = '';
      
      gloss.style.opacity = '0';
      gloss.style.transition = 'opacity 0.6s ease';
    };

    const handleMouseEnter = () => {
      // Remove transitions for high-framerate real-time tracking
      card.style.transition = 'none';
      gloss.style.transition = 'none';
    };

    card.addEventListener('mousemove', handleMouseMove, { passive: true });
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('mouseenter', handleMouseEnter);
  });
}

/**
 * 2. 🌍 Unified Hero Effects Controller (Canvas Globe & Parallax Layers)
 * Drives both the 3D rotating canvas globe and the interactive parallax layers using:
 * - A single unified requestAnimationFrame (rAF) tick
 * - Springy linear interpolation (lerp) for smooth parallax easing
 * - IntersectionObserver to fully pause CPU loops when hero is scrolled out of viewport
 * - devicePixelRatio scaling to prevent canvas blur on retina/HiDPI displays
 */
export function initHeroEffects() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Skip on touch-devices or prefers-reduced-motion profiles
  if (isTouch || prefersReducedMotion) return null;

  const hero = document.getElementById('hero');
  const canvas = document.getElementById('globe-canvas');
  if (!hero || !canvas) return null;

  const ctx = canvas.getContext('2d');
  const layers = hero.querySelectorAll('.parallax-layer');

  // Animation & Visibility states
  let animationFrameId = null;
  let isHeroVisible = true;

  // 3D Globe Parameters
  const R = 115; // Globe radius
  const D = 320; // Perspective focal depth
  let angleY = 0; // Spin angle
  const angleX = 0.38; // Tilt angle (~22 deg)
  let pulseTime = 0;

  // Parallax Spring Lerp States
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  // Handle HiDPI/Retina display pixel density scaling
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = rect.width || 360;
    const h = rect.height || 360;

    // Set internal draw buffer size scaled by device pixel ratio
    canvas.width = w * dpr;
    canvas.height = h * dpr;

    // Set visible layout style size
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    // Scale drawing context to match layout space
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Mouse Tracking Event Handlers
  const handleMouseMove = (e) => {
    const rect = hero.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Track cursor offset relative to hero center
    targetX = e.clientX - rect.left - centerX;
    targetY = e.clientY - rect.top - centerY;
  };

  const handleMouseLeave = () => {
    // Return smoothly to center on mouse leave
    targetX = 0;
    targetY = 0;
  };

  hero.addEventListener('mousemove', handleMouseMove, { passive: true });
  hero.addEventListener('mouseleave', handleMouseLeave);

  // 3D Spherical Coordinate Rotation and Projection Math
  function rotateY(x, y, z, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: x * cos - z * sin,
      y: y,
      z: x * sin + z * cos
    };
  }

  function rotateX(x, y, z, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: x,
      y: y * cos - z * sin,
      z: y * sin + z * cos
    };
  }

  function project(pt, width, height) {
    const scale = D / (D - pt.z);
    return {
      x: width / 2 + pt.x * scale,
      y: height / 2 - pt.y * scale,
      z: pt.z,
      scale: scale
    };
  }

  function drawSegments(points, color, lineWidth) {
    if (points.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  // Unified RequestAnimationFrame Tick Loop
  function tick() {
    if (!isHeroVisible) {
      animationFrameId = null;
      return;
    }

    // 1. Spring lerp interpolation: current += (target - current) * 0.08
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    // 2. Update Parallax Layers
    layers.forEach(layer => {
      const depth = parseFloat(layer.dataset.depth) || 0.15;
      const xTranslate = currentX * depth;
      const yTranslate = currentY * depth;

      // Extract and preserve base layout transforms (like rotations)
      if (!layer.dataset.baseTransform) {
        layer.dataset.baseTransform = layer.style.transform || '';
      }
      const baseTransform = layer.dataset.baseTransform;
      layer.style.transform = `${baseTransform} translate3d(${xTranslate.toFixed(1)}px, ${yTranslate.toFixed(1)}px, 0)`;
    });

    // 3. Draw Globe Frame
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 360;
    ctx.clearRect(0, 0, w, h);

    // 3a. Atmosphere Glow Ring
    const atmosGrad = ctx.createRadialGradient(w / 2, h / 2, R - 10, w / 2, h / 2, R + 35);
    atmosGrad.addColorStop(0, 'rgba(0, 229, 255, 0.08)');
    atmosGrad.addColorStop(0.5, 'rgba(0, 229, 255, 0.03)');
    atmosGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = atmosGrad;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, R + 40, 0, Math.PI * 2);
    ctx.fill();

    // 3b. Inner Sphere Gradient Core
    const sphereGrad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, R);
    sphereGrad.addColorStop(0, 'rgba(13, 20, 38, 0.6)');
    sphereGrad.addColorStop(0.7, 'rgba(0, 229, 255, 0.01)');
    sphereGrad.addColorStop(1, 'rgba(0, 229, 255, 0.05)');
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2);
    ctx.fill();

    // Rotate spin angle
    angleY += 0.0035;

    // 3c. Draw Parallels (Latitude lines)
    const lats = [-60, -40, -20, 0, 20, 40, 60];
    const steps = 60;
    lats.forEach(lat => {
      const phi = (lat * Math.PI) / 180;
      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);

      const front = [];
      const back = [];

      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const x = R * cosPhi * Math.sin(theta);
        const y = R * sinPhi;
        const z = R * cosPhi * Math.cos(theta);

        let pt = rotateY(x, y, z, angleY);
        pt = rotateX(pt.x, pt.y, pt.z, angleX);
        const proj = project(pt, w, h);

        if (proj.z >= 0) {
          front.push(proj);
          if (back.length > 0) {
            drawSegments(back, 'rgba(0, 229, 255, 0.05)', 0.8);
            back.length = 0;
          }
        } else {
          back.push(proj);
          if (front.length > 0) {
            drawSegments(front, 'rgba(0, 229, 255, 0.18)', 1.1);
            front.length = 0;
          }
        }
      }
      if (front.length > 0) drawSegments(front, 'rgba(0, 229, 255, 0.18)', 1.1);
      if (back.length > 0) drawSegments(back, 'rgba(0, 229, 255, 0.05)', 0.8);
    });

    // 3d. Draw Meridians (Longitude lines)
    const lons = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    const latSteps = 30;
    lons.forEach(lon => {
      const theta = (lon * Math.PI) / 180;
      const cosLon = Math.sin(theta);
      const sinLon = Math.cos(theta);

      const front = [];
      const back = [];

      for (let i = 0; i <= latSteps; i++) {
        const phi = (-90 + (i / latSteps) * 180) * Math.PI / 180;
        const cosPhi = Math.cos(phi);
        const sinPhi = Math.sin(phi);

        const x = R * cosPhi * cosLon;
        const y = R * sinPhi;
        const z = R * cosPhi * sinLon;

        let pt = rotateY(x, y, z, angleY);
        pt = rotateX(pt.x, pt.y, pt.z, angleX);
        const proj = project(pt, w, h);

        if (proj.z >= 0) {
          front.push(proj);
          if (back.length > 0) {
            drawSegments(back, 'rgba(0, 229, 255, 0.05)', 0.8);
            back.length = 0;
          }
        } else {
          back.push(proj);
          if (front.length > 0) {
            drawSegments(front, 'rgba(0, 229, 255, 0.18)', 1.1);
            front.length = 0;
          }
        }
      }
      if (front.length > 0) drawSegments(front, 'rgba(0, 229, 255, 0.18)', 1.1);
      if (back.length > 0) drawSegments(back, 'rgba(0, 229, 255, 0.05)', 0.8);
    });

    // 3e. India Marker (Double-ring pulse radar-ping)
    const indiaLat = (21.5 * Math.PI) / 180;
    const indiaLon = (78.5 * Math.PI) / 180;

    const indX = R * Math.cos(indiaLat) * Math.sin(indiaLon);
    const indY = R * Math.sin(indiaLat);
    const indZ = R * Math.cos(indiaLat) * Math.cos(indiaLon);

    let indPt = rotateY(indX, indY, indZ, angleY);
    indPt = rotateX(indPt.x, indPt.y, indPt.z, angleX);
    const indProj = project(indPt, w, h);

    if (indProj.z >= 0) {
      pulseTime += 0.02;

      // Ring 1: Expanding wave radar-ping
      const waveRadius = 4 + (pulseTime % 1) * 9;
      const waveOpacity = 0.8 - (pulseTime % 1);
      ctx.beginPath();
      ctx.arc(indProj.x, indProj.y, waveRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 103, 31, ${waveOpacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Ring 2: Core breathing boundary ring
      const pulseRadius = 4 + Math.sin(pulseTime * Math.PI * 2) * 1.5;
      ctx.beginPath();
      ctx.arc(indProj.x, indProj.y, pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 103, 31, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Center Core Saffron Dot with shadow glow
      ctx.beginPath();
      ctx.arc(indProj.x, indProj.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FF671F';
      ctx.shadowColor = 'rgba(255, 103, 31, 0.85)';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow context

      // Hub Neon Label Text
      ctx.font = 'bold 9px var(--font-heading)';
      ctx.fillStyle = '#00e5ff';
      ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
      ctx.shadowBlur = 3;
      ctx.fillText('YATRA HUB', indProj.x + 8, indProj.y + 3);
      ctx.shadowBlur = 0;
    }

    animationFrameId = requestAnimationFrame(tick);
  }

  // IntersectionObserver: Pause loops when scrolled off-screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isHeroVisible = entry.isIntersecting;
      if (isHeroVisible) {
        if (!animationFrameId) {
          animationFrameId = requestAnimationFrame(tick);
        }
      } else {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      }
    });
  }, { threshold: 0.02 });

  observer.observe(hero);

  // Return full cleanup/destroy callback (prevents event listener & loop memory leaks)
  return () => {
    isHeroVisible = false;
    observer.disconnect();
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
    window.removeEventListener('resize', resizeCanvas);
    hero.removeEventListener('mousemove', handleMouseMove);
    hero.removeEventListener('mouseleave', handleMouseLeave);
  };
}
