import * as THREE from 'three';

/**
 * Elongated 3D DNA Double Helix curve generator.
 * Smooth, elegant, less windy long spiral coils.
 */
export class ElongatedHelixCurve extends THREE.Curve<THREE.Vector3> {
  scale: number;
  height: number;
  turns: number;
  offsetAngle: number;

  constructor(scale = 2.4, height = 28.0, turns = 2.2, offsetAngle = 0) {
    super();
    this.scale = scale;
    this.height = height;
    this.turns = turns;
    this.offsetAngle = offsetAngle;
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()): THREE.Vector3 {
    const y = (t - 0.5) * this.height;
    const angle = t * Math.PI * 2 * this.turns + this.offsetAngle;
    const x = Math.sin(angle) * this.scale;
    const z = Math.cos(angle) * this.scale;

    return optionalTarget.set(x, y, z);
  }
}

export interface SolidElongatedDNAData {
  strandATube: THREE.TubeGeometry;
  strandBTube: THREE.TubeGeometry;
  rungGeometries: { pos: THREE.Vector3; rot: THREE.Euler; length: number }[];
  jointNodes: THREE.Vector3[];
}

/**
 * Builds solid glass elongated DNA double helix tube geometries and rungs.
 */
export function buildSolidElongatedDNAGeometry(
  scale = 2.4,
  height = 28.0,
  turns = 2.2,
  rungSamples = 32
): SolidElongatedDNAData {
  const curveA = new ElongatedHelixCurve(scale, height, turns, 0);
  const curveB = new ElongatedHelixCurve(scale, height, turns, Math.PI);

  // Smooth glass tube geometry
  const strandATube = new THREE.TubeGeometry(curveA, 220, 0.22, 16, false);
  const strandBTube = new THREE.TubeGeometry(curveB, 220, 0.22, 16, false);

  const rungGeometries: { pos: THREE.Vector3; rot: THREE.Euler; length: number }[] = [];
  const jointNodes: THREE.Vector3[] = [];

  for (let i = 0; i <= rungSamples; i++) {
    const t = i / rungSamples;
    const ptA = curveA.getPoint(t);
    const ptB = curveB.getPoint(t);

    const mid = new THREE.Vector3().addVectors(ptA, ptB).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(ptB, ptA);
    const len = dir.length();

    // Orientation angle for solid cylinder base-pair rung
    const rot = new THREE.Euler(
      0,
      Math.atan2(dir.x, dir.z),
      Math.asin(dir.y / len)
    );

    rungGeometries.push({ pos: mid, rot, length: len });
    jointNodes.push(ptA);
    jointNodes.push(ptB);
  }

  return {
    strandATube,
    strandBTube,
    rungGeometries,
    jointNodes
  };
}
