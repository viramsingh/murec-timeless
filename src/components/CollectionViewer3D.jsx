import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Sun, Moon, Check, Sparkles } from 'lucide-react';

// Interactive 3D Building Architectural Model Component
function ArchitecturalTowerModel({ viewMode, isNight, floorLevel }) {
  const towerRef = useRef();

  useFrame((state, delta) => {
    if (towerRef.current) {
      towerRef.current.rotation.y += delta * 0.15;
    }
  });

  const getFloorScaleY = () => {
    if (floorLevel === 'penthouse') return 1.4;
    if (floorLevel === 'mid') return 1.0;
    return 0.7;
  };

  return (
    <group ref={towerRef} position={[0, -0.5, 0]}>
      {/* Base Podium */}
      <mesh position={[0, -1.8, 0]}>
        <boxGeometry args={[3.2, 0.4, 3.2]} />
        <meshStandardMaterial
          color={isNight ? '#121318' : '#2a2b30'}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Main High-Rise Glass & Metallic Structure */}
      <group scale={[1, getFloorScaleY(), 1]}>
        {/* Central Core */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 3.2, 1.8]} />
          {viewMode === 'wireframe' ? (
            <meshBasicMaterial color="#c5a059" wireframe />
          ) : viewMode === 'floorplan' ? (
            <meshStandardMaterial
              color="#e6c278"
              wireframe
              emissive="#c5a059"
              emissiveIntensity={0.5}
            />
          ) : (
            <meshPhysicalMaterial
              color={isNight ? '#0b0d12' : '#d8d8de'}
              metalness={0.9}
              roughness={0.1}
              transmission={0.4}
              opacity={0.9}
              transparent
              clearcoat={1}
            />
          )}
        </mesh>

        {/* Bronze Cantilevered Balconies */}
        {[-1.2, -0.4, 0.4, 1.2].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <boxGeometry args={[2.2, 0.12, 2.2]} />
            <meshStandardMaterial
              color="#c5a059"
              metalness={0.95}
              roughness={0.15}
              wireframe={viewMode === 'wireframe'}
            />
          </mesh>
        ))}

        {/* Vertical Louvers (IGBC Shading facade) */}
        {[-0.9, 0.9].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]}>
            <boxGeometry args={[0.08, 3.0, 1.9]} />
            <meshStandardMaterial
              color="#e6c278"
              metalness={0.7}
              wireframe={viewMode === 'wireframe'}
            />
          </mesh>
        ))}
      </group>

      {/* Crown Sky Deck Feature */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[1.1, 1.3, 0.4, 8]} />
        <meshStandardMaterial
          color="#c5a059"
          metalness={0.9}
          emissive="#c5a059"
          emissiveIntensity={isNight ? 0.4 : 0.1}
          wireframe={viewMode === 'wireframe'}
        />
      </mesh>
    </group>
  );
}

