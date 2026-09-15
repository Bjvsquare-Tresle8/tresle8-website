import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { MODULES_LIST } from '../../data/mockData';

interface OrbitingModules3DProps {
  scrollProgress: number;
  onSelectModule?: (slug: string) => void;
  activeModuleSlug?: string;
}

export const OrbitingModules3D: React.FC<OrbitingModules3DProps> = ({
  scrollProgress,
  onSelectModule,
  activeModuleSlug
}) => {
  const groupRef = useRef<THREE.Group>(null!);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle orbital rotation
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  const moduleCount = MODULES_LIST.length;

  return (
    <group ref={groupRef}>
      {MODULES_LIST.map((mod, index) => {
        const angle = (index / moduleCount) * Math.PI * 2;
        
        // As scrollProgress increases, modules move closer to the core or expand into Showcase
        const radius = 6.2 - scrollProgress * 1.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2 + scrollProgress * 5) * 1.2;

        const isHovered = hoveredSlug === mod.slug;
        const isActive = activeModuleSlug === mod.slug;

        return (
          <group key={mod.id} position={[x, y, z]}>
            {/* 3D Glass Box Module */}
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredSlug(mod.slug);
              }}
              onPointerOut={() => setHoveredSlug(null)}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectModule) onSelectModule(mod.slug);
              }}
              scale={isHovered || isActive ? 1.3 : 1.0}
            >
              <boxGeometry args={[1.0, 1.0, 1.0]} />
              <meshPhysicalMaterial
                color={mod.color}
                roughness={0.2}
                metalness={0.8}
                transmission={0.4}
                thickness={0.8}
                emissive={mod.color}
                emissiveIntensity={isHovered || isActive ? 0.9 : 0.3}
              />
            </mesh>

            {/* Glowing Wireframe Edge */}
            <mesh scale={isHovered || isActive ? 1.35 : 1.05}>
              <boxGeometry args={[1.05, 1.05, 1.05]} />
              <meshBasicMaterial color={mod.color} wireframe transparent opacity={0.6} />
            </mesh>

            {/* 2D HTML Floating Label Badge */}
            <Html distanceFactor={15} position={[0, 1.1, 0]} center>
              <div
                onClick={() => onSelectModule && onSelectModule(mod.slug)}
                className={`cursor-pointer px-3 py-1 rounded-full text-xs font-mono font-medium whitespace-nowrap transition-all duration-300 ${
                  isHovered || isActive
                    ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/60 shadow-[0_0_15px_rgba(56,189,248,0.5)] scale-110'
                    : 'bg-slate-900/80 text-slate-300 border border-slate-700/60 hover:bg-slate-800'
                }`}
              >
                {mod.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
