import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CyberCursorTrail: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check if device supports hover / mouse pointer to avoid unnecessary overhead on pure touch devices
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches;
    if (isTouchOnly) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();

    // 1:1 Screen Pixel Orthographic Camera (top-left is 0,0; bottom-right is width, -height)
    const camera = new THREE.OrthographicCamera(0, width, 0, -height, 0.1, 100);
    camera.position.z = 10;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    // Particle Texture Generation (Soft radial glowing lime particle)
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(226, 254, 116, 0.9)'); // Bright neon lime #E2FE74
      grad.addColorStop(0.5, 'rgba(163, 203, 32, 0.45)'); // Cyber lime #A3CB20
      grad.addColorStop(0.8, 'rgba(77, 124, 15, 0.15)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    // Particle Buffer Setup
    const MAX_PARTICLES = 160;
    const positions = new Float32Array(MAX_PARTICLES * 3);
    const colors = new Float32Array(MAX_PARTICLES * 3);
    const sizes = new Float32Array(MAX_PARTICLES);

    // Particle state tracking
    interface ParticleState {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      baseSize: number;
      active: boolean;
    }

    const particles: ParticleState[] = [];
    for (let i = 0; i < MAX_PARTICLES; i++) {
      particles.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        baseSize: 18,
        active: false,
      });
      // Initialize off-screen
      positions[i * 3] = -9999;
      positions[i * 3 + 1] = -9999;
      positions[i * 3 + 2] = 0;
      colors[i * 3] = 0.78; // #C7E660
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 0.38;
      sizes[i] = 0;
    }

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    const sizeAttr = new THREE.BufferAttribute(sizes, 1);

    geometry.setAttribute('position', posAttr);
    geometry.setAttribute('color', colorAttr);
    geometry.setAttribute('size', sizeAttr);

    // Shaders for per-particle size and smooth fade
    const customMaterial = new THREE.PointsMaterial({
      size: 18,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });

    const pointCloud = new THREE.Points(geometry, customMaterial);
    scene.add(pointCloud);

    // Mouse Tracking
    let nextParticleIndex = 0;
    let prevMouseX = -1;
    let prevMouseY = -1;
    let mouseActive = false;

    const spawnParticle = (x: number, y: number, speedSpread: number = 1) => {
      const p = particles[nextParticleIndex];
      p.x = x;
      p.y = -y; // Screen Y inverted for Orthographic camera
      
      // Random subtle cybernetic drift
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 0.8 + 0.2) * speedSpread;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      
      p.life = 1.0;
      p.maxLife = Math.random() * 25 + 35; // Frames of lifetime (~0.6s)
      p.baseSize = Math.random() * 12 + 12;
      p.active = true;

      nextParticleIndex = (nextParticleIndex + 1) % MAX_PARTICLES;
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseActive = true;
      const currentX = e.clientX;
      const currentY = e.clientY;

      if (prevMouseX >= 0 && prevMouseY >= 0) {
        const dx = currentX - prevMouseX;
        const dy = currentY - prevMouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Interpolate extra particles between rapid mouse events to prevent dashed gaps
        const steps = Math.min(Math.floor(dist / 8), 5);
        for (let i = 0; i <= steps; i++) {
          const t = steps === 0 ? 1 : i / steps;
          const interpX = prevMouseX + dx * t;
          const interpY = prevMouseY + dy * t;
          spawnParticle(interpX, interpY, Math.min(dist * 0.05 + 0.6, 2.5));
        }
      } else {
        spawnParticle(currentX, currentY);
      }

      prevMouseX = currentX;
      prevMouseY = currentY;
    };

    const handlePointerLeave = () => {
      prevMouseX = -1;
      prevMouseY = -1;
      mouseActive = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    // Resize Handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.right = width;
      camera.bottom = -height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Animation Render Loop
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      let hasActiveParticles = false;

      for (let i = 0; i < MAX_PARTICLES; i++) {
        const p = particles[i];
        if (p.active) {
          hasActiveParticles = true;
          // Apply velocity and slight deceleration
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;

          p.life -= 1 / p.maxLife;

          if (p.life <= 0) {
            p.active = false;
            positions[i * 3] = -9999;
            positions[i * 3 + 1] = -9999;
            sizes[i] = 0;
          } else {
            positions[i * 3] = p.x;
            positions[i * 3 + 1] = p.y;
            
            // Fading alpha and glowing color transition
            const alpha = Math.max(0, Math.sin(p.life * Math.PI * 0.5));
            sizes[i] = p.baseSize * alpha;

            // Transition from bright lime-white to deep cybernetic green
            colors[i * 3] = 0.78 * alpha + 0.22 * (1 - alpha);     // R
            colors[i * 3 + 1] = 0.95 * alpha + 0.45 * (1 - alpha); // G
            colors[i * 3 + 2] = 0.25 * alpha;                     // B
          }
        }
      }

      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      customMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden" 
      aria-hidden="true"
    />
  );
};
