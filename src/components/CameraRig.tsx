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
  onUserInteract: () => void;
  isSoftwareGl: boolean;
}

const _goalPos = new THREE.Vector3();
const _goalTarget = new THREE.Vector3();

export function CameraRig({
  cameraGoal,
  autoTour,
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

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const dt = Math.min(delta, 0.05);

    if (activeTransitionRef.current) {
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
