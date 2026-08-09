import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Cpu, Globe, Box, RefreshCw } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

type Mode3D = 'neural' | 'quantum' | 'cube';

export const HeroCore3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode3D>('neural');
  const [fps, setFps] = useState(60);
  const modeRef = useRef<Mode3D>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;
    const isMobile = window.innerWidth < 768 || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Group to hold objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00f0ff, 3, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, 3, 20);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // 1. Core Glowing Inner Sphere - Adapt geometry for mobile
    const innerGeo = new THREE.IcosahedronGeometry(1.6, isMobile ? 1 : 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      wireframe: true,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 2. Outer Wireframe Sphere
    const outerGeo = new THREE.IcosahedronGeometry(2.4, isMobile ? 0 : 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // 3. Orbiting Particles / Nodes - Reduced count on mobile
    const particleCount = isMobile ? 60 : 180;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.8 + Math.random() * 0.8;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const color = new THREE.Color(i % 2 === 0 ? 0x00f0ff : 0xa855f7);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.1 : 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    mainGroup.add(particles);

    // 4. Orbiting Cyber Rings - Lower tube/radial segments on mobile
    const ringRadial = isMobile ? 8 : 16;
    const ringTubular = isMobile ? 48 : 100;

    const ringGeo1 = new THREE.TorusGeometry(3.1, 0.02, ringRadial, ringTubular);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.6 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.4, 0.015, ringRadial, ringTubular);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.5 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    mainGroup.add(ring2);

    // Mouse / Touch Interaction
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

      targetRotationX = mouseY * 0.8;
      targetRotationY = mouseX * 0.8;
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // IntersectionObserver to pause rendering when offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return; // Pause calculation & render when scrolled away

      // FPS tracking
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.min(frameCount, 60));
        frameCount = 0;
        lastTime = now;
      }

      // Smooth rotation dampening
      mainGroup.rotation.y += 0.005 + (targetRotationY - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += 0.003 + (targetRotationX - mainGroup.rotation.x) * 0.05;

      innerMesh.rotation.y -= 0.01;
      outerMesh.rotation.y += 0.008;
      ring1.rotation.z += 0.006;
      ring2.rotation.z -= 0.008;

      // Adjust mesh geometries according to modeRef
      const currentMode = modeRef.current;
      if (currentMode === 'neural') {
        innerMesh.scale.set(1, 1, 1);
        outerMesh.visible = true;
        ring1.visible = true;
      } else if (currentMode === 'quantum') {
        innerMesh.scale.set(1.2, 1.2, 1.2);
        outerMesh.visible = false;
        ring1.visible = true;
      } else if (currentMode === 'cube') {
        innerMesh.scale.set(0.9, 0.9, 0.9);
        outerMesh.visible = true;
        ring1.visible = false;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const switchMode = (newMode: Mode3D) => {
    soundEffects.playClick();
    setMode(newMode);
  };

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[500px] flex items-center justify-center">
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
      />

      {/* Futuristic HUD Overlay */}
      <div className="absolute top-2 left-2 sm:left-4 glass-panel px-3 py-1.5 rounded-lg border border-cyan-500/30 text-xs font-mono flex items-center gap-2 text-cyan-300">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span>3D CORE ENGINE: {mode.toUpperCase()}</span>
        <span className="text-gray-500">|</span>
        <span className="text-emerald-400">{fps} FPS</span>
      </div>

      {/* Mode Switcher Buttons */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 glass-panel p-1.5 rounded-xl border border-white/10 flex items-center gap-1 sm:gap-2 z-10">
        <button
          onClick={() => switchMode('neural')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
            mode === 'neural'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_10px_rgba(0,240,255,0.3)]'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">NEURAL ORB</span>
        </button>

        <button
          onClick={() => switchMode('quantum')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
            mode === 'quantum'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-400/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">QUANTUM CORE</span>
        </button>

        <button
          onClick={() => switchMode('cube')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
            mode === 'cube'
              ? 'bg-blue-500/20 text-blue-300 border border-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.3)]'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Box className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">CYBER MATRIX</span>
        </button>
      </div>
    </div>
  );
};
