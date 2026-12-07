export type SubAssemblyId =
  | 'body'
  | 'soap_dish'
  | 'paddle_assembly'
  | 'valve_internals'
  | 'side_lever'
  | 'outlet_nozzle';

export type RenderMode = 'solid' | 'xray' | 'wireframe';

export type CameraPresetKey = 'iso' | 'front' | 'side' | 'top';

export interface SubAssemblySpec {
  id: SubAssemblyId;
  calloutNumber: string;
  partId: string;
  name: string;
  shortLabel: string;
  materialGrade: string;
  finish: string;
  dimensions: string;
  componentCount: number;
  subComponents: string[];
  engineeringFunction: string;
  highlights: string[];
  /** Callout anchor position in assembled local coordinates */
  anchorAssembled: [number, number, number];
  /** Offset added at 100% exploded teardown */
  explodeOffset: [number, number, number];
  /** Camera focus point & position when inspecting this part */
  focusTargetOffset: [number, number, number];
  focusCameraOffset: [number, number, number];
}

export const SUB_ASSEMBLIES: SubAssemblySpec[] = [
  {
    id: 'body',
    calloutNumber: '01',
    partId: 'CF8M-BODY-001',
    name: 'Cast Main Valve Housing',
    shortLabel: 'Valve Body',
    materialGrade: 'AISI 304 / CF8 Investment Cast Stainless',
    finish: 'Micro-Bead Satin Cast + Machined Bore',
    dimensions: '112 × 68 × 94 mm · G 1/2" BSP Inlet',
    componentCount: 1,
    subComponents: [
      '90° Rear Wall-Supply Neck (G 1/2" Male Thread)',
      'Coaxial Central Valve Chamber (Internal Female Thread)',
      'Upper Cantilever Soap Dish Support Arm',
      'Dual Side Mounting Ear Lugs & Vertical -Y Outlet',
    ],
    engineeringFunction:
      'Forms the central hydraulic manifold routing pressurized wall supply water through a 90° elbow into the horizontal spring-loaded valve chamber, discharging vertically downward only when the plunger unseats.',
    highlights: [
      'Precision-machined front seating rim maintains axial concentricity for the valve cartridge.',
      'Integrated upper cantilever arm supports soap dish loads without straining pipe threads.',
    ],
    anchorAssembled: [-0.28, 0.34, -0.36],
    explodeOffset: [0, 0, 0],
    focusTargetOffset: [0, 0.1, -0.2],
    focusCameraOffset: [-2.4, 1.3, 2.5],
  },
  {
    id: 'soap_dish',
    calloutNumber: '02',
    partId: 'SD304-FLAT-002',
    name: 'Flat-Base Soap Dish & Gravity Drain',
    shortLabel: 'Soap Dish',
    materialGrade: 'AISI 304 Deep-Drawn Stainless Steel',
    finish: 'Anisotropic Brushed Satin (Ra 0.4 µm)',
    dimensions: '132 × 98 × 28 mm · Ø11 mm Drain Spout',
    componentCount: 1,
    subComponents: [
      'Oval Shallow Rim Bowl with Rolled Lip',
      'Completely Flat Anti-Rock Interior Floor',
      'Front-Left Angled Gravity Runoff Spout (-X, -Y, +Z)',
      'Seated Oval Bar Soap (Flat Contact Demonstration)',
    ],
    engineeringFunction:
      'Mounts directly atop the upper valve arm to save wall space while keeping bar soap dry and stationary on a completely flat interior floor. Excess moisture drains via the angled front-left spout clear of the valve linkage.',
    highlights: [
      'Zero-rock flat interior floor prevents wet bar soap from sliding or tipping.',
      '25° pitched cylindrical drain spout channels runoff directly into the basin.',
    ],
    anchorAssembled: [0.65, 1.16, 0.08],
    explodeOffset: [0, 1.65, 0],
    focusTargetOffset: [-0.05, 0.95, 0.1],
    focusCameraOffset: [2.1, 2.0, 2.4],
  },
  {
    id: 'paddle_assembly',
    calloutNumber: '03',
    partId: 'ACT-PDL-003',
    name: 'Single-Hand Push Paddle & Linkage',
    shortLabel: 'Push Paddle',
    materialGrade: 'AISI 304 Stamped Plate & Spring-Tempered Rod',
    finish: 'Linear Brushed Satin + Electropolished Wire',
    dimensions: '76 × 64 × 3.0 mm Plate · Ø4.2 mm Z-Rod',
    componentCount: 3,
    subComponents: [
      'Rounded Rectangular Push Plate with Clearance Notch',
      'M4 Phillips-Head Retaining Screw & Countersunk Pivot',
      'Z-Bent Actuator Linkage Rod with Pivot Sleeve',
    ],
    engineeringFunction:
      'Enables hygienic, effortless one-handed water activation using the wrist, palm, or back of the hand. Pressing the paddle pivots the Z-bent linkage rod, transferring axial force to unseat the internal valve plunger.',
    highlights: [
      'Hands-free back-of-hand actuation eliminates cross-contamination and cuts idle flow.',
      'Instant mechanical spring return shuts off water immediately when hand pressure releases.',
    ],
    anchorAssembled: [-0.42, -0.84, -0.34],
    explodeOffset: [0, -0.25, 1.25],
    focusTargetOffset: [0.0, -0.75, -0.25],
    focusCameraOffset: [2.1, -0.35, 2.5],
  },
  {
    id: 'valve_internals',
    calloutNumber: '04',
    partId: 'CRT-AXL-004',
    name: 'Coaxial Spring-Loaded Valve Cartridge',
    shortLabel: 'Valve Cartridge',
    materialGrade: 'AISI 304 Machined Steel & Peroxide-Cured EPDM',
    finish: 'CNC Turned Mirror Seat / Matte 70-Shore EPDM',
    dimensions: 'Ø24 × 56 mm Stacked Coaxial Assembly',
    componentCount: 5,
    subComponents: [
      'EPDM Rubber O-Ring (Inner Bore Seal)',
      'Flat EPDM Rubber Sealing Washer',
      'CNC Plunger Stem with Central Sealing Collar',
      '6-Turn Helical Compression Return Spring',
      'Hexagonal Front Valve Cap with Machined End Boss',
    ],
    engineeringFunction:
      'Self-closing coaxial cartridge seals positively against water supply pressure (3.0 bar). Under actuation, the helical return spring (k = 18.5 N/mm) compresses as the plunger collar lifts off the EPDM washer to meter a calibrated 4.2 L/min flow.',
    highlights: [
      'Hydraulic line pressure assists the spring to guarantee drip-free positive shutoff.',
      'Tool-serviceable front hex cap allows complete cartridge inspection in under 60 seconds.',
    ],
    anchorAssembled: [0.0, 0.08, 0.56],
    explodeOffset: [0, 0, 1.6],
    focusTargetOffset: [0, 0, 0.3],
    focusCameraOffset: [2.2, 0.7, 2.6],
  },
  {
    id: 'side_lever',
    calloutNumber: '05',
    partId: 'OVR-LVR-005',
    name: 'Side Override Lever & Fasteners',
    shortLabel: 'Side Lever',
    materialGrade: 'AISI 304 Forged Bar & Grade A4-80 Fasteners',
    finish: 'Tumbled Satin + Precision Cut Threads',
    dimensions: '84 × 11 × 4 mm Lever · M6×38 Hex Bolt',
    componentCount: 2,
    subComponents: [
      'Side Override Lever Bar with T-Shaped Pivot Boss',
      'M6 Threaded Hex Bolt & Dual Hexagonal Locknuts',
    ],
    engineeringFunction:
      'Couples the Z-bent paddle linkage to the side actuation cam on the +X flank of the valve body, providing mechanical leverage amplification and optional continuous-flow override locking.',
    highlights: [
      'Dual M6 hex locknuts prevent vibration loosening across 250,000+ actuation cycles.',
      'T-shaped pivot boss maintains positive engagement with the linkage sleeve.',
    ],
    anchorAssembled: [0.56, -0.20, 0.12],
    explodeOffset: [1.7, 0, 0],
    focusTargetOffset: [0.42, -0.15, -0.05],
    focusCameraOffset: [2.6, 0.6, 1.9],
  },
  {
    id: 'outlet_nozzle',
    calloutNumber: '06',
    partId: 'BRS-NZL-006',
    name: 'Machined Brass Discharge Nozzle',
    shortLabel: 'Brass Nozzle',
    materialGrade: 'C36000 Free-Machining Brass',
    finish: 'Natural CNC Turned Hex Brass',
    dimensions: '19 mm Hex Across Flats × 14 mm Height',
    componentCount: 1,
    subComponents: [
      'Hexagonal Machined Brass Discharge Tip & Aerator Bore',
    ],
    engineeringFunction:
      'Threads onto the bottom -Y port to condition discharge flow into a splash-free, aerated laminar column at 4.2 L/min, reducing water consumption by ~65% compared to standard 12 L/min open taps.',
    highlights: [
      'Laminar flow straightener eliminates basin splatter at 2.4–3.0 bar dynamic pressure.',
      'Hexagonal wrench flats allow rapid descaling and flow-restrictor maintenance.',
    ],
    anchorAssembled: [0.0, -0.78, 0.14],
    explodeOffset: [0, -0.9, 0],
    focusTargetOffset: [0, -0.78, 0.08],
    focusCameraOffset: [1.8, -0.6, 2.2],
  },
];

