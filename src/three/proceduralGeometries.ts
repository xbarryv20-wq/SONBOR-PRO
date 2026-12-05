import * as THREE from 'three';

function createHelixCurve(
  radius: number,
  length: number,
  turns: number,
  axis: 'x' | 'y' | 'z' = 'z',
  startOffset = 0,
  pointsPerTurn = 24,
): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  const total = Math.max(16, Math.round(turns * pointsPerTurn));
  for (let i = 0; i <= total; i++) {
    const t = i / total;
    const angle = t * turns * Math.PI * 2;
    const c = Math.cos(angle) * radius;
    const s = Math.sin(angle) * radius;
    const d = startOffset + t * length;
    if (axis === 'z') pts.push(new THREE.Vector3(c, s, d));
    else if (axis === 'y') pts.push(new THREE.Vector3(c, d, s));
    else pts.push(new THREE.Vector3(d, c, s));
  }
  return new THREE.CatmullRomCurve3(pts);
}

function createRoundedRectShape(
  width: number,
  height: number,
  radius: number,
  notchWidth = 0,
  notchDepth = 0,
): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const s = new THREE.Shape();

  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);

  if (notchWidth > 0 && notchDepth > 0) {
    const nw = notchWidth / 2;
    s.lineTo(nw, hh);
    s.lineTo(nw, hh - notchDepth);
    s.lineTo(-nw, hh - notchDepth);
    s.lineTo(-nw, hh);
  }

  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  return s;
}

