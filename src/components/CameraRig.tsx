import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

export interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  nonce: number;
}

interface CameraRigProps {
  cameraGoal: CameraGoal | null;
  autoTour: boolean;
  ambientIntroOrbit?: boolean;
  cinematicOrbit?: boolean;
  onUserInteract: () => void;
  isSoftwareGl: boolean;
}

const _goalPos = new THREE.Vector3();
const _goalTarget = new THREE.Vector3();

export function CameraRig({
  cameraGoal,
  autoTour,
  ambientIntroOrbit = false,
  cinematicOrbit = false,
  onUserInteract,
  isSoftwareGl,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const activeTransitionRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3(3.25, 1.85, 3.65));
  const goalTargetRef = useRef(new THREE.Vector3(0.05, -0.05, 0.1));

  useEffect(() => {
    if (!cameraGoal) return;
    goalPosRef.current.set(...cameraGoal.position);
    goalTargetRef.current.set(...cameraGoal.target);
    activeTransitionRef.current = true;
  }, [cameraGoal]);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const dt = Math.min(delta, 0.05);

    if (ambientIntroOrbit) {
      const t = state.clock.elapsedTime;
      const baseAngle = Math.atan2(3.25, 3.65);
      const radius = Math.hypot(3.25, 3.65);
      const angle = baseAngle + Math.sin(t * 0.32) * 0.34;
      _goalPos.set(
        Math.sin(angle) * radius,
        1.85 + Math.sin(t * 0.45) * 0.16,
        Math.cos(angle) * radius,
      );
      _goalTarget.set(0.05, -0.05, 0.1);
      const alpha = 1 - Math.exp(-3.5 * dt);
      camera.position.lerp(_goalPos, alpha);
      controls.target.lerp(_goalTarget, alpha);
    } else if (cinematicOrbit) {
      const t = state.clock.elapsedTime;
      const gx = goalPosRef.current.x;
      const gy = goalPosRef.current.y;
      const gz = goalPosRef.current.z;
      const tx = goalTargetRef.current.x;
      const ty = goalTargetRef.current.y;
      const tz = goalTargetRef.current.z;

      const relX = gx - tx;
      const relZ = gz - tz;
      const baseAngle = Math.atan2(relX, relZ);
      const radius = Math.hypot(relX, relZ);
      const sweepAngle = THREE.MathUtils.clamp(
        baseAngle + Math.sin(t * 0.48) * 0.42,
        -Math.PI * 0.44,
        Math.PI * 0.44,
      );

      _goalPos.set(
        tx + Math.sin(sweepAngle) * radius,
        gy + Math.sin(t * 0.62) * 0.16,
        Math.max(1.35, tz + Math.cos(sweepAngle) * radius),
      );
      _goalTarget.set(tx, ty + Math.cos(t * 0.5) * 0.03, tz);

      const alpha = 1 - Math.exp(-2.8 * dt);
      camera.position.lerp(_goalPos, alpha);
      controls.target.lerp(_goalTarget, alpha);
    } else if (activeTransitionRef.current) {
      const k = 5.5;
      const alpha = 1 - Math.exp(-k * dt);
      _goalPos.copy(goalPosRef.current);
      _goalTarget.copy(goalTargetRef.current);

      camera.position.lerp(_goalPos, alpha);
      controls.target.lerp(_goalTarget, alpha);

      if (
        camera.position.distanceTo(_goalPos) < 0.015 &&
        controls.target.distanceTo(_goalTarget) < 0.015
      ) {
        camera.position.copy(_goalPos);
        controls.target.copy(_goalTarget);
        activeTransitionRef.current = false;
      }
    }

    controls.update();
  });

  const handleStart = () => {
    activeTransitionRef.current = false;
    onUserInteract();
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!isSoftwareGl}
      dampingFactor={0.07}
      rotateSpeed={0.85}
      zoomSpeed={0.9}
      panSpeed={0.8}
      minDistance={1.7}
      maxDistance={9.5}
      minAzimuthAngle={-Math.PI * 0.54}
      maxAzimuthAngle={Math.PI * 0.54}
      maxPolarAngle={Math.PI * 0.85}
      autoRotate={autoTour && !isSoftwareGl}
      autoRotateSpeed={1.35}
      onStart={handleStart}
    />
  );
}
