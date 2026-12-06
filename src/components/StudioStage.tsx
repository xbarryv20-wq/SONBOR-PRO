import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { createMaterialBank } from '../three/proceduralMaterials';

interface StudioStageProps {
  isSoftwareGl: boolean;
  theme?: 'dark' | 'light';
}

function createRoundedRectPath(
  cx: number,
  cy: number,
  width: number,
  height: number,
  radius: number,
  clockwise = false,
): THREE.Path {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const p = new THREE.Path();

  if (!clockwise) {
    p.moveTo(cx - hw + r, cy - hh);
    p.lineTo(cx + hw - r, cy - hh);
    p.quadraticCurveTo(cx + hw, cy - hh, cx + hw, cy - hh + r);
    p.lineTo(cx + hw, cy + hh - r);
    p.quadraticCurveTo(cx + hw, cy + hh, cx + hw - r, cy + hh);
    p.lineTo(cx - hw + r, cy + hh);
    p.quadraticCurveTo(cx - hw, cy + hh, cx - hw, cy + hh - r);
    p.lineTo(cx - hw, cy - hh + r);
    p.quadraticCurveTo(cx - hw, cy - hh, cx - hw + r, cy - hh);
  } else {
    p.moveTo(cx - hw + r, cy - hh);
    p.quadraticCurveTo(cx - hw, cy - hh, cx - hw, cy - hh + r);
    p.lineTo(cx - hw, cy + hh - r);
    p.quadraticCurveTo(cx - hw, cy + hh, cx - hw + r, cy + hh);
    p.lineTo(cx + hw - r, cy + hh);
    p.quadraticCurveTo(cx + hw, cy + hh, cx + hw, cy + hh - r);
    p.lineTo(cx + hw, cy - hh + r);
    p.quadraticCurveTo(cx + hw, cy - hh, cx + hw - r, cy - hh);
    p.lineTo(cx - hw + r, cy - hh);
  }
  return p;
}

