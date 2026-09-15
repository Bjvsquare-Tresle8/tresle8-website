import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TresleCore3DProps {
  scrollProgress: number;
}

export const TresleCore3D: React.FC<TresleCore3DProps> = ({ scrollProgress }) => {
  const outerWireframeRef = useRef<THREE.Mesh>(null!);
  const innerSphereRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    // Rotation logic
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y += delta * 0.4;
      outerWireframeRef.current.rotation.x += delta * 0.2;
    }
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.y -= delta * 0.6;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.4;
      ring1Ref.current.rotation.z += delta * 0.5;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.6) * 0.5;
      ring2Ref.current.rotation.x -= delta * 0.3;
    }
  });

  // Scale & position modulation based on scrollProgress
  const coreScale = 1 + Math.sin(scrollProgress * Math.PI) * 0.35;

  return (
    <group scale={[coreScale, coreScale, coreScale]} position={[0, 0, 0]}>
      {/* Central Solid Nucleus */}
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Futuristic Geodesic Outer Shell */}
      <mesh ref={outerWireframeRef}>
        <icosahedronGeometry args={[2.0, 2]} />
        <meshStandardMaterial
          color="#818cf8"
          wireframe
          transparent
          opacity={0.65}
          emissive="#4f46e5"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Orbiting Orbital Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.0, 0.04, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
      </mesh>

      {/* Orbiting Orbital Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0, Math.PI / 6]}>
        <torusGeometry args={[3.8, 0.03, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};
