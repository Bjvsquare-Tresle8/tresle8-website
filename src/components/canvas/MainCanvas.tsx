import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { Truss8Mesh } from './Truss8Mesh';

interface MainCanvasProps {
  scrollProgress: number;
}

export const MainCanvas: React.FC<MainCanvasProps> = ({ scrollProgress }) => {
  // Centered Camera looking directly at the elongated 3D DNA Strand
  const cameraZ = 18.5;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#040814]">
      <Canvas
        camera={{ position: [0, 0, cameraZ], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#040814"]} />
        
        <Suspense fallback={null}>
          {/* Glass & Neon Refraction Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[15, 25, 20]} intensity={2.6} color="#ffffff" />
          <pointLight position={[-15, 15, -10]} intensity={2.2} color="#38bdf8" />
          <pointLight position={[15, -15, 10]} intensity={2.4} color="#a855f7" />
          <pointLight position={[0, 0, 15]} intensity={1.5} color="#e0e7ff" />

          {/* Minimal background ambient stars */}
          <Stars radius={90} depth={45} count={1000} factor={2} saturation={0} fade speed={0.4} />

          {/* Centered Elongated Solid Glass 3D DNA Strand */}
          <Truss8Mesh scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
};
