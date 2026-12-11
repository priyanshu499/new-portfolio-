import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CyberGridBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene & Fog for natural depth-of-field horizon fade
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050907, 0.0028);

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.set(0, -15, 65);
    camera.lookAt(0, 30, 0);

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
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    // Grid Dimensions & Subdivisions
    const GRID_WIDTH = 240;
    const GRID_HEIGHT = 180;
    const SEGMENTS_X = 64;
    const SEGMENTS_Y = 50;

    const planeGeometry = new THREE.PlaneGeometry(GRID_WIDTH, GRID_HEIGHT, SEGMENTS_X, SEGMENTS_Y);
    // Orient horizontally as an expansive floor plane
    planeGeometry.rotateX(-Math.PI / 2);

    const count = planeGeometry.attributes.position.count;
    const basePositions = planeGeometry.attributes.position.clone();
    
    // Per-vertex colors for localized glowing near the cursor
    const colors = new Float32Array(count * 3);
    const colorAttribute = new THREE.BufferAttribute(colors, 3);
    planeGeometry.setAttribute('color', colorAttribute);

    const baseColor = new THREE.Color(0x16241a);
    const glowColor = new THREE.Color(0xc7e660);
    const midColor = new THREE.Color(0x4d7c0f);

    // Initialize colors
    for (let i = 0; i < count; i++) {
      colors[i * 3] = baseColor.r;
      colors[i * 3 + 1] = baseColor.g;
      colors[i * 3 + 2] = baseColor.b;
    }

    // Material with wireframe, additive glow and depth write disabled
    const material = new THREE.MeshBasicMaterial({
      wireframe: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const gridMesh = new THREE.Mesh(planeGeometry, material);
    gridMesh.position.set(0, -32, 0);
    scene.add(gridMesh);

    // Floating subtle horizon particle stars
    const starCount = 120;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 220;
      starPositions[i * 3 + 1] = Math.random() * 80 - 10;
      starPositions[i * 3 + 2] = -Math.random() * 140 - 20;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xa3cb20,
      size: 1.8,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Mouse Tracking with smooth fluid inertia
    let mouseWorldX = 0;
    let mouseWorldZ = 0;
    let targetMouseWorldX = 0;
    let targetMouseWorldZ = 0;

    const handlePointerMove = (e: MouseEvent) => {
      // Normalized screen coordinates [-1, 1]
      const nx = (e.clientX / width) * 2 - 1;
      const ny = -(e.clientY / height) * 2 + 1;

      // Project into 3D grid space
      targetMouseWorldX = nx * (GRID_WIDTH * 0.42);
      targetMouseWorldZ = -ny * (GRID_HEIGHT * 0.35) + 15;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Animation Render Loop
    let animId: number;
    let clock = new THREE.Clock();

    const posAttr = planeGeometry.attributes.position;
    const baseArr = basePositions.array;
    const posArr = posAttr.array;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth exponential damping toward target mouse coordinate
      mouseWorldX = THREE.MathUtils.damp(mouseWorldX, targetMouseWorldX, 4, delta);
      mouseWorldZ = THREE.MathUtils.damp(mouseWorldZ, targetMouseWorldZ, 4, delta);

      // Camera subtle parallax
      camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseWorldX * 0.08, 2.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, -15 + mouseWorldZ * 0.04, 2.5, delta);
      camera.lookAt(0, 25, 0);

      // Warp grid vertices based on distance from mouse
      for (let i = 0; i < count; i++) {
        const bx = baseArr[i * 3];
        const by = baseArr[i * 3 + 1];
        const bz = baseArr[i * 3 + 2];

        // 2D distance on the X-Z floor plane
        const dx = bx - mouseWorldX;
        const dz = bz - mouseWorldZ;
        const distSq = dx * dx + dz * dz;
        const dist = Math.sqrt(distSq);

        // Gravitational lens / depth-of-field warping wave
        const warpRadius = 60;
        let elevation = 0;
        let intensity = 0;

        if (dist < warpRadius) {
          const factor = 1 - dist / warpRadius;
          // Smooth bell curve with dynamic cyber ripple
          intensity = Math.pow(factor, 2);
          elevation = Math.sin(dist * 0.35 - time * 3.5) * (7.5 * intensity) + (intensity * 4);
        }

        // Ambient gentle undulating wave
        const ambientWave = Math.sin(bx * 0.08 + time * 0.9) * Math.cos(bz * 0.08 + time * 0.7) * 1.5;

        posArr[i * 3 + 1] = by + elevation + ambientWave;

        // Dynamic vertex color transition: glows neon lime under the cursor
        if (intensity > 0.02) {
          const col = intensity > 0.4 ? glowColor : midColor;
          colors[i * 3] = THREE.MathUtils.lerp(baseColor.r, col.r, intensity);
          colors[i * 3 + 1] = THREE.MathUtils.lerp(baseColor.g, col.g, intensity);
          colors[i * 3 + 2] = THREE.MathUtils.lerp(baseColor.b, col.b, intensity);
        } else {
          colors[i * 3] = baseColor.r;
          colors[i * 3 + 1] = baseColor.g;
          colors[i * 3 + 2] = baseColor.b;
        }
      }

      posAttr.needsUpdate = true;
      colorAttribute.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      planeGeometry.dispose();
      basePositions.dispose();
      material.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none -z-20 overflow-hidden"
      aria-hidden="true"
    />
  );
};
