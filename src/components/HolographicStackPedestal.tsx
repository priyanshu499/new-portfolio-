import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Project } from '../types.ts';
import { Layers, Activity, Cpu, Database, Eye, RotateCw } from 'lucide-react';

interface HolographicStackPedestalProps {
  project: Project;
}

interface LayerData {
  id: string;
  name: string;
  category: string;
  latency: string;
  protocol: string;
  tech: string[];
  description: string;
  yIndex: number; // 0 (bottom) to 3 (top)
  colorHex: number;
  glowHex: string;
}

export const HolographicStackPedestal: React.FC<HolographicStackPedestalProps> = ({ project }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedLayerId, setSelectedLayerId] = useState<string>('ai');
  const [isExploded, setIsExploded] = useState<boolean>(true);

  const layers: LayerData[] = [
    {
      id: 'client',
      name: 'Client Presentation Layer',
      category: 'UI / UX & Virtual DOM',
      latency: '< 16ms (60 FPS)',
      protocol: 'HTTP/3 / WebSocket',
      tech: project.tags.filter(t => ['React', 'Next.js', 'Tailwind', 'Monaco Editor'].includes(t)).concat(['Vite', 'TypeScript']),
      description: 'Zero-layout-shift UI components, client state cache, and WebGL kinetic rendering engines.',
      yIndex: 3,
      colorHex: 0xc7e660,
      glowHex: '#C7E660',
    },
    {
      id: 'gateway',
      name: 'Gateway & Microservices',
      category: 'Backend & Edge Routing',
      latency: '24ms Edge TTFB',
      protocol: 'gRPC / JSON-RPC',
      tech: project.tags.filter(t => ['Node.js', 'Express', 'FastAPI'].includes(t)).concat(['Node Engine', 'JWT']),
      description: 'Distributed rate limiting, OAuth token validation, request normalization, and API clustering.',
      yIndex: 2,
      colorHex: 0xa3cb20,
      glowHex: '#A3CB20',
    },
    {
      id: 'ai',
      name: 'AI Engine & Vector Embeddings',
      category: 'Intelligent Inference',
      latency: '180ms Token Stream',
      protocol: 'Server-Sent Events (SSE)',
      tech: ['Google Gemini API', 'Vector Cosine Store', 'Prompt Pipeline'],
      description: 'Context orchestration, semantic job/recommendation scoring, and live AI streaming pipelines.',
      yIndex: 1,
      colorHex: 0x4ade80,
      glowHex: '#4ADE80',
    },
    {
      id: 'data',
      name: 'Persistence & Distributed Cache',
      category: 'Database Cluster',
      latency: '3.2ms Read Query',
      protocol: 'TCP / SSL Pooled',
      tech: project.tags.filter(t => ['MongoDB', 'PostgreSQL', 'Prisma'].includes(t)).concat(['Redis Cache']),
      description: 'ACID-compliant relational tables, geospatial indexes, and low-latency in-memory query cache.',
      yIndex: 0,
      colorHex: 0x38bdf8,
      glowHex: '#38BDF8',
    },
  ];

  const selectedLayer = layers.find(l => l.id === selectedLayerId) || layers[2];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 360;
    let height = container.clientHeight || 280;

    // Scene setup
    const scene = new THREE.Scene();

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(22, 14, 26);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Master Pedestal Group
    const pedestalGroup = new THREE.Group();
    scene.add(pedestalGroup);

    // Create 4 floating glass layer platforms
    const layerMeshes: { group: THREE.Group; layerId: string; targetY: number }[] = [];

    layers.forEach((layer) => {
      const layerGroup = new THREE.Group();

      // 1. Semi-translucent Glass Plate
      const plateGeom = new THREE.BoxGeometry(14, 0.28, 10);
      const plateMat = new THREE.MeshBasicMaterial({
        color: layer.colorHex,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      });
      const plate = new THREE.Mesh(plateGeom, plateMat);
      layerGroup.add(plate);

      // 2. Glowing Neon Border Frame
      const edges = new THREE.EdgesGeometry(plateGeom);
      const lineMat = new THREE.LineBasicMaterial({
        color: layer.colorHex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
      });
      const border = new THREE.LineSegments(edges, lineMat);
      layerGroup.add(border);

      // 3. Inner Tech Circuit Grid lines on plate
      const gridHelper = new THREE.GridHelper(12, 6, layer.colorHex, 0x1f2c23);
      gridHelper.position.y = 0.15;
      layerGroup.add(gridHelper);

      // 4. Central Core Node
      const coreGeom = new THREE.SphereGeometry(0.5, 12, 12);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        blending: THREE.AdditiveBlending,
      });
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.position.y = 0.2;
      layerGroup.add(core);

      // Store in array
      layerMeshes.push({
        group: layerGroup,
        layerId: layer.id,
        targetY: (layer.yIndex - 1.5) * 3.8,
      });

      pedestalGroup.add(layerGroup);
    });

    // Outer Orbiting Holographic Rings
    const ringGeom = new THREE.RingGeometry(9.5, 9.8, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa3cb20,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    pedestalGroup.add(ringMesh);

    // Mouse Drag Rotation
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotY = 0.4;
    let rotX = 0.2;
    let targetRotY = 0.4;
    let targetRotX = 0.2;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.4, Math.min(0.6, targetRotX + dy * 0.008));
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Resize
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 360;
      height = container.clientHeight || 280;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', onResize);

    // Animation loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Autonomous slow spin when not dragging
      if (!isDragging) {
        targetRotY += 0.003;
      }

      rotY = THREE.MathUtils.damp(rotY, targetRotY, 5, delta);
      rotX = THREE.MathUtils.damp(rotX, targetRotX, 5, delta);

      pedestalGroup.rotation.y = rotY;
      pedestalGroup.rotation.x = rotX;

      // Update layer Y offsets according to exploded state
      const separationMultiplier = isExploded ? 3.6 : 1.2;

      layerMeshes.forEach((item, idx) => {
        const baseTargetY = (layers[idx].yIndex - 1.5) * separationMultiplier;
        // Hover floating ripple
        const floatWave = Math.sin(time * 2 + idx * 0.8) * 0.25;
        item.group.position.y = THREE.MathUtils.damp(
          item.group.position.y,
          baseTargetY + floatWave,
          6,
          delta
        );

        // Highlight selected layer
        const isSelected = item.layerId === selectedLayerId;
        const scale = isSelected ? 1.05 : 1.0;
        item.group.scale.set(scale, scale, scale);
      });

      ringMesh.rotation.z += 0.005;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', onResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isExploded, selectedLayerId]);

  return (
    <div className="rounded-xl border border-[#1F2C23] bg-[#0A0F0C] p-4 my-4 space-y-4">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#1F2C23]/60 gap-2">
        <div className="flex items-center gap-2">
          <Layers size={16} className="text-[#C7E660]" />
          <span className="text-xs font-mono font-bold text-[#FAFAFA] uppercase tracking-wider">
            3D Holographic Stack Architecture
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExploded(!isExploded)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded-lg border border-[#1F2C23] bg-[#101612] text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
          >
            <Eye size={12} />
            <span>{isExploded ? 'Compact Layers' : 'Explode Layers'}</span>
          </button>
        </div>
      </div>

      {/* Grid: 3D Canvas on Left + Layer Inspector on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* 3D WebGL Canvas (7 cols) */}
        <div className="md:col-span-7 relative h-[250px] w-full rounded-xl bg-[#050907]/80 border border-[#1F2C23] flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden">
          {/* Radial aura */}
          <div className="absolute w-44 h-44 rounded-full bg-[#A3CB20]/15 blur-[50px] pointer-events-none -z-0" />
          
          <div ref={mountRef} className="w-full h-full relative z-10" />

          {/* Canvas Drag Hint */}
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-[#64746B] pointer-events-none flex items-center gap-1">
            <RotateCw size={10} />
            <span>DRAG TO ROTATE 3D STACK</span>
          </div>
        </div>

        {/* Layer Selector & Telemetry Panel (5 cols) */}
        <div className="md:col-span-5 space-y-3">
          
          {/* Layer Pills */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono text-[#64746B] uppercase">Select Architecture Layer:</div>
            <div className="grid grid-cols-1 gap-1.5">
              {layers.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLayerId(l.id)}
                  className={`px-3 py-1.5 rounded-lg border text-left transition-all text-xs font-mono flex items-center justify-between cursor-pointer ${
                    selectedLayerId === l.id
                      ? 'bg-[#141F17] border-[#A3CB20] text-[#FAFAFA] shadow-[0_0_12px_rgba(163,203,32,0.2)]'
                      : 'bg-[#101612] border-[#1F2C23] text-[#A3A3A3] hover:text-[#FAFAFA]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: l.glowHex }}
                    />
                    <span className="font-semibold">{l.name}</span>
                  </div>
                  <span className="text-[10px] text-[#A3CB20]">{l.latency}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Layer Telemetry Card */}
          <div className="p-3 rounded-lg border border-[#1F2C23] bg-[#050907]/80 space-y-2 text-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#64746B] border-b border-[#1F2C23]/60 pb-1.5">
              <span>PROTOCOL: <span className="text-[#C7E660]">{selectedLayer.protocol}</span></span>
              <span>BENCHMARK: <span className="text-[#A3CB20]">{selectedLayer.latency}</span></span>
            </div>

            <p className="text-[11px] text-[#A3A3A3] leading-relaxed">
              {selectedLayer.description}
            </p>

            <div className="flex flex-wrap gap-1 pt-1">
              {selectedLayer.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10px] font-mono text-[#FAFAFA] bg-[#101612] rounded border border-[#1F2C23]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
