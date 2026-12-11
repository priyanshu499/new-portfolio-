import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface CyberGlobeProps {
  className?: string;
  size?: number;
  profileSrc?: string;
}

export const CyberGlobe: React.FC<CyberGlobeProps> = ({
  className = '',
  size = 520,
  profileSrc,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 240;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Master Globe Group
    const globeGroup = new THREE.Group();
    // Tilt slightly like Earth and as shown in the screenshot
    globeGroup.rotation.x = 0.25;
    globeGroup.rotation.z = -0.15;
    scene.add(globeGroup);

    const GLOBE_RADIUS = 72;

    // 1. Globe Particle Shell (Thousands of points arranged as latitude/longitude + land masses)
    const particleCount = 4200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);

    const limeBright = new THREE.Color('#C7E660');
    const limeAccent = new THREE.Color('#A3CB20');
    const limeDark = new THREE.Color('#3A571B');
    const limeNeon = new THREE.Color('#E2FE74');

    // Generate procedural continents with mathematical noise/density
    let idx = 0;
    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution for uniform surface coverage
      const phi = Math.acos(1 - 2 * (i + 0.5) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      // Procedural continents approximation
      const lat = (Math.PI / 2 - phi);
      const lon = theta % (2 * Math.PI);
      
      // Multi-frequency harmonic "continental" clustering
      const continentVal = 
        Math.sin(lat * 3) * Math.cos(lon * 2) +
        Math.sin(lat * 6 + 1.2) * Math.sin(lon * 4) * 0.5 +
        Math.cos(lat * 2 - lon * 3) * 0.3;

      const isContinent = continentVal > -0.1;
      
      const r = isContinent ? GLOBE_RADIUS : GLOBE_RADIUS * 0.99;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      particlePositions[idx * 3] = x;
      particlePositions[idx * 3 + 1] = y;
      particlePositions[idx * 3 + 2] = z;

      // Color variation based on continent or grid
      const chosenColor = isContinent
        ? (Math.random() > 0.6 ? limeNeon : limeBright)
        : (Math.random() > 0.7 ? limeAccent : limeDark);

      particleColors[idx * 3] = chosenColor.r;
      particleColors[idx * 3 + 1] = chosenColor.g;
      particleColors[idx * 3 + 2] = chosenColor.b;

      particleSizes[idx] = isContinent ? (Math.random() * 2.2 + 1.2) : (Math.random() * 1.0 + 0.6);
      idx++;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

    // Custom circle shader texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.3, 'rgba(199, 230, 96, 0.9)');
      gradient.addColorStop(0.7, 'rgba(163, 203, 32, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    globeGroup.add(particles);

    // 2. Latitude and Longitude Wireframe Rings
    const wireframeGroup = new THREE.Group();
    const ringCount = 12;
    for (let i = 1; i < ringCount; i++) {
      const latAngle = ((i / ringCount) - 0.5) * Math.PI;
      const ringRadius = GLOBE_RADIUS * Math.cos(latAngle);
      const ringY = GLOBE_RADIUS * Math.sin(latAngle);

      const circleGeom = new THREE.BufferGeometry();
      const segments = 64;
      const positions = new Float32Array((segments + 1) * 3);
      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        positions[s * 3] = ringRadius * Math.cos(theta);
        positions[s * 3 + 1] = ringY;
        positions[s * 3 + 2] = ringRadius * Math.sin(theta);
      }
      circleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x2e4a24,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
      });
      const ring = new THREE.Line(circleGeom, lineMat);
      wireframeGroup.add(ring);
    }
    globeGroup.add(wireframeGroup);

    // 3. Inner Atmospheric Glow Sphere
    const innerGeom = new THREE.SphereGeometry(GLOBE_RADIUS * 0.96, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x07150a,
      transparent: true,
      opacity: 0.75,
      wireframe: false
    });
    const innerSphere = new THREE.Mesh(innerGeom, innerMat);
    globeGroup.add(innerSphere);

    // 4. Orbiting Rings with light trails (as seen in the reference screenshot!)
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Ring 1 (tilted 60 deg)
    const createOrbitRing = (radius: number, tiltX: number, tiltY: number, color: number, opacity: number) => {
      const ringGeom = new THREE.BufferGeometry();
      const segments = 120;
      const positions = new Float32Array((segments + 1) * 3);
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        positions[i * 3] = radius * Math.cos(angle);
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = radius * Math.sin(angle);
      }
      ringGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending
      });
      const orbit = new THREE.Line(ringGeom, mat);
      orbit.rotation.x = tiltX;
      orbit.rotation.y = tiltY;
      return orbit;
    };

    const orbit1 = createOrbitRing(GLOBE_RADIUS * 1.38, Math.PI / 3.2, Math.PI / 5, 0xa3cb20, 0.45);
    const orbit2 = createOrbitRing(GLOBE_RADIUS * 1.55, -Math.PI / 4, -Math.PI / 6, 0xc7e660, 0.3);
    const orbit3 = createOrbitRing(GLOBE_RADIUS * 1.25, Math.PI / 6, Math.PI / 2.8, 0x4ade80, 0.25);
    orbitGroup.add(orbit1);
    orbitGroup.add(orbit2);
    orbitGroup.add(orbit3);

    // Orbiting Satellites (glowing beacon nodes moving along the rings)
    const satelliteCount = 5;
    const satellites: THREE.Mesh[] = [];
    for (let i = 0; i < satelliteCount; i++) {
      const satGeom = new THREE.SphereGeometry(1.6, 12, 12);
      const satMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xffffff : 0xc7e660,
        blending: THREE.AdditiveBlending
      });
      const satMesh = new THREE.Mesh(satGeom, satMat);
      satellites.push(satMesh);
      scene.add(satMesh);
    }

    // 5. Global Hotspot Beacons (pulsating nodes on key cities)
    const hubs = [
      { lat: 37.77, lon: -122.41, name: 'SF' }, // San Francisco
      { lat: 51.50, lon: -0.12, name: 'London' }, // London
      { lat: 12.97, lon: 77.59, name: 'Bengaluru' }, // Bengaluru
      { lat: 35.67, lon: 139.65, name: 'Tokyo' }, // Tokyo
      { lat: -33.86, lon: 151.20, name: 'Sydney' }, // Sydney
      { lat: 28.61, lon: 77.20, name: 'Delhi' } // Delhi
    ];

    const beaconGroup = new THREE.Group();
    hubs.forEach(hub => {
      const phi = (90 - hub.lat) * (Math.PI / 180);
      const theta = (hub.lon + 180) * (Math.PI / 180);
      const x = -(GLOBE_RADIUS + 0.8) * Math.sin(phi) * Math.cos(theta);
      const y = (GLOBE_RADIUS + 0.8) * Math.cos(phi);
      const z = (GLOBE_RADIUS + 0.8) * Math.sin(phi) * Math.sin(theta);

      // Central node dot
      const dotGeom = new THREE.SphereGeometry(1.5, 8, 8);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const dot = new THREE.Mesh(dotGeom, dotMat);
      dot.position.set(x, y, z);
      beaconGroup.add(dot);

      // Glowing outer ring
      const ringGeom = new THREE.RingGeometry(2.0, 3.2, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc7e660,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.set(x, y, z);
      ring.lookAt(new THREE.Vector3(x * 2, y * 2, z * 2));
      beaconGroup.add(ring);
    });
    globeGroup.add(beaconGroup);

    // Mouse Interaction & Parallax Variables
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handlePointerDown = (e: MouseEvent) => {
      isDragging = true;
      setIsInteracting(true);
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        targetRotationY += deltaX * 0.007;
        targetRotationX += deltaY * 0.007;

        previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    // Touch support for mobile
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        setIsInteracting(true);
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousMousePosition.x;
        const deltaY = e.touches[0].clientY - previousMousePosition.y;
        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const handleTouchEnd = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Continuous autonomous rotation
      if (!isDragging) {
        globeGroup.rotation.y += 0.0035;
      }

      // Smooth damping on user interaction & mouse parallax
      globeGroup.rotation.y = THREE.MathUtils.damp(globeGroup.rotation.y, globeGroup.rotation.y + targetRotationY * 0.05, 5, delta);
      globeGroup.rotation.x = THREE.MathUtils.damp(globeGroup.rotation.x, 0.25 + targetRotationX * 0.05 + mouseY * 0.15, 3, delta);

      targetRotationX *= 0.92;
      targetRotationY *= 0.92;

      // Orbit rotations
      orbit1.rotation.z += 0.002;
      orbit2.rotation.z -= 0.003;
      orbit3.rotation.z += 0.0015;

      // Orbiting satellites positions
      satellites.forEach((sat, i) => {
        const speed = 0.5 + i * 0.2;
        const angle = elapsedTime * speed + (i * Math.PI * 2) / satelliteCount;
        const orbitRadius = GLOBE_RADIUS * (1.3 + (i % 3) * 0.15);
        
        // Compute 3D satellite position on tilted orbital plane
        const basePos = new THREE.Vector3(
          orbitRadius * Math.cos(angle),
          Math.sin(angle * 2) * 12,
          orbitRadius * Math.sin(angle)
        );
        basePos.applyAxisAngle(new THREE.Vector3(1, 0.5, 0).normalize(), 0.6);
        sat.position.copy(basePos);
      });

      // Beacon ring pulsating
      const scale = 1 + Math.sin(elapsedTime * 4) * 0.18;
      beaconGroup.children.forEach((child, index) => {
        if (index % 2 === 1) { // ring
          child.scale.set(scale, scale, scale);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      container.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <div 
      className={`relative flex items-center justify-center select-none cursor-grab active:cursor-grabbing ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Soft Neon Radial Glow */}
      <div 
        className="absolute w-[80%] h-[80%] rounded-full bg-[#A3CB20]/15 blur-[65px] pointer-events-none -z-10"
        style={{ transform: 'translate3d(0,0,0)' }}
      />
      <div 
        className="absolute w-[45%] h-[45%] rounded-full bg-[#C7E660]/20 blur-[40px] pointer-events-none -z-10"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Three.js Container */}
      <div 
        ref={mountRef} 
        className="w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[480px] lg:h-[480px] xl:w-[520px] xl:h-[520px] flex items-center justify-center"
      />

      {/* Centered Circular Profile Picture with Green Neon Lights */}
      {profileSrc && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52 flex items-center justify-center">
            {/* Ambient Green Neon Glow Aura */}
            <div className="absolute -inset-6 rounded-full bg-[#A3CB20]/30 blur-2xl animate-pulse" />
            <div className="absolute -inset-2 rounded-full bg-[#C7E660]/25 blur-lg" />

            {/* Outer Counter-Rotating Cybernetic Neon Ring with Nodes */}
            <div className="absolute -inset-3.5 rounded-full border border-dashed border-[#A3CB20]/50 animate-[spin_18s_linear_infinite_reverse]">
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E2FE74] shadow-[0_0_10px_#E2FE74,0_0_18px_#A3CB20]" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C7E660] shadow-[0_0_8px_#C7E660]" />
            </div>

            {/* Rotating Conic Green Neon Light Sweep */}
            <div
              className="absolute -inset-[5px] rounded-full animate-[spin_6s_linear_infinite] opacity-90 blur-[1px]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(163,203,32,0.15) 45deg, #E2FE74 95deg, #C7E660 135deg, transparent 185deg, rgba(74,222,128,0.2) 235deg, #C7E660 280deg, transparent 360deg)',
              }}
            />

            {/* Crisp Glowing Neon Circle Frame */}
            <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-[#A3CB20] via-[#E2FE74] to-[#4ADE80] shadow-[0_0_22px_rgba(199,230,96,0.75),0_0_50px_rgba(163,203,32,0.45)]">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#17301d_0%,#09140c_65%,#050907_100%)]">
                <img
                  src={profileSrc}
                  alt="Priyanshu Singh"
                  className="w-[73%] max-w-none h-auto mx-auto mt-[5%] select-none drop-shadow-[0_0_14px_rgba(163,203,32,0.3)]"
                />
                {/* Inner Neon Rim Highlight */}
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_24px_rgba(163,203,32,0.45)]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cybernetic HUD Overlay Badges */}
      <div className="absolute bottom-2 left-4 text-[10px] font-mono text-[#A3CB20]/70 flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C7E660]" />
        <span>CYBER_NODES: 4,200</span>
        <span className="text-[#64746B]">·</span>
        <span>LATENCY: 12ms</span>
      </div>

      <div className="absolute top-4 right-4 text-[10px] font-mono text-[#A3A3A3]/60 hidden sm:flex items-center gap-1 pointer-events-none border border-[#1F2C23] px-2 py-0.5 rounded bg-[#101612]/60">
        <span>DRAG TO ROTATE</span>
      </div>
    </div>
  );
};
