import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw } from 'lucide-react';

interface TechNode {
  id: string;
  name: string;
  category: 'AI / ML' | 'Frontend' | 'Backend' | 'DevOps & Data';
  pos: [number, number, number];
  connections: string[];
  level: number;
  highlightColor: string;
}

export const NeuralSynapseMatrix: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>('gemini');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const nodes: TechNode[] = [
    { id: 'gemini', name: 'Gemini AI API', category: 'AI / ML', pos: [0, 4, 2], connections: ['vectors', 'python', 'fastapi', 'nextjs'], level: 96, highlightColor: '#C7E660' },
    { id: 'vectors', name: 'Vector Embeddings', category: 'AI / ML', pos: [5, 8, -4], connections: ['gemini', 'python', 'mongodb'], level: 92, highlightColor: '#C7E660' },
    { id: 'python', name: 'Python / PyTorch', category: 'AI / ML', pos: [-6, 6, -3], connections: ['gemini', 'vectors', 'fastapi'], level: 88, highlightColor: '#A3CB20' },
    { id: 'fastapi', name: 'FastAPI', category: 'Backend', pos: [-7, 0, 3], connections: ['python', 'docker', 'gemini'], level: 86, highlightColor: '#38BDF8' },
    { id: 'react', name: 'React 19', category: 'Frontend', pos: [-4, -5, 6], connections: ['nextjs', 'typescript', 'threejs', 'tailwind'], level: 98, highlightColor: '#4ADE80' },
    { id: 'nextjs', name: 'Next.js App Router', category: 'Frontend', pos: [3, -2, 7], connections: ['react', 'typescript', 'nodejs', 'gemini'], level: 95, highlightColor: '#C7E660' },
    { id: 'typescript', name: 'TypeScript', category: 'Frontend', pos: [7, -4, 2], connections: ['react', 'nextjs', 'nodejs'], level: 94, highlightColor: '#38BDF8' },
    { id: 'threejs', name: 'Three.js / WebGL', category: 'Frontend', pos: [-8, -6, -2], connections: ['react', 'tailwind'], level: 88, highlightColor: '#C7E660' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', pos: [-1, -8, 4], connections: ['react', 'nextjs'], level: 96, highlightColor: '#38BDF8' },
    { id: 'nodejs', name: 'Node.js / Express', category: 'Backend', pos: [8, 1, -2], connections: ['nextjs', 'typescript', 'postgres', 'docker'], level: 92, highlightColor: '#A3CB20' },
    { id: 'postgres', name: 'PostgreSQL / Prisma', category: 'DevOps & Data', pos: [6, -5, -6], connections: ['nodejs', 'docker'], level: 90, highlightColor: '#38BDF8' },
    { id: 'mongodb', name: 'MongoDB / Mongoose', category: 'DevOps & Data', pos: [2, 7, -8], connections: ['vectors', 'nodejs'], level: 89, highlightColor: '#4ADE80' },
    { id: 'docker', name: 'Docker / Containers', category: 'DevOps & Data', pos: [-4, 2, -8], connections: ['nodejs', 'fastapi', 'postgres'], level: 87, highlightColor: '#A3CB20' },
  ];

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 500;
    let height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 26);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Node Meshes
    const nodeMeshes: { mesh: THREE.Mesh; halo: THREE.Mesh; id: string; basePos: THREE.Vector3 }[] = [];
    const nodeMap = new Map<string, THREE.Vector3>();

    nodes.forEach((n) => {
      const pos = new THREE.Vector3(...n.pos);
      nodeMap.set(n.id, pos);

      // Central node sphere
      const isCentral = n.id === 'gemini';
      const sphereGeom = new THREE.SphereGeometry(isCentral ? 0.9 : 0.65, 16, 16);
      const sphereMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(n.highlightColor),
      });
      const sphere = new THREE.Mesh(sphereGeom, sphereMat);
      sphere.position.copy(pos);
      masterGroup.add(sphere);

      // Outer glowing halo ring
      const haloGeom = new THREE.RingGeometry(0.8, 1.2, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(n.highlightColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.position.copy(pos);
      masterGroup.add(halo);

      nodeMeshes.push({ mesh: sphere, halo, id: n.id, basePos: pos });
    });

    // Synaptic Lines & Pulses
    const lineGroup = new THREE.Group();
    masterGroup.add(lineGroup);

    interface Pulse {
      from: THREE.Vector3;
      to: THREE.Vector3;
      progress: number;
      speed: number;
      mesh: THREE.Mesh;
    }

    const pulses: Pulse[] = [];
    const pulseGeom = new THREE.SphereGeometry(0.2, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      blending: THREE.AdditiveBlending,
    });

    // Create line connections
    const connectedPairs = new Set<string>();

    nodes.forEach((fromNode) => {
      const fromPos = nodeMap.get(fromNode.id)!;
      fromNode.connections.forEach((toId) => {
        const toPos = nodeMap.get(toId);
        if (!toPos) return;

        const pairKey = [fromNode.id, toId].sort().join('-');
        if (!connectedPairs.has(pairKey)) {
          connectedPairs.add(pairKey);

          const geom = new THREE.BufferGeometry().setFromPoints([fromPos, toPos]);
          const mat = new THREE.LineBasicMaterial({
            color: 0x1f3823,
            transparent: true,
            opacity: 0.45,
            blending: THREE.AdditiveBlending,
          });
          const line = new THREE.Line(geom, mat);
          lineGroup.add(line);

          // Spawn pulse
          const pMesh = new THREE.Mesh(pulseGeom, pulseMat);
          masterGroup.add(pMesh);
          pulses.push({
            from: fromPos,
            to: toPos,
            progress: Math.random(),
            speed: Math.random() * 0.4 + 0.3,
            mesh: pMesh,
          });
        }
      });
    });

    // Mouse drag rotation
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotX = 0.2;
    let rotY = 0.4;
    let targetRotX = 0.2;
    let targetRotY = 0.4;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      targetRotY += dx * 0.007;
      targetRotX += dy * 0.007;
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
      width = container.clientWidth || 500;
      height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.0025;
      }

      rotX = THREE.MathUtils.damp(rotX, targetRotX, 5, delta);
      rotY = THREE.MathUtils.damp(rotY, targetRotY, 5, delta);

      masterGroup.rotation.x = rotX;
      masterGroup.rotation.y = rotY;

      // Update Pulses along synaptic lines
      pulses.forEach((p) => {
        p.progress = (p.progress + p.speed * delta) % 1.0;
        p.mesh.position.lerpVectors(p.from, p.to, p.progress);
      });

      // Face halos to camera
      nodeMeshes.forEach((nm) => {
        nm.halo.lookAt(camera.position);

        const isActive = nm.id === activeNodeId;
        const scale = isActive ? 1.4 + Math.sin(time * 6) * 0.15 : 1.0;
        nm.halo.scale.set(scale, scale, scale);
      });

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
  }, [activeNodeId]);

  return (
    <div className="rounded-2xl border border-[#1F2C23] bg-[#101612]/90 p-5 sm:p-6 my-6 relative overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.6)]">
      
      {/* Top Filter Bar (No Title) */}
      <div className="flex items-center justify-end pb-3 border-b border-[#1F2C23]/60">
        {/* Category Filters */}
        <div className="flex items-center gap-1 p-1 bg-[#050907] rounded-lg border border-[#1F2C23]">
          {['All', 'AI / ML', 'Frontend', 'Backend'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1F2C23] text-[#C7E660]'
                  : 'text-[#64746B] hover:text-[#FAFAFA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: 3D Synapse Canvas (8 cols) + Active Node Telemetry Card (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-4">
        
        {/* 3D WebGL Canvas */}
        <div className="lg:col-span-8 relative h-[320px] sm:h-[380px] w-full rounded-xl bg-[#050907]/90 border border-[#1F2C23] flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden">
          {/* Radial blur background */}
          <div className="absolute w-56 h-56 rounded-full bg-[#A3CB20]/15 blur-[60px] pointer-events-none" />

          <div ref={mountRef} className="w-full h-full relative z-10" />

          {/* Interactive Node Buttons overlay on canvas */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[85%] z-20 pointer-events-auto">
            {nodes
              .filter(n => selectedCategory === 'All' || n.category === selectedCategory)
              .map((n) => (
                <button
                  key={n.id}
                  onClick={() => setActiveNodeId(n.id)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono border transition-all cursor-pointer ${
                    activeNodeId === n.id
                      ? 'bg-[#1F2C23] border-[#C7E660] text-[#C7E660] shadow-[0_0_8px_#C7E660]'
                      : 'bg-[#101612]/75 border-[#1F2C23] text-[#A3A3A3] hover:text-[#FAFAFA]'
                  }`}
                >
                  {n.name}
                </button>
              ))}
          </div>

          <div className="absolute bottom-2 right-3 text-[10px] font-mono text-[#64746B] pointer-events-none flex items-center gap-1">
            <RotateCw size={11} />
            <span>DRAG TO ROTATE MATRIX // HOVER NODES TO PULSE</span>
          </div>
        </div>

        {/* Active Node Detail Card */}
        <div className="lg:col-span-4 bg-[#050907] rounded-xl border border-[#1F2C23] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1F2C23]/60 pb-3">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: activeNode.highlightColor }}
              />
              <span className="text-xs font-mono text-[#A3CB20] uppercase font-bold">
                {activeNode.category}
              </span>
            </div>
            <span className="text-xs font-mono text-[#C7E660] font-bold">
              {activeNode.level}% PROFICIENCY
            </span>
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#FAFAFA] font-display">
              {activeNode.name}
            </h4>
            <p className="text-xs text-[#A3A3A3] mt-1 leading-relaxed">
              Synthesizing core architectures, resilient APIs, and high-performance algorithms within Priyanshu&apos;s technical ecosystem.
            </p>
          </div>

          {/* Proficiency Meter */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-[#64746B]">
              <span>SYNAPTIC MASTERY</span>
              <span className="text-[#FAFAFA]">{activeNode.level}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#101612] rounded-full overflow-hidden border border-[#1F2C23]">
              <div
                className="h-full bg-gradient-to-r from-[#A3CB20] to-[#C7E660] shadow-[0_0_8px_#C7E660]"
                style={{ width: `${activeNode.level}%` }}
              />
            </div>
          </div>

          {/* Connected Technologies */}
          <div className="space-y-2 pt-2 border-t border-[#1F2C23]/60">
            <div className="text-[10px] font-mono text-[#64746B] uppercase flex items-center gap-1">
              <Sparkles size={11} className="text-[#C7E660]" />
              <span>Synaptic Connections:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeNode.connections.map((cId) => {
                const targetNode = nodes.find(n => n.id === cId);
                return (
                  <button
                    key={cId}
                    onClick={() => setActiveNodeId(cId)}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#101612] border border-[#1F2C23] text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/40 transition-colors"
                  >
                    &rarr; {targetNode?.name || cId}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
