import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type OperatingMode = 'idle' | 'mode1' | 'mode2';

interface CadHandGuideProps {
  mode: OperatingMode;
  visible: boolean;
  material: THREE.MeshPhysicalMaterial;
  accentMaterial: THREE.MeshStandardMaterial;
  onMode1PushFactor: (factor: number) => void;
}

interface FingerRefs {
  proximal: THREE.Group | null;
  distal: THREE.Group | null;
}

const FINGER_SPECS = [
  { name: 'index', x: -0.135, z: -0.19, len1: 0.18, len2: 0.15, r: 0.036, spreadZ: 0.08 },
  { name: 'middle', x: -0.045, z: -0.205, len1: 0.20, len2: 0.16, r: 0.038, spreadZ: 0.02 },
  { name: 'ring', x: 0.045, z: -0.195, len1: 0.185, len2: 0.145, r: 0.036, spreadZ: -0.04 },
  { name: 'pinky', x: 0.135, z: -0.17, len1: 0.145, len2: 0.12, r: 0.031, spreadZ: -0.11 },
] as const;

export function CadHandGuide({
  mode,
  visible,
  material,
  accentMaterial,
  onMode1PushFactor,
}: CadHandGuideProps) {
  const rootRef = useRef<THREE.Group>(null);
  const handPoseRef = useRef<THREE.Group>(null);
  const fingerRefs = useRef<FingerRefs[]>([
    { proximal: null, distal: null },
    { proximal: null, distal: null },
    { proximal: null, distal: null },
    { proximal: null, distal: null },
  ]);
  const thumbProxRef = useRef<THREE.Group>(null);
  const thumbDistRef = useRef<THREE.Group>(null);

  const cycleClockRef = useRef(0);
  const prevModeRef = useRef<OperatingMode>(mode);
  const lastPushRef = useRef(0);

  // Smooth procedural hand geometries
  const geos = useMemo(() => {
    // Sculpted palm profile
    const palmShape = new THREE.Shape();
    palmShape.moveTo(-0.15, -0.17);
    palmShape.quadraticCurveTo(0.0, -0.21, 0.15, -0.17);
    palmShape.quadraticCurveTo(0.19, -0.04, 0.175, 0.14);
    palmShape.quadraticCurveTo(0.0, 0.19, -0.175, 0.14);
    palmShape.quadraticCurveTo(-0.20, -0.02, -0.15, -0.17);

    const palm = new THREE.ExtrudeGeometry(palmShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.032,
      bevelThickness: 0.028,
      curveSegments: 24,
    });
    palm.center();
    palm.rotateX(-Math.PI / 2);

    const forearm = new THREE.CylinderGeometry(0.115, 0.135, 0.68, 24);
    forearm.rotateX(Math.PI / 2);

    const wrist = new THREE.SphereGeometry(0.118, 20, 16);
    const wristRing = new THREE.TorusGeometry(0.128, 0.014, 12, 32);
    const knuckle = new THREE.SphereGeometry(0.038, 16, 12);

    const phalanges = FINGER_SPECS.map((f) => ({
      prox: new THREE.CapsuleGeometry(f.r, f.len1 * 0.65, 8, 16),
      dist: new THREE.CapsuleGeometry(f.r * 0.88, f.len2 * 0.65, 8, 16),
    }));
    phalanges.forEach((p, idx) => {
      p.prox.rotateX(Math.PI / 2);
      p.prox.translate(0, 0, -FINGER_SPECS[idx].len1 * 0.5);
      p.dist.rotateX(Math.PI / 2);
      p.dist.translate(0, 0, -FINGER_SPECS[idx].len2 * 0.5);
    });

    const thumbProx = new THREE.CapsuleGeometry(0.04, 0.11, 8, 16);
    thumbProx.rotateX(Math.PI / 2);
    thumbProx.translate(0, 0, -0.08);

    const thumbDist = new THREE.CapsuleGeometry(0.035, 0.09, 8, 16);
    thumbDist.rotateX(Math.PI / 2);
    thumbDist.translate(0, 0, -0.07);

    return {
      palm,
      forearm,
      wrist,
      wristRing,
      knuckle,
      phalanges,
      thumbProx,
      thumbDist,
      dispose: () => {
        palm.dispose();
        forearm.dispose();
        wrist.dispose();
        wristRing.dispose();
        knuckle.dispose();
        phalanges.forEach((p) => {
          p.prox.dispose();
          p.dist.dispose();
        });
        thumbProx.dispose();
        thumbDist.dispose();
      },
    };
  }, []);

  useEffect(() => {
    return () => geos.dispose();
  }, [geos]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (prevModeRef.current !== mode) {
      prevModeRef.current = mode;
      cycleClockRef.current = 0;
    }
    cycleClockRef.current += dt;

    const t = cycleClockRef.current;
    const root = rootRef.current;
    const pose = handPoseRef.current;
    if (!root || !pose) return;

    root.visible = visible;
    if (!visible) {
      if (lastPushRef.current !== 0) {
        lastPushRef.current = 0;
        onMode1PushFactor(0);
      }
      return;
    }

    // Target pose parameters
    let targetX = 0.12;
    let targetY = -1.28;
    let targetZ = 0.45;
    let targetRotX = 0.05;
    let targetRotY = 0.0;
    let targetRotZ = 0.0;
    let curl = 0.35;
    let pushFactor = 0;

    if (mode === 'mode1') {
      // Mode 1: 5.2s looping 1-hand washing cycle
      // 0.0 - 1.2s: Step A (Lift to soap dish & rub emerald-teal soap bar, valve closed)
      // 1.2 - 1.65s: Descend cleanly in front of push plate & brass nozzle
      // 1.65 - 4.2s: Step B (Press fingers/hand firmly inward -Z onto push plate, opening stream onto palm)
      // 4.2 - 5.2s: Step C (Pull forward +Z, plate springs back & water shuts off immediately)
      const cycle = t % 5.2;

      if (cycle < 1.2) {
        // Step A: Soap pickup & circular rub above dish (palm down)
        const rubAngle = cycle * 8.0;
        targetX = 0.05 + Math.cos(rubAngle) * 0.11;
        targetY = 1.44 + Math.sin(cycle * Math.PI * 0.8) * 0.02;
        targetZ = 0.34 + Math.sin(rubAngle) * 0.07;
        targetRotX = -0.32;
        targetRotY = -0.15;
        targetRotZ = Math.PI;
        curl = 0.72;
        pushFactor = 0;
      } else if (cycle < 1.65) {
        // Transition down to approach posture in front of push plate
        const u = THREE.MathUtils.smoothstep((cycle - 1.2) / 0.45, 0, 1);
        targetX = THREE.MathUtils.lerp(0.05, 0.0, u);
        targetY = THREE.MathUtils.lerp(1.44, -1.16, u);
        targetZ = THREE.MathUtils.lerp(0.34, 0.28, u);
        targetRotX = THREE.MathUtils.lerp(-0.32, 0.05, u);
        targetRotY = 0.0;
        targetRotZ = THREE.MathUtils.lerp(Math.PI, 0.0, u);
        curl = THREE.MathUtils.lerp(0.72, 0.28, u);
        pushFactor = 0;
      } else if (cycle < 4.2) {
        // Step B: Press inward (-Z) so extended fingers deflect push plate (-0.34 -> -0.46)
        // while upward palm (z = +0.03..+0.06) catches laminar water stream under nozzle
        const enter = THREE.MathUtils.smoothstep((cycle - 1.65) / 0.3, 0, 1);
        const exit = 1 - THREE.MathUtils.smoothstep((cycle - 3.9) / 0.3, 0, 1);
        const press = Math.min(enter, exit);
        const rinseWiggle = Math.sin((cycle - 1.65) * 5.0) * 0.03 * press;

        targetX = rinseWiggle;
        targetY = -1.14 + press * 0.03;
        targetZ = THREE.MathUtils.lerp(0.28, 0.0, press);
        targetRotX = 0.06 * press;
        targetRotY = 0.0;
        targetRotZ = 0.0;
        curl = 0.26 + 0.06 * Math.sin(cycle * 6.5) * press;
        pushFactor = press;
      } else {
        // Step C: Pull forward (+Z), push plate springs back & water shuts off immediately
        targetX = 0.04;
        targetY = -1.18;
        targetZ = 0.38;
        targetRotX = 0.02;
        targetRotY = -0.06;
        targetRotZ = 0.0;
        curl = 0.34;
        pushFactor = 0;
      }
    } else if (mode === 'mode2') {
      // Mode 2: Continuous Flow (Paddle & side lever locked open at 1.0)
      // Cupped hand washes smoothly back and forth directly under the steady water stream (z = +0.06)
      const sway = Math.sin(t * 3.0);
      targetX = sway * 0.20;
      targetY = -1.16 + Math.cos(t * 6.0) * 0.025;
      targetZ = 0.24 + Math.sin(t * 2.0) * 0.03;
      targetRotX = 0.07;
      targetRotY = sway * 0.16;
      targetRotZ = sway * 0.20;
      curl = 0.72 + Math.sin(t * 6.5) * 0.14;
      pushFactor = 0;
    } else {
      // Idle ready hover forward of sink
      targetX = 0.28;
      targetY = -1.32 + Math.sin(t * 2.0) * 0.03;
      targetZ = 0.58;
      targetRotX = 0.05;
      targetRotY = -0.24;
      targetRotZ = 0.08;
      curl = 0.34;
      pushFactor = 0;
    }

    const dampK = 1 - Math.exp(-8.5 * dt);
    pose.position.x = THREE.MathUtils.lerp(pose.position.x, targetX, dampK);
    pose.position.y = THREE.MathUtils.lerp(pose.position.y, targetY, dampK);
    pose.position.z = THREE.MathUtils.lerp(pose.position.z, targetZ, dampK);

    pose.rotation.x = THREE.MathUtils.lerp(pose.rotation.x, targetRotX, dampK);
    pose.rotation.y = THREE.MathUtils.lerp(pose.rotation.y, targetRotY, dampK);
    pose.rotation.z = THREE.MathUtils.lerp(pose.rotation.z, targetRotZ, dampK);

    // Apply finger curl (curling upward +Y when palm faces up)
    for (let i = 0; i < fingerRefs.current.length; i++) {
      const f = fingerRefs.current[i];
      if (f.proximal) {
        f.proximal.rotation.x = THREE.MathUtils.lerp(
          f.proximal.rotation.x,
          curl * 0.65,
          dampK,
        );
      }
      if (f.distal) {
        f.distal.rotation.x = THREE.MathUtils.lerp(
          f.distal.rotation.x,
          curl * 0.85,
          dampK,
        );
      }
    }
    if (thumbProxRef.current) {
      thumbProxRef.current.rotation.x = THREE.MathUtils.lerp(
        thumbProxRef.current.rotation.x,
        curl * 0.45,
        dampK,
      );
    }
    if (thumbDistRef.current) {
      thumbDistRef.current.rotation.x = THREE.MathUtils.lerp(
        thumbDistRef.current.rotation.x,
        curl * 0.55,
        dampK,
      );
    }

    if (Math.abs(pushFactor - lastPushRef.current) > 0.005) {
      lastPushRef.current = pushFactor;
      onMode1PushFactor(pushFactor);
    }
  });

  return (
    <group ref={rootRef} visible={visible}>
      <group ref={handPoseRef} position={[0.28, -1.32, 0.56]}>
        {/* Sculpted Palm */}
        <mesh geometry={geos.palm} material={material} castShadow receiveShadow />

        {/* Wrist Joint, Cyan Telemetry Cuff Ring & Tapered Forearm */}
        <mesh geometry={geos.wrist} material={accentMaterial} position={[0, 0, 0.21]} castShadow />
        <mesh geometry={geos.wristRing} material={accentMaterial} position={[0, -0.01, 0.31]} />
        <mesh
          geometry={geos.forearm}
          material={material}
          position={[0, -0.02, 0.56]}
          castShadow
          receiveShadow
        />

        {/* 4 Articulated Fingers */}
        {FINGER_SPECS.map((f, idx) => (
          <group
            key={f.name}
            position={[f.x, 0, f.z]}
            rotation={[0, f.spreadZ, 0]}
          >
            <mesh geometry={geos.knuckle} material={accentMaterial} scale={0.92} />
            <group
              ref={(el) => {
                fingerRefs.current[idx].proximal = el;
              }}
            >
              <mesh geometry={geos.phalanges[idx].prox} material={material} castShadow />
              <group
                position={[0, 0, -f.len1]}
                ref={(el) => {
                  fingerRefs.current[idx].distal = el;
                }}
              >
                <mesh geometry={geos.knuckle} material={accentMaterial} scale={0.78} />
                <mesh geometry={geos.phalanges[idx].dist} material={material} castShadow />
              </group>
            </group>
          </group>
        ))}

        {/* Articulated Thumb */}
        <group position={[-0.20, 0.01, -0.02]} rotation={[0, 0.65, -0.15]}>
          <mesh geometry={geos.knuckle} material={accentMaterial} scale={1.0} />
          <group ref={thumbProxRef}>
            <mesh geometry={geos.thumbProx} material={material} castShadow />
            <group position={[0, 0, -0.16]} ref={thumbDistRef}>
              <mesh geometry={geos.knuckle} material={accentMaterial} scale={0.82} />
              <mesh geometry={geos.thumbDist} material={material} castShadow />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
