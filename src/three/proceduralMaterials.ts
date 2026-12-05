import * as THREE from 'three';

interface BrushedTextureSet {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  rubberRoughnessMap: THREE.CanvasTexture;
}

let cachedTextures: BrushedTextureSet | null = null;

function createBrushedTextures(): BrushedTextureSet {
  if (cachedTextures) return cachedTextures;

  const width = 512;
  const height = 512;

  // Anisotropic brushed metal roughness & bump maps
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  rCtx.fillStyle = '#a0a0a0';
  rCtx.fillRect(0, 0, width, height);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, width, height);

  // Deterministic pseudo-random generator for clean, repeatable grain
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < height; y++) {
    const bandShift = Math.sin(y * 0.09) * 14;
    const baseGray = Math.round(145 + bandShift + (rand() - 0.5) * 28);
    rCtx.fillStyle = `rgb(${baseGray},${baseGray},${baseGray})`;
    rCtx.fillRect(0, y, width, 1);

    const bGray = Math.round(128 + (rand() - 0.5) * 44);
    bCtx.fillStyle = `rgb(${bGray},${bGray},${bGray})`;
    bCtx.fillRect(0, y, width, 1);
  }

  // Fine horizontal anisotropic streaks
  for (let i = 0; i < 3200; i++) {
    const x = rand() * width;
    const y = Math.floor(rand() * height);
    const len = 30 + rand() * 190;
    const lumR = Math.round(90 + rand() * 140);
    const lumB = Math.round(80 + rand() * 100);

    rCtx.fillStyle = `rgba(${lumR},${lumR},${lumR},0.35)`;
    rCtx.fillRect(x, y, len, 1);
    if (x + len > width) {
      rCtx.fillRect(0, y, x + len - width, 1);
    }

    bCtx.fillStyle = `rgba(${lumB},${lumB},${lumB},0.3)`;
    bCtx.fillRect(x, y, len, 1);
    if (x + len > width) {
      bCtx.fillRect(0, y, x + len - width, 1);
    }
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.anisotropy = 8;
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = 8;
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.needsUpdate = true;

  // Micro-grain EPDM rubber roughness map
  const rubberCanvas = document.createElement('canvas');
  rubberCanvas.width = 256;
  rubberCanvas.height = 256;
  const rubCtx = rubberCanvas.getContext('2d')!;
  rubCtx.fillStyle = '#d4d4d4';
  rubCtx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 4500; i++) {
    const rx = Math.floor(rand() * 256);
    const ry = Math.floor(rand() * 256);
    const g = Math.round(180 + rand() * 70);
    rubCtx.fillStyle = `rgb(${g},${g},${g})`;
    rubCtx.fillRect(rx, ry, 2, 2);
  }

  const rubberRoughnessMap = new THREE.CanvasTexture(rubberCanvas);
  rubberRoughnessMap.wrapS = THREE.RepeatWrapping;
  rubberRoughnessMap.wrapT = THREE.RepeatWrapping;
  rubberRoughnessMap.repeat.set(3, 3);
  rubberRoughnessMap.colorSpace = THREE.NoColorSpace;
  rubberRoughnessMap.needsUpdate = true;

  cachedTextures = { roughnessMap, bumpMap, rubberRoughnessMap };
  return cachedTextures;
}

export interface MaterialBank {
  castStainless: THREE.MeshStandardMaterial;
  brushedStainless: THREE.MeshStandardMaterial;
  machinedStainless: THREE.MeshStandardMaterial;
  epdmRubber: THREE.MeshStandardMaterial;
  machinedBrass: THREE.MeshStandardMaterial;
  soapBar: THREE.MeshPhysicalMaterial;
  cadHand: THREE.MeshPhysicalMaterial;
  cadHandAccent: THREE.MeshStandardMaterial;
  waterStream: THREE.MeshPhysicalMaterial;
  marbleTileWall: THREE.MeshStandardMaterial;
  quartzCountertop: THREE.MeshStandardMaterial;
  sinkStainless: THREE.MeshStandardMaterial;
  waterUniforms: {
    uTime: { value: number };
    uFlow: { value: number };
  };
  dispose: () => void;
}