function createHexNutGeometry(outerRadius: number, holeRadius: number, thickness: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * outerRadius;
    const y = Math.sin(a) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: outerRadius * 0.05,
    bevelThickness: thickness * 0.12,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

function createEarLugGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.16, -0.18);
  shape.lineTo(0.16, -0.18);
  shape.lineTo(0.16, 0.04);
  shape.absarc(0, 0.04, 0.16, 0, Math.PI, false);
  shape.lineTo(-0.16, -0.18);

  const hole = new THREE.Path();
  hole.absarc(0, 0.04, 0.065, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

export interface AssemblyGeometries {
  // 01: Cast Valve Body
  valveChamber: THREE.LatheGeometry;
  curvedInletNeck: THREE.TubeGeometry;
  inletFlange: THREE.LatheGeometry;
  inletThreads: THREE.TubeGeometry;
  internalThreads: THREE.TubeGeometry;
  upperSupportArm: THREE.ExtrudeGeometry;
  dishMountBoss: THREE.CylinderGeometry;
  bottomOutletBody: THREE.LatheGeometry;
  outletThreads: THREE.TubeGeometry;
  earLug: THREE.ExtrudeGeometry;

  // 02: Soap Dish
  soapDishBowl: THREE.LatheGeometry;
  soapDishUnderCollar: THREE.CylinderGeometry;
  drainSpout: THREE.LatheGeometry;
  soapBar: THREE.ExtrudeGeometry;

  // 03: Push Paddle & Linkage
  paddlePlate: THREE.ExtrudeGeometry;
  screwHead: THREE.CylinderGeometry;
  screwSlot: THREE.BoxGeometry;
  linkageRod: THREE.TubeGeometry;
  linkageSleeve: THREE.CylinderGeometry;

  // 04: Coaxial Valve Cartridge (5 parts)
  oRing: THREE.TorusGeometry;
  sealingWasher: THREE.ExtrudeGeometry;
  plungerStem: THREE.LatheGeometry;
  returnSpring: THREE.TubeGeometry;
  hexCapHead: THREE.CylinderGeometry;
  hexCapFlange: THREE.CylinderGeometry;
  hexCapBoss: THREE.CylinderGeometry;
  hexCapShank: THREE.CylinderGeometry;

  // 05: Side Override Lever & Fasteners
  leverBar: THREE.ExtrudeGeometry;
  leverTBoss: THREE.ExtrudeGeometry;
  hexBoltHead: THREE.CylinderGeometry;
  hexBoltShaft: THREE.CylinderGeometry;
  hexBoltThreads: THREE.TubeGeometry;
  lockNut: THREE.ExtrudeGeometry;

  // 06: Brass Nozzle & Water Stream
  brassNozzleHex: THREE.CylinderGeometry;
  brassNozzleSkirt: THREE.CylinderGeometry;
  brassNozzleNeck: THREE.CylinderGeometry;
  waterStream: THREE.CylinderGeometry;

  dispose: () => void;
}

export function createAssemblyGeometries(): AssemblyGeometries {
  // 1. Cast Valve Body: Horizontal Chamber (Lathe around Y, rotated X +90deg to align with Z)
  const chamberPts = [
    new THREE.Vector2(0.0, -0.36),
    new THREE.Vector2(0.28, -0.35),
    new THREE.Vector2(0.35, -0.25),
    new THREE.Vector2(0.35, 0.44),
    new THREE.Vector2(0.37, 0.47),
    new THREE.Vector2(0.37, 0.52),
    new THREE.Vector2(0.24, 0.52),
    new THREE.Vector2(0.24, -0.18),
    new THREE.Vector2(0.14, -0.24),
    new THREE.Vector2(0.0, -0.24),
  ];
  const valveChamber = new THREE.LatheGeometry(chamberPts, 48);
  valveChamber.rotateX(Math.PI / 2);

  // Curved 90-degree rear wall-supply inlet neck
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, -0.12),
    new THREE.Vector3(0, 0.36, -0.22),
    new THREE.Vector3(0, 0.54, -0.52),
    new THREE.Vector3(0, 0.58, -0.88),
  ]);
  const curvedInletNeck = new THREE.TubeGeometry(neckCurve, 40, 0.215, 32, false);

  // Inlet wall flange & male G 1/2" pipe threads
  const flangePts = [
    new THREE.Vector2(0.15, 0.0),
    new THREE.Vector2(0.27, 0.0),
    new THREE.Vector2(0.27, 0.07),
    new THREE.Vector2(0.23, 0.09),
    new THREE.Vector2(0.22, 0.40),
    new THREE.Vector2(0.15, 0.40),
    new THREE.Vector2(0.15, 0.0),
  ];
  const inletFlange = new THREE.LatheGeometry(flangePts, 40);
  inletFlange.rotateX(-Math.PI / 2);

  const inletThreads = new THREE.TubeGeometry(
    createHelixCurve(0.222, 0.3, 6.5, 'z', -1.25, 22),
    140,
    0.017,
    8,
    false,
  );

  // Internal female threads inside central front chamber bore
  const internalThreads = new THREE.TubeGeometry(
    createHelixCurve(0.234, 0.19, 4.0, 'z', 0.30, 20),
    84,
    0.012,
    8,
    false,
  );

  // Upper flat support arm extending forward over the neck
  const armShape = createRoundedRectShape(0.22, 1.06, 0.09);
  const upperSupportArm = new THREE.ExtrudeGeometry(armShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 20,
  });
  upperSupportArm.rotateX(Math.PI / 2);
  upperSupportArm.center();

  const dishMountBoss = new THREE.CylinderGeometry(0.16, 0.19, 0.12, 32);

  // Bottom vertical -Y water outlet port
  const outletPts = [
    new THREE.Vector2(0.10, 0.0),
    new THREE.Vector2(0.18, 0.0),
    new THREE.Vector2(0.18, -0.38),
    new THREE.Vector2(0.10, -0.38),
    new THREE.Vector2(0.10, 0.0),
  ];
  const bottomOutletBody = new THREE.LatheGeometry(outletPts, 36);

  const outletThreads = new THREE.TubeGeometry(
    createHelixCurve(0.182, 0.19, 4.5, 'y', -0.68, 20),
    90,
    0.013,
    8,
    false,
  );

  const earLug = createEarLugGeometry();

  // 2. Integrated Flat-Bottom Brushed Stainless Soap Dish
  // Engineered with completely flat interior floor (r: 0 -> 0.72 at y = 0.085)
  const dishPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.60, 0.0),
    new THREE.Vector2(0.84, 0.05),
    new THREE.Vector2(1.03, 0.18),
    new THREE.Vector2(1.11, 0.34),
    new THREE.Vector2(1.14, 0.375),
    new THREE.Vector2(1.10, 0.39),
    new THREE.Vector2(1.05, 0.36),
    new THREE.Vector2(0.95, 0.21),
    new THREE.Vector2(0.76, 0.095),
    new THREE.Vector2(0.70, 0.085),
    new THREE.Vector2(0.0, 0.085),
  ];
  const soapDishBowl = new THREE.LatheGeometry(dishPts, 64);

  const soapDishUnderCollar = new THREE.CylinderGeometry(0.24, 0.21, 0.08, 32);

  // Angled gravity drain spout (hollow cylinder with chamfered lip)
  const spoutPts = [
    new THREE.Vector2(0.058, 0.0),
    new THREE.Vector2(0.092, 0.0),
    new THREE.Vector2(0.088, -0.34),
    new THREE.Vector2(0.075, -0.36),
    new THREE.Vector2(0.058, -0.36),
    new THREE.Vector2(0.058, 0.0),
  ];
  const drainSpout = new THREE.LatheGeometry(spoutPts, 32);

  // Smooth rounded oval bar of soap with flat resting base
  const soapShape = new THREE.Shape();
  soapShape.absellipse(0, 0, 0.38, 0.24, 0, Math.PI * 2, false, 0);
  const soapBar = new THREE.ExtrudeGeometry(soapShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 36,
  });
  soapBar.center();
  soapBar.rotateX(-Math.PI / 2);
  soapBar.computeBoundingBox();
  if (soapBar.boundingBox) {
    soapBar.translate(0, -soapBar.boundingBox.min.y, 0);
  }

  // 3. Single-Hand Push Paddle Plate & Bent Actuator Linkage Rod
  const paddleShape = createRoundedRectShape(1.30, 1.04, 0.08, 0.24, 0.12);
  const pivotHole = new THREE.Path();
  pivotHole.absarc(0, 0.28, 0.052, 0, Math.PI * 2, true);
  paddleShape.holes.push(pivotHole);

  const paddlePlate = new THREE.ExtrudeGeometry(paddleShape, {
    depth: 0.044,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 24,
  });
  paddlePlate.center();

  const screwHead = new THREE.CylinderGeometry(0.048, 0.052, 0.032, 24);
  screwHead.rotateX(Math.PI / 2);
  const screwSlot = new THREE.BoxGeometry(0.056, 0.012, 0.02);

  // Z-shaped bent stainless actuator linkage wire rod connecting backplate paddle to side lever
  const linkageCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.04, -0.44, -0.34),
    new THREE.Vector3(0.30, -0.44, -0.30),
    new THREE.Vector3(0.42, -0.40, -0.18),
    new THREE.Vector3(0.43, -0.22, -0.04),
    new THREE.Vector3(0.43, -0.08, 0.05),
    new THREE.Vector3(0.42, 0.22, 0.08),
    new THREE.Vector3(0.28, 0.28, 0.04),
  ]);
  const linkageRod = new THREE.TubeGeometry(linkageCurve, 72, 0.032, 16, false);

  const linkageSleeve = new THREE.CylinderGeometry(0.052, 0.052, 0.26, 20);
  linkageSleeve.rotateZ(Math.PI / 2);

  // 4. Coaxial Spring-Loaded Internal Valve Cartridge (5 parts)
  const oRing = new THREE.TorusGeometry(0.142, 0.030, 20, 48);

  const washerShape = new THREE.Shape();
  washerShape.absarc(0, 0, 0.212, 0, Math.PI * 2, false);
  const washerHole = new THREE.Path();
  washerHole.absarc(0, 0, 0.082, 0, Math.PI * 2, true);
  washerShape.holes.push(washerHole);
  const sealingWasher = new THREE.ExtrudeGeometry(washerShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    curveSegments: 36,
  });
  sealingWasher.center();

  // Machined stainless plunger stem with central sealing collar disc (strictly enclosed inside bore)
  const plungerPts = [
    new THREE.Vector2(0.0, -0.16),
    new THREE.Vector2(0.052, -0.16),
    new THREE.Vector2(0.056, 0.0),
    new THREE.Vector2(0.182, 0.01),
    new THREE.Vector2(0.182, 0.065),
    new THREE.Vector2(0.074, 0.075),
    new THREE.Vector2(0.068, 0.19),
    new THREE.Vector2(0.048, 0.21),
    new THREE.Vector2(0.046, 0.29),
    new THREE.Vector2(0.0, 0.29),
  ];
  const plungerStem = new THREE.LatheGeometry(plungerPts, 40);
  plungerStem.rotateX(Math.PI / 2);

  // Helical compression return spring (6 turns, coaxial Z, strictly inside chamber bore z: 0.08..0.34)
  const returnSpring = new THREE.TubeGeometry(
    createHelixCurve(0.132, 0.26, 6.0, 'z', 0.0, 24),
    150,
    0.019,
    12,
    false,
  );

  // Large hexagonal front valve cap
  const hexCapHead = new THREE.CylinderGeometry(0.39, 0.39, 0.13, 6);
  hexCapHead.rotateX(Math.PI / 2);

  const hexCapFlange = new THREE.CylinderGeometry(0.415, 0.415, 0.048, 48);
  hexCapFlange.rotateX(Math.PI / 2);

  const hexCapBoss = new THREE.CylinderGeometry(0.11, 0.115, 0.065, 32);
  hexCapBoss.rotateX(Math.PI / 2);

  const hexCapShank = new THREE.CylinderGeometry(0.228, 0.228, 0.12, 32);
  hexCapShank.rotateX(Math.PI / 2);

  // 5. Side Override Lever & Fasteners (hole strictly centered at local 0,0,0 for true bolt-axis pivot)
  const leverW = 0.19;
  const leverH = 1.24;
  const leverR = 0.095;
  const leverYOffset = -0.10; // shifts bar slightly downward so bolt hole sits at (0, 0)
  const leverShape = new THREE.Shape();
  const lhw = leverW / 2;
  const lBottom = leverYOffset - leverH / 2;
  const lTop = leverYOffset + leverH / 2;

  leverShape.moveTo(-lhw + leverR, lBottom);
  leverShape.lineTo(lhw - leverR, lBottom);
  leverShape.quadraticCurveTo(lhw, lBottom, lhw, lBottom + leverR);
  leverShape.lineTo(lhw, lTop - leverR);
  leverShape.quadraticCurveTo(lhw, lTop, lhw - leverR, lTop);
  leverShape.lineTo(-lhw + leverR, lTop);
  leverShape.quadraticCurveTo(-lhw, lTop, -lhw, lTop - leverR);
  leverShape.lineTo(-lhw, lBottom + leverR);
  leverShape.quadraticCurveTo(-lhw, lBottom, -lhw + leverR, lBottom);

  const leverHole = new THREE.Path();
  leverHole.absarc(0, 0, 0.056, 0, Math.PI * 2, true);
  leverShape.holes.push(leverHole);

  const leverBar = new THREE.ExtrudeGeometry(leverShape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.009,
    bevelThickness: 0.009,
    curveSegments: 24,
  });
  leverBar.translate(0, 0, -0.0275);
  leverBar.rotateY(Math.PI / 2);

  // T-shaped pivot thumb boss (protrudes cleanly along +X from outer face of leverBar)
  const tShape = new THREE.Shape();
  tShape.moveTo(-0.042, -0.02);
  tShape.lineTo(0.042, -0.02);
  tShape.lineTo(0.042, 0.065);
  tShape.lineTo(0.13, 0.065);
  tShape.lineTo(0.13, 0.145);
  tShape.lineTo(-0.13, 0.145);
  tShape.lineTo(-0.13, 0.065);
  tShape.lineTo(-0.042, 0.065);
  tShape.closePath();

  const leverTBoss = new THREE.ExtrudeGeometry(tShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    curveSegments: 16,
  });
  leverTBoss.translate(0, 0, -0.04);
  leverTBoss.rotateZ(-Math.PI / 2);

  // Long M6 hex pivot bolt (oriented along X, cleanly spanning lever to side ear lug)
  const hexBoltHead = new THREE.CylinderGeometry(0.105, 0.105, 0.075, 6);
  hexBoltHead.rotateZ(Math.PI / 2);

  const hexBoltShaft = new THREE.CylinderGeometry(0.048, 0.048, 0.36, 20);
  hexBoltShaft.rotateZ(Math.PI / 2);

  const hexBoltThreads = new THREE.TubeGeometry(
    createHelixCurve(0.050, 0.22, 5.5, 'x', -0.24, 16),
    90,
    0.008,
    6,
    false,
  );

  const lockNut = createHexNutGeometry(0.105, 0.052, 0.068);
  lockNut.rotateY(Math.PI / 2);

  // 6. Bottom Machined Brass Discharge Nozzle & Laminar Water Stream
  const brassNozzleHex = new THREE.CylinderGeometry(0.215, 0.215, 0.13, 6);
  const brassNozzleSkirt = new THREE.CylinderGeometry(0.17, 0.155, 0.055, 32);
  const brassNozzleNeck = new THREE.CylinderGeometry(0.185, 0.185, 0.045, 32);

  const waterStream = new THREE.CylinderGeometry(0.088, 0.056, 1.72, 28, 36, false);

  return {
    valveChamber,
    curvedInletNeck,
    inletFlange,
    inletThreads,
    internalThreads,
    upperSupportArm,
    dishMountBoss,
    bottomOutletBody,
    outletThreads,
    earLug,
    soapDishBowl,
    soapDishUnderCollar,
    drainSpout,
    soapBar,
    paddlePlate,
    screwHead,
    screwSlot,
    linkageRod,
    linkageSleeve,
    oRing,
    sealingWasher,
    plungerStem,
    returnSpring,
    hexCapHead,
    hexCapFlange,
    hexCapBoss,
    hexCapShank,
    leverBar,
    leverTBoss,
    hexBoltHead,
    hexBoltShaft,
    hexBoltThreads,
    lockNut,
    brassNozzleHex,
    brassNozzleSkirt,
    brassNozzleNeck,
    waterStream,
    dispose: () => {
      valveChamber.dispose();
      curvedInletNeck.dispose();
      inletFlange.dispose();
      inletThreads.dispose();
      internalThreads.dispose();
      upperSupportArm.dispose();
      dishMountBoss.dispose();
      bottomOutletBody.dispose();
      outletThreads.dispose();
      earLug.dispose();
      soapDishBowl.dispose();
      soapDishUnderCollar.dispose();
      drainSpout.dispose();
      soapBar.dispose();
      paddlePlate.dispose();
      screwHead.dispose();
      screwSlot.dispose();
      linkageRod.dispose();
      linkageSleeve.dispose();
      oRing.dispose();
      sealingWasher.dispose();
      plungerStem.dispose();
      returnSpring.dispose();
      hexCapHead.dispose();
      hexCapFlange.dispose();
      hexCapBoss.dispose();
      hexCapShank.dispose();
      leverBar.dispose();
      leverTBoss.dispose();
      hexBoltHead.dispose();
      hexBoltShaft.dispose();
      hexBoltThreads.dispose();
      lockNut.dispose();
      brassNozzleHex.dispose();
      brassNozzleSkirt.dispose();
      brassNozzleNeck.dispose();
      waterStream.dispose();
    },
  };
}
