import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDown, Building2, ShieldCheck, Leaf, Compass } from 'lucide-react';
import * as THREE from 'three';

// 3D Architectural Geometric Core Mesh Component
function ArchitecturalMesh({ mousePos }) {
  const outerRingRef = useRef();
  const innerCoreRef = useRef();
  const latticeRef = useRef();

  useFrame((state, delta) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.2 + mousePos.current.x * 0.0005;
      outerRingRef.current.rotation.x += delta * 0.1 + mousePos.current.y * 0.0005;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.3;
      innerCoreRef.current.rotation.z += delta * 0.15;
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group scale={1.2}>
      {/* Outer Golden Lattice Ring */}
      <mesh ref={outerRingRef}>
        <torusKnotGeometry args={[2.2, 0.35, 128, 32, 2, 3]} />
        <meshStandardMaterial
          color="#c5a059"
          metalness={0.9}
          roughness={0.15}
          wireframe={false}
          emissive="#4a3715"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Floating Inner Architectural Glass Cube */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[1.4, 0]} />
        <meshPhysicalMaterial
          color="#e6c278"
          metalness={0.7}
          roughness={0.1}
          transmission={0.6}
          opacity={0.85}
          transparent
          clearcoat={1}
        />
      </mesh>

      {/* Wireframe Architectural Blueprint Cage */}
      <mesh ref={latticeRef}>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshBasicMaterial
          color="#c5a059"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

// Particle Field Component
function GoldParticleField({ count = 80 }) {
  const pointsRef = useRef();
  const particlesPosition = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#e6c278"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function Hero3DScene({ onOpenInquiry }) {
  const mousePos = useRef({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
      {/* Background Ambient Glow Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070708] via-[#0b0c10] to-[#070708] z-0" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#c5a059]/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-[#4a3715]/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none" />

      {/* 3D WebGL Canvas Layer */}
      <div className="absolute inset-0 z-10 opacity-70 hover:opacity-100 transition-opacity duration-700 pointer-events-auto">
        {hasWebGL ? (
          <Canvas
            camera={{ position: [0, 0, 8], fov: 45 }}
            onError={() => setHasWebGL(false)}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} color="#fff4d6" />
            <pointLight position={[-10, -10, -5]} intensity={1} color="#c5a059" />
            <spotLight position={[0, 15, 0]} intensity={2} angle={0.6} penumbra={1} color="#e6c278" />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
              <ArchitecturalMesh mousePos={mousePos} />
            </Float>

            <GoldParticleField count={100} />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 2.5}
            />
          </Canvas>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-56 h-56 rounded-full border border-[#c5a059]/30 animate-pulse bg-gradient-to-tr from-[#c5a059]/10 to-transparent flex items-center justify-center">
              <Compass className="w-12 h-12 text-[#c5a059]/40 animate-spin" style={{ animationDuration: '20s' }} />
            </div>
          </div>
        )}
      </div>

      {/* Overlaid Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pointer-events-none">
        {/* Legacy Badge - Responsive Fix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-1.5 rounded-full glass-panel-gold mb-4 sm:mb-6 pointer-events-auto shadow-lg max-w-[92vw] sm:max-w-none text-center"
        >
          <div className="w-2 h-2 rounded-full bg-[#c5a059] animate-ping shrink-0" />
          <span className="text-[9px] sm:text-[11px] font-bold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[#e6c278] leading-tight truncate">
            78+ Years of Architectural Excellence
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-heading text-4xl sm:text-7xl lg:text-8xl tracking-tight text-white font-light leading-[1.08] max-w-5xl mx-auto"
        >
          ARCHITECTURAL <br />
          <span className="font-italic text-transparent bg-clip-text bg-gradient-to-r from-[#f5f5f7] via-[#c5a059] to-[#e6c278] font-normal">
            LEGACY BEYOND COMPARE
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 sm:mt-6 text-xs sm:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed px-2"
        >
          For over seven decades, guided by quality before profit and trust before everything. 
          Discover ultra-luxury urban collection residences meticulously designed for refined living.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pointer-events-auto"
        >
          <button onClick={onOpenInquiry} className="btn-rotation-border w-full sm:w-auto">
            <div className="btn-rotation-border-inner text-xs sm:text-sm px-6 sm:px-8 py-3 sm:py-3.5 w-full justify-center">
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
              <span>Explore Collection</span>
            </div>
          </button>

          <a
            href="#legacy"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/20 hover:border-[#c5a059]/60 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-bold uppercase tracking-widest text-white/90 transition-all duration-300 shadow-lg text-center"
          >
            Discover Legacy
          </a>
        </motion.div>

        {/* Live Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pointer-events-auto"
        >
          {[
            { icon: Building2, value: '78+', label: 'Years of Legacy' },
            { icon: ShieldCheck, value: '100%', label: 'Transparency Oath' },
            { icon: Leaf, value: 'IGBC', label: 'Certified Sustainability' },
            { icon: Compass, value: 'Sector 136', label: 'Prime Landmark' },
          ].map((item, index) => (
            <div
              key={index}
              className="glass-panel p-3.5 sm:p-4 rounded-2xl hover:border-[#c5a059]/40 transition-all duration-300 group"
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#c5a059] mx-auto mb-1.5 group-hover:scale-110 transition-transform" />
              <div className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#e6c278] transition-colors">
                {item.value}
              </div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/50 mt-0.5 sm:mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#legacy"
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-1 text-white/40 hover:text-[#c5a059] transition-colors"
      >
        <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce" />
      </a>
    </section>
  );
}