export function createMaterialBank(): MaterialBank {
  const { roughnessMap, bumpMap, rubberRoughnessMap } = createBrushedTextures();

  const castStainless = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cfd4d9'),
    metalness: 0.87,
    roughness: 0.28,
    roughnessMap,
    bumpMap,
    bumpScale: 0.008,
    envMapIntensity: 1.35,
  });

  const brushedStainless = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d6dade'),
    metalness: 0.88,
    roughness: 0.25,
    roughnessMap,
    bumpMap,
    bumpScale: 0.006,
    envMapIntensity: 1.45,
  });

  const machinedStainless = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#dde1e6'),
    metalness: 0.91,
    roughness: 0.2,
    roughnessMap,
    bumpMap,
    bumpScale: 0.003,
    envMapIntensity: 1.5,
  });

  const epdmRubber = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1a1c20'),
    metalness: 0.04,
    roughness: 0.85,
    roughnessMap: rubberRoughnessMap,
    envMapIntensity: 0.65,
  });

  const machinedBrass = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cca44b'),
    metalness: 0.86,
    roughness: 0.28,
    roughnessMap,
    bumpMap,
    bumpScale: 0.004,
    envMapIntensity: 1.4,
  });

  const soapBar = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f97316'),
    metalness: 0.0,
    roughness: 0.4,
    sheen: 0.45,
    sheenColor: new THREE.Color('#fb923c'),
    sheenRoughness: 0.35,
    clearcoat: 0.14,
    clearcoatRoughness: 0.34,
    envMapIntensity: 0.95,
  });

  // Procedural Dark Charcoal / Matte Graphite Porcelain Tile Backsplash
  const tileColorCanvas = document.createElement('canvas');
  tileColorCanvas.width = 512;
  tileColorCanvas.height = 512;
  const tcCtx = tileColorCanvas.getContext('2d')!;

  const tileBumpCanvas = document.createElement('canvas');
  tileBumpCanvas.width = 512;
  tileBumpCanvas.height = 512;
  const tbCtx = tileBumpCanvas.getContext('2d')!;

  // Dark recessed grout lines (#1a1e24)
  tcCtx.fillStyle = '#1a1e24';
  tcCtx.fillRect(0, 0, 512, 512);
  tbCtx.fillStyle = '#242424';
  tbCtx.fillRect(0, 0, 512, 512);

  let tSeed = 4242;
  const tRand = () => {
    tSeed = (tSeed * 16807) % 2147483647;
    return (tSeed - 1) / 2147483646;
  };

  const rows = 4;
  const cols = 2;
  const tileH = 512 / rows;
  const tileW = 512 / cols;
  const grout = 7;

  for (let r = 0; r < rows; r++) {
    const xOffset = r % 2 === 1 ? tileW * 0.5 : 0;
    for (let c = -1; c <= cols; c++) {
      const tx = c * tileW + xOffset + grout * 0.5;
      const ty = r * tileH + grout * 0.5;
      const tw = tileW - grout;
      const th = tileH - grout;

      // Subtle graphite porcelain variation (#262b33 to #323842)
      const v = tRand();
      const cr = Math.round(38 + v * 12);
      const cg = Math.round(43 + v * 13);
      const cb = Math.round(51 + v * 15);
      tcCtx.fillStyle = `rgb(${cr},${cg},${cb})`;
      tcCtx.fillRect(tx, ty, tw, th);

      tbCtx.fillStyle = '#dadada';
      tbCtx.fillRect(tx, ty, tw, th);

      // Subtle mineral slate striations clipped to tile
      tcCtx.save();
      tcCtx.beginPath();
      tcCtx.rect(tx, ty, tw, th);
      tcCtx.clip();
      for (let m = 0; m < 4; m++) {
        const streakLum = Math.round(48 + tRand() * 20);
        tcCtx.strokeStyle = `rgba(${streakLum},${streakLum + 5},${streakLum + 12}, ${0.14 + tRand() * 0.14})`;
        tcCtx.lineWidth = 1.0 + tRand() * 2.0;
        tcCtx.beginPath();
        let vx = tx + tRand() * tw;
        let vy = ty;
        tcCtx.moveTo(vx, vy);
        for (let s = 1; s <= 4; s++) {
          vx += (tRand() - 0.45) * 44;
          vy = ty + (s / 4) * th;
          tcCtx.lineTo(vx, vy);
        }
        tcCtx.stroke();
      }
      tcCtx.restore();
    }
  }

  const tileColorMap = new THREE.CanvasTexture(tileColorCanvas);
  tileColorMap.wrapS = THREE.RepeatWrapping;
  tileColorMap.wrapT = THREE.RepeatWrapping;
  tileColorMap.repeat.set(3.2, 2.2);
  tileColorMap.colorSpace = THREE.SRGBColorSpace;
  tileColorMap.anisotropy = 8;

  const tileBumpMap = new THREE.CanvasTexture(tileBumpCanvas);
  tileBumpMap.wrapS = THREE.RepeatWrapping;
  tileBumpMap.wrapT = THREE.RepeatWrapping;
  tileBumpMap.repeat.set(3.2, 2.2);
  tileBumpMap.colorSpace = THREE.NoColorSpace;
  tileBumpMap.anisotropy = 8;

  const marbleTileWall = new THREE.MeshStandardMaterial({
    map: tileColorMap,
    bumpMap: tileBumpMap,
    bumpScale: 0.016,
    roughness: 0.65,
    metalness: 0.1,
    envMapIntensity: 0.55,
  });

  // Procedural Dark Honed Quartz Countertop
  const quartzCanvas = document.createElement('canvas');
  quartzCanvas.width = 256;
  quartzCanvas.height = 256;
  const qCtx = quartzCanvas.getContext('2d')!;
  qCtx.fillStyle = '#20252e';
  qCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3600; i++) {
    const qx = tRand() * 256;
    const qy = tRand() * 256;
    const lum = Math.round(24 + tRand() * 34);
    qCtx.fillStyle = `rgba(${lum},${lum + 4},${lum + 10},0.45)`;
    qCtx.fillRect(qx, qy, 1.5 + tRand() * 2, 1.5 + tRand() * 2);
  }
  const quartzMap = new THREE.CanvasTexture(quartzCanvas);
  quartzMap.wrapS = THREE.RepeatWrapping;
  quartzMap.wrapT = THREE.RepeatWrapping;
  quartzMap.repeat.set(4, 3);
  quartzMap.colorSpace = THREE.SRGBColorSpace;
  quartzMap.anisotropy = 8;

  const quartzCountertop = new THREE.MeshStandardMaterial({
    map: quartzMap,
    roughness: 0.42,
    metalness: 0.08,
    envMapIntensity: 0.75,
  });

  const sinkStainless = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#97a1ae'),
    metalness: 0.84,
    roughness: 0.32,
    roughnessMap,
    bumpMap,
    bumpScale: 0.004,
    envMapIntensity: 1.05,
  });

  const cadHand = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e5d3c3'),
    metalness: 0.05,
    roughness: 0.55,
    clearcoat: 0.12,
    clearcoatRoughness: 0.45,
    transparent: true,
    opacity: 0.92,
    depthWrite: true,
    envMapIntensity: 0.95,
  });

  const cadHandAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#38bdf8'),
    emissive: new THREE.Color('#0284c7'),
    emissiveIntensity: 0.35,
    metalness: 0.25,
    roughness: 0.35,
    transparent: true,
    opacity: 0.94,
  });

  const waterUniforms = {
    uTime: { value: 0 },
    uFlow: { value: 0 },
  };

  const waterStream = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c7eeff'),
    metalness: 0.02,
    roughness: 0.06,
    ior: 1.333,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    envMapIntensity: 1.8,
  });

  waterStream.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = waterUniforms.uTime;
    shader.uniforms.uFlow = waterUniforms.uFlow;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      uniform float uFlow;
      varying vec2 vStreamUv;`,
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vStreamUv = uv;
      float ripple1 = sin(transformed.y * 16.0 + uTime * 28.0) * 0.012;
      float ripple2 = cos(transformed.y * 27.0 + uTime * 36.0 + atan(transformed.z, transformed.x) * 3.0) * 0.007;
      float taper = mix(1.0, 0.72, 1.0 - uv.y);
      transformed.x = transformed.x * taper + normal.x * (ripple1 + ripple2) * uFlow;
      transformed.z = transformed.z * taper + normal.z * (ripple1 + ripple2) * uFlow;`,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      uniform float uFlow;
      varying vec2 vStreamUv;`,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `#include <dithering_fragment>
      float streak = 0.5 + 0.5 * sin(vStreamUv.x * 38.0 + sin(vStreamUv.y * 12.0 + uTime * 22.0) * 2.0);
      float flowBand = 0.5 + 0.5 * sin(vStreamUv.y * 26.0 + uTime * 30.0);
      gl_FragColor.rgb += vec3(0.18, 0.28, 0.34) * streak * flowBand * uFlow;
      float edgeFade = smoothstep(0.0, 0.12, vStreamUv.y) * smoothstep(1.0, 0.92, vStreamUv.y);
      gl_FragColor.a *= mix(0.65, 1.0, edgeFade) * uFlow;`,
    );
  };

  return {
    castStainless,
    brushedStainless,
    machinedStainless,
    epdmRubber,
    machinedBrass,
    soapBar,
    cadHand,
    cadHandAccent,
    waterStream,
    marbleTileWall,
    quartzCountertop,
    sinkStainless,
    waterUniforms,
    dispose: () => {
      castStainless.dispose();
      brushedStainless.dispose();
      machinedStainless.dispose();
      epdmRubber.dispose();
      machinedBrass.dispose();
      soapBar.dispose();
      cadHand.dispose();
      cadHandAccent.dispose();
      waterStream.dispose();
      marbleTileWall.dispose();
      tileColorMap.dispose();
      tileBumpMap.dispose();
      quartzCountertop.dispose();
      quartzMap.dispose();
      sinkStainless.dispose();
    },
  };
}
