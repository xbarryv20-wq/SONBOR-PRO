import { MutableRefObject, useEffect, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import {
  RenderMode,
  SUB_ASSEMBLIES,
  SubAssemblyId,
} from '../data/assemblyData';
import { createAssemblyGeometries } from '../three/proceduralGeometries';
import { createMaterialBank } from '../three/proceduralMaterials';
import { CadHandGuide, OperatingMode } from './CadHandGuide';

interface FaucetAssemblyProps {
  explodeTarget: number;
  operatingMode: OperatingMode;
  showHandGuide: boolean;
  renderMode: RenderMode;
  selectedId: SubAssemblyId | null;
  hoveredId: SubAssemblyId | null;
  showCallouts: boolean;
  calloutButtonRefs: MutableRefObject<Record<SubAssemblyId, HTMLButtonElement | null>>;
  onSelectPart: (id: SubAssemblyId) => void;
  onHoverPart: (id: SubAssemblyId | null) => void;
  onLiveMetrics?: (actuation: number, explode: number) => void;
}

const HIGHLIGHT_COLOR = new THREE.Color('#0ea5e9');
const HOVER_COLOR = new THREE.Color('#0284c7');
const ZERO_COLOR = new THREE.Color('#000000');
const _projVec = new THREE.Vector3();

export function FaucetAssembly({
  explodeTarget,
  operatingMode,
  showHandGuide,
  renderMode,
  selectedId,
  hoveredId,
  showCallouts,
  calloutButtonRefs,
  onSelectPart,
  onHoverPart,
  onLiveMetrics,
}: FaucetAssemblyProps) {
  const geometries = useMemo(() => createAssemblyGeometries(), []);
  const baseBank = useMemo(() => createMaterialBank(), []);

  // Clone per-assembly materials sharing the cached textures for independent highlight & X-ray control
  const materials = useMemo(() => {
    return {
      body: baseBank.castStainless.clone(),
      soapDish: baseBank.brushedStainless.clone(),
      paddle: baseBank.brushedStainless.clone(),
      linkage: baseBank.machinedStainless.clone(),
      internalsSteel: baseBank.machinedStainless.clone(),
      internalsRubber: baseBank.epdmRubber.clone(),
      sideLever: baseBank.machinedStainless.clone(),
      brass: baseBank.machinedBrass.clone(),
      soapBar: baseBank.soapBar.clone(),
      cadHand: baseBank.cadHand,
      cadHandAccent: baseBank.cadHandAccent,
      water: baseBank.waterStream,
    };
  }, [baseBank]);

  useEffect(() => {
    return () => {
      geometries.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      baseBank.dispose();
    };
  }, [geometries, materials, baseBank]);

  // Animated group refs
  const soapDishRef = useRef<THREE.Group>(null);
  const paddleGroupRef = useRef<THREE.Group>(null);
  const paddlePivotRef = useRef<THREE.Group>(null);
  const linkageGroupRef = useRef<THREE.Group>(null);

  const oRingRef = useRef<THREE.Group>(null);
  const washerRef = useRef<THREE.Group>(null);
  const plungerRef = useRef<THREE.Group>(null);
  const springGroupRef = useRef<THREE.Group>(null);
  const hexCapRef = useRef<THREE.Group>(null);

  const sideLeverGroupRef = useRef<THREE.Group>(null);
  const sideLeverArmRef = useRef<THREE.Group>(null);
  const hexBoltThreadsRef = useRef<THREE.Mesh>(null);

  const outletNozzleRef = useRef<THREE.Group>(null);
  const waterStreamMeshRef = useRef<THREE.Mesh>(null);
  const floorRippleRef = useRef<THREE.Mesh>(null);

  // Dashed guide line refs
  const guideDishRef = useRef<THREE.Group>(null);
  const guideZRef = useRef<THREE.Group>(null);
  const guidePaddleRef = useRef<THREE.Group>(null);
  const guideLeverRef = useRef<THREE.Group>(null);
  const guideNozzleRef = useRef<THREE.Group>(null);

  // Smooth simulation scalars
  const mode1PushFactorRef = useRef(0);
  const simRef = useRef({
    explode: explodeTarget,
    paddleActuation: 0,
    leverLock: 0,
    valveActuation: 0,
    lastReportedActuation: -1,
    lastReportedExplode: -1,
  });

  // Update renderMode & highlight states declaratively
  useEffect(() => {
    const isWire = renderMode === 'wireframe';
    const isXray = renderMode === 'xray';

    const applyHighlight = (mat: THREE.MeshStandardMaterial, id: SubAssemblyId) => {
      if (selectedId === id) {
        mat.emissive.copy(HIGHLIGHT_COLOR);
        mat.emissiveIntensity = 0.28;
      } else if (hoveredId === id) {
        mat.emissive.copy(HOVER_COLOR);
        mat.emissiveIntensity = 0.14;
      } else {
        mat.emissive.copy(ZERO_COLOR);
        mat.emissiveIntensity = 0;
      }
      mat.wireframe = isWire;
    };

    applyHighlight(materials.body, 'body');
    applyHighlight(materials.soapDish, 'soap_dish');
    applyHighlight(materials.paddle, 'paddle_assembly');
    applyHighlight(materials.linkage, 'paddle_assembly');
    applyHighlight(materials.internalsSteel, 'valve_internals');
    applyHighlight(materials.internalsRubber, 'valve_internals');
    applyHighlight(materials.sideLever, 'side_lever');
    applyHighlight(materials.brass, 'outlet_nozzle');

    // X-ray cutaway: make outer cast body & soap dish translucent to reveal internal cartridge
    materials.body.transparent = isXray;
    materials.body.opacity = isXray ? 0.22 : 1.0;
    materials.body.depthWrite = !isXray;

    materials.soapDish.transparent = isXray;
    materials.soapDish.opacity = isXray ? 0.34 : 1.0;
    materials.soapDish.depthWrite = !isXray;

    materials.soapBar.transparent = isXray;
    materials.soapBar.opacity = isXray ? 0.34 : 1.0;
    materials.soapBar.depthWrite = !isXray;
    materials.soapBar.wireframe = isWire;

    materials.cadHand.wireframe = isWire;
    materials.cadHandAccent.wireframe = isWire;
    materials.water.wireframe = isWire;

    Object.values(materials).forEach((m) => {
      m.needsUpdate = true;
    });
  }, [renderMode, selectedId, hoveredId, materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const sim = simRef.current;

    // Smooth exponential / lerp interpolation
    const explodeAlpha = 1 - Math.exp(-9.0 * dt);
    const actAlpha = 1 - Math.exp(-14.0 * dt);

    sim.explode = THREE.MathUtils.lerp(sim.explode, explodeTarget, explodeAlpha);
    if (Math.abs(sim.explode - explodeTarget) < 0.0005) sim.explode = explodeTarget;

    const handActive = showHandGuide && explodeTarget <= 0.005;

    // Mode 1: 1-hand push paddle actuation (synced with 3D hand push phase when hand guide is ON)
    // Mode 2: Continuous flow locks both the side lever and push paddle in the depressed actuated state (1.0)
    const targetPaddle =
      operatingMode === 'mode2'
        ? 1
        : operatingMode === 'mode1'
          ? handActive
            ? mode1PushFactorRef.current
            : 1
          : 0;

    // Mode 2: Side lever continuous-flow lock detent
    const targetLeverLock = operatingMode === 'mode2' ? 1 : 0;

    sim.paddleActuation = THREE.MathUtils.lerp(sim.paddleActuation, targetPaddle, actAlpha);
    sim.leverLock = THREE.MathUtils.lerp(sim.leverLock, targetLeverLock, actAlpha);

    const targetValve = Math.max(sim.paddleActuation, sim.leverLock);
    sim.valveActuation = THREE.MathUtils.lerp(sim.valveActuation, targetValve, actAlpha);

    const e = sim.explode;
    const p = sim.paddleActuation;
    const l = sim.leverLock;
    const a = sim.valveActuation;

    // 02: Soap Dish (+1.65 along Y)
    if (soapDishRef.current) {
      soapDishRef.current.position.set(0, 0.86 + e * 1.65, 0.04);
    }

    // 03: Backplate Push Paddle Assembly (+1.25 along Z, -0.25 along Y) + 1-hand push kinematics
    if (paddleGroupRef.current) {
      paddleGroupRef.current.position.set(0, -e * 0.25, e * 1.25);
    }
    if (paddlePivotRef.current) {
      paddlePivotRef.current.position.set(0, -0.44, -0.34 - p * 0.08);
      paddlePivotRef.current.rotation.x = p * 0.19; // tilts backward (-Z) toward wall when pushed
    }
    if (linkageGroupRef.current) {
      linkageGroupRef.current.position.set(0, p * 0.045, -p * 0.06);
      linkageGroupRef.current.rotation.x = p * 0.13;
    }

    // 04: Coaxial Valve Internals (sequential separation along +Z + spring compression inside bore)
    if (oRingRef.current) {
      oRingRef.current.position.set(0, 0, -0.14 + e * 0.65);
    }
    if (washerRef.current) {
      washerRef.current.position.set(0, 0, -0.04 + e * 1.05);
    }
    if (plungerRef.current) {
      // Unseats forward (+Z) against the spring when actuated
      plungerRef.current.position.set(0, 0, e * 1.55 + a * 0.095);
    }
    if (springGroupRef.current) {
      // Strictly enclosed inside bore at z = 0.09..0.35 when e = 0; only visible when exploding or X-ray/Wireframe
      springGroupRef.current.visible = e > 0.005 || renderMode !== 'solid';
      springGroupRef.current.position.set(0, 0, 0.35 + e * 2.1);
      springGroupRef.current.scale.set(1, 1, 1 - a * 0.32);
    }
    if (hexCapRef.current) {
      hexCapRef.current.position.set(0, 0, e * 2.7);
    }

    // 05: Side Override Lever & Fasteners (+1.70 along X)
    // Pure single-axis rotation around the fixed M6 bolt axis (0.46, -0.08, 0.11)
    // Keeps original positive-X swing direction while staying cleanly in front of the push paddle
    // Neutral: 0.14 rad (~8.0°), Mode 1: +0.10 rad, Mode 2 detent: +0.34 rad (0.48 rad = ~27.5°)
    if (sideLeverGroupRef.current) {
      sideLeverGroupRef.current.position.set(e * 1.7, 0, 0);
    }
    if (sideLeverArmRef.current) {
      sideLeverArmRef.current.rotation.x = 0.14 + Math.max(p * 0.10, l * 0.34);
    }
    if (hexBoltThreadsRef.current) {
      hexBoltThreadsRef.current.visible = e > 0.005 || renderMode !== 'solid';
    }

    // 06: Outlet Nozzle (-0.90 along Y) & Dynamic Laminar Water Stream
    if (outletNozzleRef.current) {
      outletNozzleRef.current.position.set(0, -0.7 - e * 0.9, 0.06);
    }

    const flowIntensity = a * THREE.MathUtils.clamp(1 - e * 1.35, 0, 1);
    baseBank.waterUniforms.uTime.value = state.clock.elapsedTime;
    baseBank.waterUniforms.uFlow.value = flowIntensity;

    if (waterStreamMeshRef.current) {
      waterStreamMeshRef.current.visible = flowIntensity > 0.015;
      const radialScale = 0.35 + flowIntensity * 0.65;
      waterStreamMeshRef.current.scale.set(radialScale, flowIntensity, radialScale);
      waterStreamMeshRef.current.position.set(0, -0.13 - 0.86 * flowIntensity, 0);
    }

    if (floorRippleRef.current) {
      floorRippleRef.current.visible = flowIntensity > 0.05;
      const pulse = 0.85 + Math.sin(state.clock.elapsedTime * 14) * 0.12;
      floorRippleRef.current.scale.setScalar(pulse * flowIntensity);
      const mat = floorRippleRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = flowIntensity * 0.36;
    }

    // Update dashed CAD alignment lines visibility & dynamic span
    const showGuides = e > 0.02;
    if (guideDishRef.current) {
      guideDishRef.current.visible = showGuides;
      guideDishRef.current.scale.set(1, e, 1);
    }
    if (guideZRef.current) {
      guideZRef.current.visible = showGuides;
      guideZRef.current.scale.set(1, 1, e);
    }
    if (guidePaddleRef.current) {
      guidePaddleRef.current.visible = showGuides;
      guidePaddleRef.current.scale.set(1, e, e);
    }
    if (guideLeverRef.current) {
      guideLeverRef.current.visible = showGuides;
      guideLeverRef.current.scale.set(e, 1, 1);
    }
    if (guideNozzleRef.current) {
      guideNozzleRef.current.visible = showGuides;
      guideNozzleRef.current.scale.set(1, e, 1);
    }

    // Project 3D callout anchors to 2D screen coordinates on HUD DOM buttons
    const { camera, size } = state;
    for (const spec of SUB_ASSEMBLIES) {
      const btn = calloutButtonRefs.current[spec.id];
      if (!btn) continue;

      if (!showCallouts) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
        continue;
      }

      _projVec.set(
        spec.anchorAssembled[0] + spec.explodeOffset[0] * e,
        spec.anchorAssembled[1] + 0.25 + spec.explodeOffset[1] * e,
        spec.anchorAssembled[2] + spec.explodeOffset[2] * e,
      );
      _projVec.project(camera);

      const inFront = _projVec.z >= -1 && _projVec.z <= 1;
      if (!inFront) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
        continue;
      }

      const px = (_projVec.x * 0.5 + 0.5) * size.width;
      const py = (-_projVec.y * 0.5 + 0.5) * size.height;
      btn.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    }

    // Report telemetry throttled when changed meaningfully
    if (
      onLiveMetrics &&
      (Math.abs(a - sim.lastReportedActuation) > 0.02 ||
        Math.abs(e - sim.lastReportedExplode) > 0.02)
    ) {
      sim.lastReportedActuation = a;
      sim.lastReportedExplode = e;
      onLiveMetrics(a, e);
    }
  });

  const makeHandlers = (id: SubAssemblyId) => ({
    onClick: (ev: ThreeEvent<MouseEvent>) => {
      ev.stopPropagation();
      onSelectPart(id);
    },
    onPointerOver: (ev: ThreeEvent<PointerEvent>) => {
      ev.stopPropagation();
      document.body.style.cursor = 'pointer';
      onHoverPart(id);
    },
    onPointerOut: (ev: ThreeEvent<PointerEvent>) => {
      ev.stopPropagation();
      document.body.style.cursor = 'default';
      onHoverPart(null);
    },
  });

  const bodyHandlers = makeHandlers('body');
  const dishHandlers = makeHandlers('soap_dish');
  const paddleHandlers = makeHandlers('paddle_assembly');
  const internalsHandlers = makeHandlers('valve_internals');
  const leverHandlers = makeHandlers('side_lever');
  const nozzleHandlers = makeHandlers('outlet_nozzle');

  return (
    <group position={[0, 0.25, 0]}>
      {/* ===================================================================
          01. CAST MAIN VALVE HOUSING
         =================================================================== */}
      <group {...bodyHandlers}>
        <mesh geometry={geometries.valveChamber} material={materials.body} castShadow receiveShadow />
        <mesh geometry={geometries.curvedInletNeck} material={materials.body} castShadow receiveShadow />
        <mesh
          geometry={geometries.inletFlange}
          material={materials.body}
          position={[0, 0.58, -0.86]}
          castShadow
          receiveShadow
        />
        <mesh geometry={geometries.inletThreads} material={materials.body} castShadow />
        <mesh geometry={geometries.internalThreads} material={materials.body} />
        <mesh
          geometry={geometries.upperSupportArm}
          material={materials.body}
          position={[0, 0.74, -0.10]}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.dishMountBoss}
          material={materials.body}
          position={[0, 0.81, 0.04]}
          castShadow
        />
        <mesh
          geometry={geometries.bottomOutletBody}
          material={materials.body}
          position={[0, -0.32, 0.06]}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.outletThreads}
          material={materials.body}
          position={[0, 0, 0.06]}
          castShadow
        />
        {/* Side Pivot Ear Lug (+X) & Lower Mounting Ear Lugs */}
        <mesh
          geometry={geometries.earLug}
          material={materials.body}
          position={[0.34, -0.08, -0.06]}
          rotation={[0, Math.PI / 2, 0]}
          castShadow
        />
        <mesh
          geometry={geometries.earLug}
          material={materials.body}
          position={[0.25, -0.34, -0.18]}
          rotation={[0, 0.2, -0.25]}
          castShadow
        />
        <mesh
          geometry={geometries.earLug}
          material={materials.body}
          position={[-0.25, -0.34, -0.18]}
          rotation={[0, -0.2, 0.25]}
          castShadow
        />
      </group>

      {/* ===================================================================
          02. INTEGRATED FLAT-BASE BRUSHED STAINLESS SOAP DISH & BAR SOAP
         =================================================================== */}
      <group ref={soapDishRef} position={[0, 0.86, 0.04]} {...dishHandlers}>
        <mesh
          geometry={geometries.soapDishBowl}
          material={materials.soapDish}
          scale={[1.16, 1.0, 0.86]}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.soapDishUnderCollar}
          material={materials.soapDish}
          position={[0, -0.02, 0]}
          castShadow
        />
        {/* Front-left angled gravity overflow/drain spout (-X, -Y, +Z) */}
        <mesh
          geometry={geometries.drainSpout}
          material={materials.soapDish}
          position={[-0.64, 0.06, 0.28]}
          rotation={[0.38, 0, 0.42]}
          castShadow
          receiveShadow
        />
        {/* Smooth Oval Bar Soap resting completely flat on the dish floor */}
        <mesh
          geometry={geometries.soapBar}
          material={materials.soapBar}
          position={[0.04, 0.085, 0.02]}
          rotation={[0, 0.14, 0]}
          castShadow
          receiveShadow
        />
      </group>

      {/* ===================================================================
          03. SINGLE-HAND PUSH PADDLE PLATE (BEHIND NOZZLE) & LINKAGE ROD
         =================================================================== */}
      <group ref={paddleGroupRef} {...paddleHandlers}>
        {/* Hinged Backplate Push Paddle positioned directly behind brass nozzle */}
        <group ref={paddlePivotRef} position={[0, -0.44, -0.34]}>
          <mesh
            geometry={geometries.paddlePlate}
            material={materials.paddle}
            position={[0, -0.40, 0]}
            castShadow
            receiveShadow
          />
          {/* Central Phillips-Head Retaining Screw */}
          <group position={[0, -0.52, 0.032]}>
            <mesh geometry={geometries.screwHead} material={materials.linkage} castShadow />
            <mesh
              geometry={geometries.screwSlot}
              material={materials.internalsRubber}
              position={[0, 0, 0.012]}
            />
            <mesh
              geometry={geometries.screwSlot}
              material={materials.internalsRubber}
              position={[0, 0, 0.012]}
              rotation={[0, 0, Math.PI / 2]}
            />
          </group>
        </group>

        {/* Z-Bent Actuator Linkage Wire Rod & Pivot Sleeve */}
        <group ref={linkageGroupRef}>
          <mesh geometry={geometries.linkageRod} material={materials.linkage} castShadow />
          <mesh
            geometry={geometries.linkageSleeve}
            material={materials.linkage}
            position={[0.14, -0.44, -0.34]}
            castShadow
          />
        </group>
      </group>

      {/* ===================================================================
          04. COAXIAL SPRING-LOADED INTERNAL VALVE CARTRIDGE (5 COMPONENTS)
         =================================================================== */}
      <group {...internalsHandlers}>
        {/* 4.1 Matte-Black EPDM O-Ring */}
        <group ref={oRingRef} position={[0, 0, -0.14]}>
          <mesh geometry={geometries.oRing} material={materials.internalsRubber} castShadow />
        </group>

        {/* 4.2 Flat Matte-Black EPDM Sealing Washer */}
        <group ref={washerRef} position={[0, 0, -0.04]}>
          <mesh geometry={geometries.sealingWasher} material={materials.internalsRubber} castShadow />
        </group>

        {/* 4.3 CNC Machined Valve Plunger Stem with Central Sealing Collar */}
        <group ref={plungerRef} position={[0, 0, 0]}>
          <mesh
            geometry={geometries.plungerStem}
            material={materials.internalsSteel}
            castShadow
            receiveShadow
          />
        </group>

        {/* 4.4 Helical Compression Return Spring (6 active turns, enclosed inside chamber at e=0) */}
        <group ref={springGroupRef} position={[0, 0, 0.35]}>
          <mesh
            geometry={geometries.returnSpring}
            material={materials.internalsSteel}
            position={[0, 0, -0.26]}
          />
        </group>

        {/* 4.5 Large Hexagonal Front Stainless Steel Valve Cap */}
        <group ref={hexCapRef} position={[0, 0, 0]}>
          <mesh
            geometry={geometries.hexCapShank}
            material={materials.internalsSteel}
            position={[0, 0, 0.45]}
            castShadow
          />
          <mesh
            geometry={geometries.hexCapFlange}
            material={materials.internalsSteel}
            position={[0, 0, 0.53]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geometries.hexCapHead}
            material={materials.internalsSteel}
            position={[0, 0, 0.60]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geometries.hexCapBoss}
            material={materials.internalsSteel}
            position={[0, 0, 0.68]}
            castShadow
          />
        </group>
      </group>

      {/* ===================================================================
          05. SIDE OVERRIDE LEVER & MOUNTING FASTENERS (+X FLANK)
         =================================================================== */}
      <group ref={sideLeverGroupRef} {...leverHandlers}>
        <group position={[0.46, -0.08, 0.11]}>
          {/* Rotating Lever Arm Assembly centered strictly on the bolt hole (0, 0, 0) */}
          <group ref={sideLeverArmRef} rotation={[0.14, 0, 0]}>
            <mesh
              geometry={geometries.leverBar}
              material={materials.sideLever}
              castShadow
              receiveShadow
            />
            {/* T-Shaped Pivot / Thumb Boss rigidly attached to upper lever bar */}
            <mesh
              geometry={geometries.leverTBoss}
              material={materials.sideLever}
              position={[0.036, 0.35, 0]}
              castShadow
            />
          </group>

          {/* Stationary Coaxial M6 Hex Pivot Bolt & Dual Locknuts */}
          <mesh
            geometry={geometries.hexBoltHead}
            material={materials.sideLever}
            position={[0.125, 0, 0]}
            castShadow
          />
          <mesh
            geometry={geometries.hexBoltShaft}
            material={materials.sideLever}
            position={[-0.06, 0, 0]}
            castShadow
          />
          <mesh
            ref={hexBoltThreadsRef}
            geometry={geometries.hexBoltThreads}
            material={materials.sideLever}
            position={[0.0, 0, 0]}
            visible={false}
          />
          <mesh
            geometry={geometries.lockNut}
            material={materials.sideLever}
            position={[0.068, 0, 0]}
            castShadow
          />
          <mesh
            geometry={geometries.lockNut}
            material={materials.sideLever}
            position={[-0.105, 0, 0]}
            castShadow
          />
        </group>
      </group>

      {/* ===================================================================
          06. BOTTOM MACHINED BRASS DISCHARGE NOZZLE & WATER STREAM
         =================================================================== */}
      <group ref={outletNozzleRef} position={[0, -0.7, 0.06]} {...nozzleHandlers}>
        <mesh
          geometry={geometries.brassNozzleNeck}
          material={materials.brass}
          position={[0, 0.02, 0]}
          castShadow
        />
        <mesh
          geometry={geometries.brassNozzleHex}
          material={materials.brass}
          position={[0, -0.055, 0]}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.brassNozzleSkirt}
          material={materials.brass}
          position={[0, -0.13, 0]}
          castShadow
        />

        {/* Animated Laminar Water Column */}
        <mesh
          ref={waterStreamMeshRef}
          geometry={geometries.waterStream}
          material={materials.water}
          position={[0, -0.92, 0]}
          visible={false}
          renderOrder={10}
        />
      </group>

      {/* Sink Basin Strainer Impact Ripple Ring */}
      <mesh
        ref={floorRippleRef}
        position={[0, -2.51, 0.06]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
      >
        <ringGeometry args={[0.12, 0.24, 32]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.35} depthWrite={false} />
      </mesh>

      {/* ===================================================================
          DASHED CYAN CAD ALIGNMENT GUIDE LINES (EXPLODED VIEW)
         =================================================================== */}
      <group ref={guideDishRef} position={[0, 0.86, 0.04]} visible={false}>
        <Line
          points={[
            [0, 0, 0],
            [0, 1.65, 0],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.6}
        />
      </group>
      <group ref={guideZRef} position={[0, 0, 0]} visible={false}>
        <Line
          points={[
            [0, 0, 0],
            [0, 0, 2.7],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.65}
        />
      </group>
      <group ref={guidePaddleRef} position={[0, -0.44, -0.34]} visible={false}>
        <Line
          points={[
            [0, 0, 0],
            [0, -0.25, 1.25],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.6}
        />
      </group>
      <group ref={guideLeverRef} position={[0.46, -0.08, 0.11]} visible={false}>
        <Line
          points={[
            [0, 0, 0],
            [1.7, 0, 0],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.6}
        />
      </group>
      <group ref={guideNozzleRef} position={[0, -0.7, 0.06]} visible={false}>
        <Line
          points={[
            [0, 0, 0],
            [0, -0.9, 0],
          ]}
          color="#f59e0b"
          lineWidth={1}
          dashed
          dashSize={0.07}
          gapSize={0.05}
          transparent
          opacity={0.6}
        />
      </group>

      {/* ===================================================================
          TRANSLUCENT ARTICULATED 3D CAD HAND GUIDE (AUTO-HIDDEN WHEN EXPLODED)
         =================================================================== */}
      <CadHandGuide
        mode={operatingMode}
        visible={showHandGuide && explodeTarget <= 0.005}
        material={materials.cadHand}
        accentMaterial={materials.cadHandAccent}
        onMode1PushFactor={(factor) => {
          mode1PushFactorRef.current = factor;
        }}
      />
    </group>
  );
}