export function StudioStage({ isSoftwareGl, theme = 'dark' }: StudioStageProps) {
  const { gl, scene } = useThree();

  useEffect(() => {
    RectAreaLightUniformsLib.init();
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  const kitchenAssets = useMemo(() => {
    const bank = createMaterialBank();

    // 1. Quartz Countertop Slab with Rounded Sink Cutout (top surface at y = 0 local)
    // Countertop spans X: [-3.2, +3.2], Z: [-0.90, +2.30] -> centered at (0, 0.70) in shape space before rotateX(-PI/2)
    // In shape XY before rotateX(-PI/2): shape X -> world X, shape Y -> world -Z!
    // So world Z = +0.18 maps to shape Y = -0.18!
    // Countertop world Z [-0.90 .. +2.30] maps to shape Y [-2.30 .. +0.90], center Y = -0.70
    const counterShape = new THREE.Shape();
    counterShape.moveTo(-3.2, -2.3);
    counterShape.lineTo(3.2, -2.3);
    counterShape.lineTo(3.2, 0.9);
    counterShape.lineTo(-3.2, 0.9);
    counterShape.closePath();

    // Sink cutout centered at world X = -0.14, world Z = +0.18 -> shape (-0.14, -0.18)
    const sinkHole = createRoundedRectPath(-0.14, -0.18, 2.66, 1.66, 0.16, true);
    counterShape.holes.push(sinkHole);

    const countertopGeo = new THREE.ExtrudeGeometry(counterShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.012,
      bevelThickness: 0.012,
      curveSegments: 24,
    });
    countertopGeo.rotateX(-Math.PI / 2);

    // Normalize UVs on countertop so quartz pattern scales cleanly
    const uvAttr = countertopGeo.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setXY(i, uvAttr.getX(i) * 0.25, uvAttr.getY(i) * 0.25);
    }
    uvAttr.needsUpdate = true;

    // 2. Undermount Brushed Stainless Sink Basin Walls (hollow ring extruded downward 0.73)
    const basinOuter = new THREE.Shape();
    const outerPath = createRoundedRectPath(-0.14, -0.18, 2.78, 1.78, 0.19, false);
    basinOuter.curves = outerPath.curves;
    const innerCut = createRoundedRectPath(-0.14, -0.18, 2.62, 1.62, 0.15, true);
    basinOuter.holes.push(innerCut);

    const basinWallsGeo = new THREE.ExtrudeGeometry(basinOuter, {
      depth: 0.74,
      bevelEnabled: false,
      curveSegments: 24,
    });
    basinWallsGeo.rotateX(-Math.PI / 2);
    basinWallsGeo.translate(0, -0.74, 0);

    // Sink Basin Floor Plate
    const basinFloorShape = new THREE.Shape();
    const floorPath = createRoundedRectPath(-0.14, -0.18, 2.70, 1.70, 0.16, false);
    basinFloorShape.curves = floorPath.curves;
    const basinFloorGeo = new THREE.ExtrudeGeometry(basinFloorShape, {
      depth: 0.04,
      bevelEnabled: false,
      curveSegments: 24,
    });
    basinFloorGeo.rotateX(-Math.PI / 2);
    basinFloorGeo.translate(0, -0.04, 0);

    // Stainless Basket Strainer Drain Rim
    const strainerPts = [
      new THREE.Vector2(0.08, 0.0),
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.20, 0.015),
      new THREE.Vector2(0.16, 0.02),
      new THREE.Vector2(0.14, -0.02),
      new THREE.Vector2(0.08, -0.02),
    ];
    const strainerRimGeo = new THREE.LatheGeometry(strainerPts, 36);

    // Wall Escutcheon Rosette Collar where G 1/2" pipe meets marble backsplash
    const escutcheonPts = [
      new THREE.Vector2(0.21, 0.0),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.35, 0.025),
      new THREE.Vector2(0.27, 0.055),
      new THREE.Vector2(0.21, 0.055),
    ];
    const escutcheonGeo = new THREE.LatheGeometry(escutcheonPts, 36);
    escutcheonGeo.rotateX(Math.PI / 2);

    // Dark Architectural Trim Material
    const trimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#13171f'),
      roughness: 0.72,
      metalness: 0.25,
    });

    const drainDarkMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#090b0f'),
      roughness: 0.88,
      metalness: 0.1,
    });

    return {
      bank,
      countertopGeo,
      basinWallsGeo,
      basinFloorGeo,
      strainerRimGeo,
      escutcheonGeo,
      trimMat,
      drainDarkMat,
      dispose: () => {
        countertopGeo.dispose();
        basinWallsGeo.dispose();
        basinFloorGeo.dispose();
        strainerRimGeo.dispose();
        escutcheonGeo.dispose();
        trimMat.dispose();
        drainDarkMat.dispose();
        bank.dispose();
      },
    };
  }, []);

  useEffect(() => {
    return () => kitchenAssets.dispose();
  }, [kitchenAssets]);

  const stageBgColor = theme === 'light' ? '#eef3f8' : '#0b0d10';

  return (
    <>
      <color attach="background" args={[stageBgColor]} />
      <fog attach="fog" args={[stageBgColor, 11, 26]} />

      {/* Balanced 3-Point Studio & Kitchen Architectural Lighting */}
      <directionalLight
        position={[4.2, 6.2, 4.8]}
        intensity={theme === 'light' ? 2.25 : 2.05}
        color="#fff7ed"
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-3.8}
        shadow-camera-right={3.8}
        shadow-camera-top={3.8}
        shadow-camera-bottom={-3.8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      {/* Cool Sky / Ground Fill */}
      <hemisphereLight
        args={[
          theme === 'light' ? '#ffffff' : '#b8d4ff',
          theme === 'light' ? '#cbd5e1' : '#161b24',
          theme === 'light' ? 1.15 : 0.85,
        ]}
      />

      {/* Rim Light to separate brushed stainless edges */}
      <directionalLight position={[-4.0, 3.6, 2.2]} intensity={1.15} color="#93c5fd" />

      {/* Overhead & Front Softboxes (skipped on software WebGL) */}
      {!isSoftwareGl && (
        <>
          <rectAreaLight
            position={[0, 4.6, 1.5]}
            rotation={[-Math.PI / 2.2, 0, 0]}
            width={5.5}
            height={2.6}
            intensity={2.8}
            color="#f8fafc"
          />
          <rectAreaLight
            position={[-3.6, 1.6, 2.8]}
            rotation={[0, Math.PI / 3, 0]}
            width={2.6}
            height={3.4}
            intensity={1.7}
            color="#e0f2fe"
          />
        </>
      )}

      {/* Subtle Grounding Contact Shadow inside Sink Basin */}
      {!isSoftwareGl && (
        <ContactShadows
          position={[0, -2.26, 0.15]}
          opacity={0.42}
          scale={5.5}
          blur={2.4}
          far={3.5}
          resolution={512}
          color="#020408"
        />
      )}

      {/* ===================================================================
          REALISTIC KITCHEN BACKSPLASH WALL (-Z PLANE)
         =================================================================== */}
      <group position={[0, 0.64, -0.99]}>
        {/* Tiled Calacatta Marble Backsplash Face */}
        <mesh
          position={[0, 0, 0.01]}
          material={kitchenAssets.bank.marbleTileWall}
          receiveShadow
        >
          <boxGeometry args={[6.4, 4.4, 0.16]} />
        </mesh>
        {/* Dark Anodized Architectural Edge Frame / Backing */}
        <mesh position={[0, 0, -0.08]} material={kitchenAssets.trimMat}>
          <boxGeometry args={[6.46, 4.46, 0.04]} />
        </mesh>
      </group>

      {/* Wall-Supply Brushed Stainless Escutcheon Rosette at Pipe Entry (0, 0.83, -0.90) */}
      <mesh
        geometry={kitchenAssets.escutcheonGeo}
        material={kitchenAssets.bank.brushedStainless}
        position={[0, 0.83, -0.905]}
        castShadow
        receiveShadow
      />

      {/* ===================================================================
          DARK HONED QUARTZ COUNTERTOP & UNDERMOUNT STAINLESS SINK BASIN
         =================================================================== */}
      {/* Countertop Deck (top surface y = -1.55) */}
      <mesh
        geometry={kitchenAssets.countertopGeo}
        material={kitchenAssets.bank.quartzCountertop}
        position={[0, -1.69, 0]}
        receiveShadow
        castShadow
      />

      {/* Undermount Stainless Sink Basin */}
      <group position={[0, -1.55, 0]}>
        <mesh
          geometry={kitchenAssets.basinWallsGeo}
          material={kitchenAssets.bank.sinkStainless}
          receiveShadow
        />
        <mesh
          geometry={kitchenAssets.basinFloorGeo}
          material={kitchenAssets.bank.sinkStainless}
          position={[0, -0.73, 0]}
          receiveShadow
        />

        {/* Stainless Basket Strainer Drain aligned directly under Brass Nozzle (0, y, +0.06) */}
        <group position={[0, -0.728, 0.06]}>
          <mesh
            geometry={kitchenAssets.strainerRimGeo}
            material={kitchenAssets.bank.brushedStainless}
            receiveShadow
          />
          {/* Dark Drain Throat */}
          <mesh position={[0, -0.01, 0]} material={kitchenAssets.drainDarkMat}>
            <cylinderGeometry args={[0.145, 0.145, 0.02, 28]} />
          </mesh>
          {/* Strainer Cross Spokes */}
          <mesh position={[0, 0.004, 0]} material={kitchenAssets.bank.brushedStainless}>
            <boxGeometry args={[0.26, 0.008, 0.024]} />
          </mesh>
          <mesh position={[0, 0.004, 0]} material={kitchenAssets.bank.brushedStainless}>
            <boxGeometry args={[0.024, 0.008, 0.26]} />
          </mesh>
          <mesh position={[0, 0.006, 0]} material={kitchenAssets.bank.brushedStainless}>
            <cylinderGeometry args={[0.045, 0.045, 0.012, 20]} />
          </mesh>
        </group>
      </group>

      {/* Subtle Dark Architectural Cabinet Apron Framing Below Countertop */}
      <group position={[0, -2.18, 0.66]}>
        {/* Left & Right Cabinet Side Cheeks flanking the sink */}
        <mesh position={[-2.35, 0, 0]} material={kitchenAssets.trimMat}>
          <boxGeometry args={[1.7, 1.0, 2.95]} />
        </mesh>
        <mesh position={[2.22, 0, 0]} material={kitchenAssets.trimMat}>
          <boxGeometry args={[1.95, 1.0, 2.95]} />
        </mesh>
        {/* Front & Rear Cabinet Apron Panels cleanly framing sink walls */}
        <mesh position={[-0.14, 0, 0.96]} material={kitchenAssets.trimMat}>
          <boxGeometry args={[2.9, 1.0, 1.08]} />
        </mesh>
        <mesh position={[-0.14, 0, -1.46]} material={kitchenAssets.trimMat}>
          <boxGeometry args={[2.9, 1.0, 0.22]} />
        </mesh>
      </group>
    </>
  );
}
