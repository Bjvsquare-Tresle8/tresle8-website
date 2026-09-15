import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Html, Line } from '@react-three/drei';
import { INTEGRATIONS_LIST } from '../../data/mockData';

interface IntegrationMesh3DProps {
  scrollProgress: number;
}

export const IntegrationMesh3D: React.FC<IntegrationMesh3DProps> = ({ scrollProgress }) => {
  // Compute floating positions for 4 integrations
  const integrationPositions = useMemo(() => {
    return INTEGRATIONS_LIST.map((_, i) => {
      const angle = (i / INTEGRATIONS_LIST.length) * Math.PI * 2 + Math.PI / 4;
      const r = 9.0;
      return new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle * 3) * 1.5, Math.sin(angle) * r);
    });
  }, []);

  // Compute bezier curve points array connecting center (0,0,0) to each integration node
  const linePointsList = useMemo(() => {
    return integrationPositions.map((pos) => {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(pos.x * 0.5, pos.y + 2, pos.z * 0.5),
        pos
      );
      return curve.getPoints(50);
    });
  }, [integrationPositions]);

  // Mesh becomes visible as scrollProgress approaches section 4 (scrollProgress >= 0.4)
  const opacity = Math.min(1.0, Math.max(0.0, (scrollProgress - 0.4) * 4));

  if (opacity <= 0.05) return null;

  return (
    <group>
      {/* Connector Bezier Lines */}
      {linePointsList.map((points, idx) => (
        <Line
          key={`line-${idx}`}
          points={points}
          color="#38bdf8"
          transparent
          opacity={opacity * 0.8}
          lineWidth={2}
        />
      ))}

      {/* Integration Endpoint Nodes */}
      {INTEGRATIONS_LIST.map((item, idx) => {
        const pos = integrationPositions[idx];
        return (
          <group key={item.id} position={[pos.x, pos.y, pos.z]}>
            <mesh>
              <sphereGeometry args={[0.5, 16, 16]} />
              <meshStandardMaterial
                color="#0284c7"
                emissive="#38bdf8"
                emissiveIntensity={0.8}
                roughness={0.2}
              />
            </mesh>

            {/* Orbiting halo ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.9, 0.02, 16, 50]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={opacity * 0.9} />
            </mesh>

            {/* 2D HTML Badge */}
            <Html distanceFactor={16} position={[0, 0.9, 0]} center>
              <div
                style={{ opacity }}
                className="glass-panel px-3 py-1.5 rounded-lg text-xs font-semibold text-cyan-300 border border-cyan-500/40 shadow-lg flex items-center gap-1.5 whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {item.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
