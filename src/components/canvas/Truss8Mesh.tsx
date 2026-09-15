import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { buildSolidElongatedDNAGeometry } from './Truss8Geometry';

interface Truss8MeshProps {
  scrollProgress: number;
}

export const Truss8Mesh: React.FC<Truss8MeshProps> = ({ scrollProgress }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const glassMaterialARef = useRef<THREE.MeshPhysicalMaterial>(null!);
  const glassMaterialBRef = useRef<THREE.MeshPhysicalMaterial>(null!);
  const rungMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null!);

  // Generate elongated solid glass DNA double helix
  const { strandATube, strandBTube, rungGeometries } = useMemo(() => {
    return buildSolidElongatedDNAGeometry(2.5, 30.0, 2.2, 34);
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Continuous rotation along Y-axis, accelerated by scroll
      groupRef.current.rotation.y = time * 0.18 + scrollProgress * Math.PI * 3.5;
      groupRef.current.position.y = (0.5 - scrollProgress) * 4.0;
    }

    // Dynamic subtle neon color interpolation on scroll
    const c1 = new THREE.Color();
    const c2 = new THREE.Color();
    const emissiveC = new THREE.Color();

    if (scrollProgress < 0.5) {
      const p = scrollProgress * 2;
      c1.lerpColors(new THREE.Color("#38bdf8"), new THREE.Color("#a855f7"), p);
      c2.lerpColors(new THREE.Color("#818cf8"), new THREE.Color("#f43f5e"), p);
      emissiveC.lerpColors(new THREE.Color("#0284c7"), new THREE.Color("#7e22ce"), p);
    } else {
      const p = (scrollProgress - 0.5) * 2;
      c1.lerpColors(new THREE.Color("#a855f7"), new THREE.Color("#10b981"), p);
      c2.lerpColors(new THREE.Color("#f43f5e"), new THREE.Color("#fbbf24"), p);
      emissiveC.lerpColors(new THREE.Color("#7e22ce"), new THREE.Color("#047857"), p);
    }

    if (glassMaterialARef.current) {
      glassMaterialARef.current.color.copy(c1);
      glassMaterialARef.current.emissive.copy(emissiveC);
      glassMaterialARef.current.emissiveIntensity = 0.22 + Math.sin(time * 1.2) * 0.06;
    }

    if (glassMaterialBRef.current) {
      glassMaterialBRef.current.color.copy(c2);
      glassMaterialBRef.current.emissive.copy(emissiveC);
      glassMaterialBRef.current.emissiveIntensity = 0.22 + Math.cos(time * 1.2) * 0.06;
    }

    if (rungMaterialRef.current) {
      rungMaterialRef.current.color.copy(c1);
      rungMaterialRef.current.emissive.copy(emissiveC);
      rungMaterialRef.current.emissiveIntensity = 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0, 0, Math.PI * 0.12]}>
      
      {/* 1. Elongated Solid Glass Strand A */}
      <mesh geometry={strandATube}>
        <meshPhysicalMaterial
          ref={glassMaterialARef}
          color="#38bdf8"
          transmission={0.92}
          roughness={0.07}
          metalness={0.15}
          thickness={2.0}
          ior={1.5}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* 2. Elongated Solid Glass Strand B */}
      <mesh geometry={strandBTube}>
        <meshPhysicalMaterial
          ref={glassMaterialBRef}
          color="#818cf8"
          transmission={0.92}
          roughness={0.07}
          metalness={0.15}
          thickness={2.0}
          ior={1.5}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* 3. Solid Glass Base-Pair Rungs */}
      {rungGeometries.map((rung, idx) => (
        <mesh
          key={idx}
          position={rung.pos}
          rotation={rung.rot}
        >
          <cylinderGeometry args={[0.08, 0.08, rung.length, 14]} />
          <meshPhysicalMaterial
            ref={idx === 0 ? rungMaterialRef : undefined}
            color="#38bdf8"
            transmission={0.88}
            roughness={0.1}
            metalness={0.2}
            thickness={1.4}
            ior={1.45}
            clearcoat={1.0}
            transparent
            opacity={0.82}
          />
        </mesh>
      ))}

    </group>
  );
};