export default function CollectionViewer3D({ onOpenInquiry }) {
  const [activeProject, setActiveProject] = useState(0);
  const [viewMode, setViewMode] = useState('render'); // 'render', 'floorplan', 'wireframe'
  const [isNight, setIsNight] = useState(true);
  const [floorLevel, setFloorLevel] = useState('mid'); // 'ground', 'mid', 'penthouse'

  const projects = [
    {
      id: 'forest-walk',
      name: 'MUREC Forest Walk',
      category: 'IGBC Sustainable Landmark',
      location: 'Noida Sector 136',
      image: '/images/murec_forest_walk_exterior_1788173869082.jpg',
      area: '3,850 - 5,400 sq.ft.',
      bedrooms: '4 & 5 BHK Sky Residences',
      highlights: ['Envisioned to align with IGBC standards', 'Private forest canopy balconies', 'Double height lounge lobbies'],
      description: 'The first MUREC collection envisioned to align with IGBC certification standards. Integrating sustainability as a core design principle with long-term impact.',
    },
    {
      id: 'clubhouse-lobbies',
      name: 'Clubhouse & Tower Lobbies',
      category: 'Curated Interior Luxury',
      location: 'Madhusudan Central',
      image: '/images/murec_clubhouse_interior_1788173886467.jpg',
      area: '25,000 sq.ft. Clubhouse',
      bedrooms: 'Exclusive Residents Club',
      highlights: ['Refined luxury interior identity', 'Contemporary residential landmark', 'Private wine & cigar lounge'],
      description: 'Engaged to conceptualize the interiors for MUREC clubhouse and tower lobbies, focusing on refined luxury, spatial identity, and functional elegance.',
    },
    {
      id: 'sustainable-philosophy',
      name: 'IGBC Certified Sanctuary',
      category: 'Eco-Luxury Architecture',
      location: 'Noida Urban Sector',
      image: '/images/murec_sustainable_philosophy_1788173905345.jpg',
      area: 'Zero Carbon Footprint Goal',
      bedrooms: 'Sustainable High-Rise',
      highlights: ['Efficient resource planning', 'Healthier indoor air quality', 'Solar kinetic facades'],
      description: 'From efficient resource planning to healthier living environments, thoughtfully interwoven with contemporary high-rise architecture.',
    },
  ];

  return (
    <section id="collection" className="relative py-20 sm:py-28 bg-[#0b0c10] border-t border-white/5 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#c5a059]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold mb-3">
              <span className="w-8 h-[1px] bg-[#c5a059]" />
              <span>Architectural Portfolio</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-6xl text-white font-light leading-tight">
              THE MUREC <span className="font-italic text-[#c5a059]">COLLECTION</span>
            </h2>
          </div>

          <p className="mt-4 md:mt-0 text-xs sm:text-base text-white/70 max-w-xl font-light leading-relaxed">
            A portfolio shaped by legacy and guided by vision, the MUREC Collection is where every project reflects our way of building.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center space-x-2.5 sm:space-x-3 overflow-x-auto pb-3 sm:pb-4 mb-8 sm:mb-10 no-scrollbar">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => setActiveProject(idx)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                activeProject === idx
                  ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a059]/25'
                  : 'glass-panel text-white/70 hover:text-white hover:border-white/20'
              }`}
            >
              {proj.name}
            </button>
          ))}
        </div>

        {/* Main 3D Architectural Showcase Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Interactive 3D Canvas / Building Inspector */}
          <div className="lg:col-span-7 glass-panel-gold rounded-3xl p-4 sm:p-8 flex flex-col justify-between relative min-h-[420px] sm:min-h-[480px] overflow-hidden">
            {/* 3D Canvas Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 z-20 mb-3">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#e6c278]">
                  3D Inspector
                </span>
              </div>

              {/* View Mode Controls */}
              <div className="flex items-center space-x-1 glass-panel p-1 rounded-full border border-white/10 shrink-0">
                <button
                  onClick={() => setViewMode('render')}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all ${
                    viewMode === 'render' ? 'bg-[#c5a059] text-black' : 'text-white/70 hover:text-white'
                  }`}
                >
                  3D Render
                </button>
                <button
                  onClick={() => setViewMode('floorplan')}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all ${
                    viewMode === 'floorplan' ? 'bg-[#c5a059] text-black' : 'text-white/70 hover:text-white'
                  }`}
                >
                  Floor Plan
                </button>
                <button
                  onClick={() => setViewMode('wireframe')}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all ${
                    viewMode === 'wireframe' ? 'bg-[#c5a059] text-black' : 'text-white/70 hover:text-white'
                  }`}
                >
                  Wireframe
                </button>
              </div>
            </div>

            {/* 3D WebGL Canvas */}
            <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden glass-panel border border-white/10 z-10">
              <Canvas gl={{ antialias: true, alpha: true }}>
                <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={50} />
                <ambientLight intensity={isNight ? 0.4 : 0.9} />
                <directionalLight
                  position={[5, 10, 5]}
                  intensity={isNight ? 0.8 : 1.8}
                  color={isNight ? '#c5a059' : '#fff5eb'}
                />
                <pointLight position={[-5, -5, -5]} color="#c5a059" intensity={0.8} />

                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                  <ArchitecturalTowerModel
                    viewMode={viewMode}
                    isNight={isNight}
                    floorLevel={floorLevel}
                  />
                </Float>

                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 1.6} minPolarAngle={Math.PI / 3} />
              </Canvas>

              {/* Day / Night Toggle Overlay */}
              <button
                onClick={() => setIsNight(!isNight)}
                className="absolute bottom-3 left-3 z-20 flex items-center space-x-1.5 px-2.5 py-1 rounded-full glass-panel text-[10px] sm:text-xs text-white/90 hover:border-[#c5a059] transition-all"
              >
                {isNight ? (
                  <>
                    <Moon className="w-3 h-3 text-[#c5a059]" />
                    <span>Night</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3 h-3 text-[#e6c278]" />
                    <span>Day</span>
                  </>
                )}
              </button>

              {/* Floor Level Selector */}
              <div className="absolute bottom-3 right-3 z-20 flex items-center space-x-1 glass-panel p-1 rounded-full">
                {['ground', 'mid', 'penthouse'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setFloorLevel(lvl)}
                    className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[8px] sm:text-[9px] uppercase font-bold tracking-wider transition-all ${
                      floorLevel === lvl ? 'bg-[#c5a059] text-black' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* 3D Inspector Instruction hint */}
            <div className="mt-3 flex items-center justify-between text-[10px] sm:text-[11px] text-white/40 z-20">
              <span>* Drag to rotate 3D model 360°</span>
              <span className="uppercase tracking-widest text-[#c5a059]">Interactive WebGL</span>
            </div>
          </div>

          {/* Right Column: Project Details & Image Showcase */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/10 relative overflow-hidden">
            <div>
              {/* Project Image Banner */}
              <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden mb-6 group border border-white/10">
                <img
                  src={projects[activeProject].image}
                  alt={projects[activeProject].name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass-panel-gold text-[9px] sm:text-[10px] uppercase font-bold text-[#e6c278]">
                  {projects[activeProject].category}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] sm:text-xs text-[#c5a059] uppercase font-bold tracking-widest">
                    {projects[activeProject].location}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl text-white font-bold">
                    {projects[activeProject].name}
                  </h3>
                </div>
              </div>

              {/* Specs & Description */}
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-6">
                {projects[activeProject].description}
              </p>

              {/* Bullet Features */}
              <div className="space-y-2.5 mb-8">
                {projects[activeProject].highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-white/80">
                    <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Action */}
            <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/40">Residence Sizes</div>
                <div className="text-xs sm:text-sm font-bold text-[#e6c278]">{projects[activeProject].area}</div>
              </div>

              <button onClick={onOpenInquiry} className="btn-rotation-border shrink-0">
                <div className="btn-rotation-border-inner text-[10px] sm:text-xs px-4 sm:px-6 py-2 sm:py-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Request Brochure</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
