import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

export interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  nonce: number;
  isAutoTourStop?: boolean;
  userTriggeredStep?: boolean;
}

interface CameraRigProps {
  cameraGoal: CameraGoal | null;
  autoTour: boolean;
  autoTourPaused?: boolean;
  ambientIntroOrbit?: boolean;
  cinematicOrbit?: boolean;
  onUserInteract: () => void;
  onTourCooldownChange?: (isYielding: boolean) => void;
  isSoftwareGl: boolean;
}

const MIN_DISTANCE = 1.35;
const MAX_DISTANCE = 9.5;
const TOUR_COOLDOWN_MS = 3000;

const _goalPos = new THREE.Vector3();
const _goalTarget = new THREE.Vector3();
const _rawPos = new THREE.Vector3();
const _offsetDir = new THREE.Vector3();

export function CameraRig({
  cameraGoal,
  autoTour,
  autoTourPaused = false,
  ambientIntroOrbit = false,
  cinematicOrbit = false,
  onUserInteract,
  onTourCooldownChange,
  isSoftwareGl,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, gl } = useThree();
  const activeTransitionRef = useRef(false);
  const isAutoTourTransitionRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3(3.25, 1.85, 3.65));
  const goalTargetRef = useRef(new THREE.Vector3(0.05, -0.05, 0.1));

  // Auto-Tour non-locking coexistence state
  const isPointerActiveRef = useRef(false);
  const isOrbitInteractingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const hasUserAdjustedCameraRef = useRef(false);
  const userZoomRadiusRef = useRef<number | null>(null);
  const pendingTourGoalRef = useRef<CameraGoal | null>(null);
  const lastReportedCooldownRef = useRef(false);
  const onUserInteractRef = useRef(onUserInteract);
  const onTourCooldownChangeRef = useRef(onTourCooldownChange);

  useEffect(() => {
    onUserInteractRef.current = onUserInteract;
  }, [onUserInteract]);

  useEffect(() => {
    onTourCooldownChangeRef.current = onTourCooldownChange;
  }, [onTourCooldownChange]);

  const applyGoalWithPreservedZoom = (goal: CameraGoal) => {
    goalTargetRef.current.set(...goal.target);
    _rawPos.set(...goal.position);

    if (goal.isAutoTourStop && userZoomRadiusRef.current !== null) {
      _offsetDir.copy(_rawPos).sub(goalTargetRef.current);
      const len = _offsetDir.length();
      if (len > 0.001) {
        const preservedRadius = THREE.MathUtils.clamp(
          userZoomRadiusRef.current,
          MIN_DISTANCE,
          MAX_DISTANCE,
        );
        _offsetDir.divideScalar(len).multiplyScalar(preservedRadius);
        goalPosRef.current.copy(goalTargetRef.current).add(_offsetDir);
      } else {
        goalPosRef.current.copy(_rawPos);
      }
    } else {
      goalPosRef.current.copy(_rawPos);
    }
    isAutoTourTransitionRef.current = Boolean(goal.isAutoTourStop);
    activeTransitionRef.current = true;
  };

  // Reset preserved zoom & cooldown when Auto Tour is turned off
  useEffect(() => {
    if (!autoTour) {
      isPointerActiveRef.current = false;
      isOrbitInteractingRef.current = false;
      pauseUntilRef.current = 0;
      hasUserAdjustedCameraRef.current = false;
      userZoomRadiusRef.current = null;
      pendingTourGoalRef.current = null;
      if (lastReportedCooldownRef.current) {
        lastReportedCooldownRef.current = false;
        onTourCooldownChangeRef.current?.(false);
      }
    }
  }, [autoTour]);

  // Listen passively to wheel, pointer, and touch interactions on the canvas so zoom/drag never fights Auto Tour
  useEffect(() => {
    const domElement = gl.domElement;
    if (!domElement) return;

    const recordUserInteraction = (activePointer: boolean) => {
      activeTransitionRef.current = false;
      pendingTourGoalRef.current = null;
      hasUserAdjustedCameraRef.current = true;
      if (activePointer) {
        isPointerActiveRef.current = true;
      }
      pauseUntilRef.current = performance.now() + TOUR_COOLDOWN_MS;
      onUserInteractRef.current();
    };

    const handleWheel = () => {
      recordUserInteraction(false);
    };

    const handlePointerDown = () => {
      recordUserInteraction(true);
    };

    const handleTouchStart = () => {
      recordUserInteraction(true);
    };

    const handlePointerOrTouchEnd = (event: Event) => {
      if ('touches' in event && (event as TouchEvent).touches.length > 0) {
        pauseUntilRef.current = performance.now() + TOUR_COOLDOWN_MS;
        return;
      }
      if (isPointerActiveRef.current) {
        isPointerActiveRef.current = false;
        pauseUntilRef.current = performance.now() + TOUR_COOLDOWN_MS;
      }
    };

    domElement.addEventListener('wheel', handleWheel, { passive: true });
    domElement.addEventListener('pointerdown', handlePointerDown, { passive: true });
    domElement.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('pointerup', handlePointerOrTouchEnd, { passive: true });
    window.addEventListener('pointercancel', handlePointerOrTouchEnd, { passive: true });
    window.addEventListener('touchend', handlePointerOrTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handlePointerOrTouchEnd, { passive: true });

    return () => {
      domElement.removeEventListener('wheel', handleWheel);
      domElement.removeEventListener('pointerdown', handlePointerDown);
      domElement.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('pointerup', handlePointerOrTouchEnd);
      window.removeEventListener('pointercancel', handlePointerOrTouchEnd);
      window.removeEventListener('touchend', handlePointerOrTouchEnd);
      window.removeEventListener('touchcancel', handlePointerOrTouchEnd);
    };
  }, [gl]);

  useEffect(() => {
    if (!cameraGoal) return;

    if (cameraGoal.isAutoTourStop) {
      if (cameraGoal.userTriggeredStep) {
        pauseUntilRef.current = 0;
        isPointerActiveRef.current = false;
        isOrbitInteractingRef.current = false;
        pendingTourGoalRef.current = null;
        if (lastReportedCooldownRef.current) {
          lastReportedCooldownRef.current = false;
          onTourCooldownChangeRef.current?.(false);
        }
        applyGoalWithPreservedZoom(cameraGoal);
        return;
      }

      const now = performance.now();
      const isPaused =
        isPointerActiveRef.current ||
        isOrbitInteractingRef.current ||
        now < pauseUntilRef.current;

      if (isPaused) {
        pendingTourGoalRef.current = cameraGoal;
        return;
      }

      pendingTourGoalRef.current = null;
      applyGoalWithPreservedZoom(cameraGoal);
      return;
    }

    // Explicit preset / part selection / START animation
    pendingTourGoalRef.current = null;
    userZoomRadiusRef.current = null;
    hasUserAdjustedCameraRef.current = false;
    pauseUntilRef.current = 0;
    if (lastReportedCooldownRef.current) {
      lastReportedCooldownRef.current = false;
      onTourCooldownChangeRef.current?.(false);
    }
    applyGoalWithPreservedZoom(cameraGoal);
  }, [cameraGoal]);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const dt = Math.min(delta, 0.05);
    const now = performance.now();
    const isUserInteracting = isPointerActiveRef.current || isOrbitInteractingRef.current;
    const isCooldownPaused =
      autoTour && (isUserInteracting || now < pauseUntilRef.current);

    if (lastReportedCooldownRef.current !== isCooldownPaused) {
      lastReportedCooldownRef.current = isCooldownPaused;
      onTourCooldownChangeRef.current?.(isCooldownPaused);
    }

    if (
      autoTour &&
      (isUserInteracting || now < pauseUntilRef.current || hasUserAdjustedCameraRef.current) &&
      !activeTransitionRef.current
    ) {
      userZoomRadiusRef.current = THREE.MathUtils.clamp(
        camera.position.distanceTo(controls.target),
        MIN_DISTANCE,
        MAX_DISTANCE,
      );
    }

    if (autoTour && !isCooldownPaused && pendingTourGoalRef.current) {
      const queuedGoal = pendingTourGoalRef.current;
      pendingTourGoalRef.current = null;
      applyGoalWithPreservedZoom(queuedGoal);
    }

    if (ambientIntroOrbit) {
      controls.autoRotate = false;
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
      controls.autoRotate = false;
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
    } else if (activeTransitionRef.current && !isCooldownPaused) {
      controls.autoRotate = false;
      const k = isAutoTourTransitionRef.current ? 2.75 : 5.5;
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
    } else {
      controls.autoRotate =
        autoTour &&
        !autoTourPaused &&
        !isSoftwareGl &&
        !isCooldownPaused &&
        !activeTransitionRef.current;
      controls.autoRotateSpeed = 1.15;
    }

    controls.update();
  });

  const handleStart = () => {
    activeTransitionRef.current = false;
    pendingTourGoalRef.current = null;
    isOrbitInteractingRef.current = true;
    hasUserAdjustedCameraRef.current = true;
    pauseUntilRef.current = performance.now() + TOUR_COOLDOWN_MS;
    onUserInteract();
  };

  const handleEnd = () => {
    isOrbitInteractingRef.current = false;
    pauseUntilRef.current = performance.now() + TOUR_COOLDOWN_MS;
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableZoom={true}
      enableRotate={true}
      enablePan={true}
      enableDamping={true}
      dampingFactor={0.07}
      rotateSpeed={0.85}
      zoomSpeed={0.9}
      panSpeed={0.8}
      minDistance={MIN_DISTANCE}
      maxDistance={MAX_DISTANCE}
      minAzimuthAngle={-Math.PI * 0.54}
      maxAzimuthAngle={Math.PI * 0.54}
      maxPolarAngle={Math.PI * 0.85}
      autoRotateSpeed={1.35}
      onStart={handleStart}
      onEnd={handleEnd}
    />
  );
}