export interface CameraPresetConfig {
  key: CameraPresetKey;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<CameraPresetKey, CameraPresetConfig> = {
  iso: {
    key: 'iso',
    label: 'ISO',
    position: [3.25, 1.85, 3.65],
    target: [0.05, -0.05, 0.1],
  },
  front: {
    key: 'front',
    label: 'FRONT',
    position: [0.0, 0.15, 4.7],
    target: [0.0, -0.1, 0.0],
  },
  side: {
    key: 'side',
    label: 'SIDE',
    position: [4.65, 0.35, 0.15],
    target: [0.0, -0.1, 0.05],
  },
  top: {
    key: 'top',
    label: 'TOP',
    position: [0.05, 5.1, 0.85],
    target: [0.0, 0.0, 0.15],
  },
};

export const TOTAL_COMPONENT_COUNT = SUB_ASSEMBLIES.reduce(
  (sum, item) => sum + item.componentCount,
  0,
);

export type AutoTourBeatId =
  | 'assembly'
  | 'push_mode'
  | 'continuous_xray'
  | 'exploded_teardown'
  | 'overview';

export interface AutoTourBeatConfig {
  id: AutoTourBeatId;
  renderMode: RenderMode;
  explodeTarget: number;
  operatingMode: 'idle' | 'mode1' | 'mode2';
  position: [number, number, number];
  target: [number, number, number];
  durationMs: number;
}

export const AUTO_TOUR_BEATS: AutoTourBeatConfig[] = [
  {
    id: 'assembly',
    renderMode: 'solid',
    explodeTarget: 0,
    operatingMode: 'idle',
    position: [3.2, 1.7, 3.55],
    target: [0.05, 0.05, 0.08],
    durationMs: 7200,
  },
  {
    id: 'push_mode',
    renderMode: 'solid',
    explodeTarget: 0,
    operatingMode: 'mode1',
    position: [2.75, 1.35, 3.25],
    target: [0.0, -0.15, 0.08],
    durationMs: 7600,
  },
  {
    id: 'continuous_xray',
    renderMode: 'xray',
    explodeTarget: 0,
    operatingMode: 'mode2',
    position: [2.45, 0.65, 2.7],
    target: [0.0, 0.08, 0.1],
    durationMs: 7600,
  },
  {
    id: 'exploded_teardown',
    renderMode: 'solid',
    explodeTarget: 1,
    operatingMode: 'idle',
    position: [3.9, 2.05, 4.35],
    target: [0.35, 0.1, 0.65],
    durationMs: 7800,
  },
  {
    id: 'overview',
    renderMode: 'solid',
    explodeTarget: 0,
    operatingMode: 'idle',
    position: CAMERA_PRESETS.iso.position,
    target: CAMERA_PRESETS.iso.target,
    durationMs: 7000,
  },
];

