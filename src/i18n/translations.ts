import { CameraPresetKey, SubAssemblyId } from '../data/assemblyData';

export type Language = 'en' | 'fr' | 'ar';

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', dir: 'ltr' },
  { code: 'fr', shortLabel: 'FR', nativeLabel: 'Français', dir: 'ltr' },
  { code: 'ar', shortLabel: 'AR', nativeLabel: 'العربية', dir: 'rtl' },
];

export interface LocalizedPartText {
  name: string;
  shortLabel: string;
  materialGrade: string;
  finish: string;
  dimensions: string;
  subComponents: string[];
  engineeringFunction: string;
  highlights: string[];
}

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  docTitle: string;
  webgl: {
    tag: string;
    title: string;
    description: string;
  };
  header: {
    sysTag: string;
    revTag: string;
    title: string;
    credit: string;
    subtitle: string;
    showTelemetry: string;
    hideTelemetry: string;
    flowRate: string;
    flowUnit: string;
    chamber: string;
    barUnit: string;
    springLoad: string;
    newtonUnit: string;
    teardown: string;
    savedBadge: string;
  };
  controls: {
    renderModes: {
      solid: string;
      xray: string;
      wireframe: string;
    };
    cameraTooltip: string;
    presets: Record<CameraPresetKey, string>;
    pins: string;
    pinsTooltip: string;
    autoTour: string;
    exploreFeatures: string;
    exploreFeaturesTooltip: string;
    themeToggleDark: string;
    themeToggleLight: string;
    languageLabel: string;
  };
  inspector: {
    partPrefix: string;
    closeAria: string;
    materialGrade: string;
    surfaceFinish: string;
    dimensions: string;
    engineeringFunction: string;
    subComponentsTitle: string;
  };
  dock: {
    showControls: string;
    hideHud: string;
    mode1: string;
    mode2: string;
    handOn: string;
    handOff: string;
    handAutoOff: string;
    handAutoOffTooltip: string;
    handToggleTooltip: string;
    explodedTeardown: string;
    componentsSuffix: string;
    assembledBtn: string;
    explodedBtn: string;
    sliderAria: string;
  };
  exhibition: {
    badge: string;
    projectTitle: string;
    projectSubtitle: string;
    inventorRole: string;
    thankYou: string;
    inapiName: string;
    batnaName: string;
    chenikharName: string;
    refCodeLabel: string;
    sectorLabel: string;
    exploreFeaturesButton: string;
    startButton: string;
    hint: string;
  };
  featuresView: {
    badge: string;
    title: string;
    subtitle: string;
    refCodeLabel: string;
    sectorLabel: string;
    backButton: string;
    start3dButton: string;
    returnTo3dButton: string;
    stepByStepButton: string;
    showAllButton: string;
    autoScrollOn: string;
    autoScrollOff: string;
    featuresSectionTag: string;
    featuresSectionTitle: string;
    features: Array<{
      number: string;
      heroStat: string;
      heroLabel: string;
      accent: 'cyan' | 'emerald' | 'amber';
      metric: string;
      title: string;
      description: string;
      isModeling?: boolean;
      modelingNote?: string;
    }>;
    commercialSectionTag: string;
    commercialSectionTitle: string;
    positioningHeadline: string;
    positioningSubheadline: string;
    positioningTagline: string;
    commercialPoints: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    goalLabel: string;
    goalText: string;
    inventorLabel: string;
    inventorValue: string;
    ipBadge: string;
    ipStatus: string;
  };
  parts: Record<SubAssemblyId, LocalizedPartText>;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    dir: 'ltr',
    docTitle: 'Eco-Flow 3D CAD Teardown · By Ali Aoussedj',
    webgl: {
      tag: 'WEBGL CONTEXT UNAVAILABLE',
      title: '3D CAD Viewport Requires WebGL2',
      description:
        'Hardware or software WebGL acceleration could not be initialized. Reload the page or enable WebGL in your browser settings.',
    },
    header: {
      sysTag: 'SYS // HYDRAULIC-VALVE-01',
      revTag: 'REV 2.4 · CAD TEARDOWN',
      title: 'ECO-FLOW SOAP-INTEGRATED FAUCET',
      credit: 'By Ali Aoussedj',
      subtitle: 'AISI 304 STAINLESS STEEL • SINGLE-HAND PUSH ACTUATION',
      showTelemetry: 'METRICS',
      hideTelemetry: 'HIDE',
      flowRate: 'FLOW RATE',
      flowUnit: 'L/MIN',
      chamber: 'CHAMBER',
      barUnit: 'BAR',
      springLoad: 'SPRING LOAD',
      newtonUnit: 'N',
      teardown: 'TEARDOWN',
      savedBadge: '· ~65% SAVED',
    },
    controls: {
      renderModes: {
        solid: 'SOLID PBR',
        xray: 'X-RAY CUTAWAY',
        wireframe: 'CAD WIREFRAME',
      },
      cameraTooltip: 'Camera Viewpoints',
      presets: {
        iso: 'ISO',
        front: 'FRONT',
        side: 'SIDE',
        top: 'TOP',
      },
      pins: 'PINS',
      pinsTooltip: 'Toggle 3D CAD Callout Pins',
      autoTour: 'AUTO-TOUR',
      exploreFeatures: 'EXPLORE FEATURES',
      exploreFeaturesTooltip: 'Open full-screen product features & partnership brief',
      themeToggleDark: 'Switch to Light Mode',
      themeToggleLight: 'Switch to Dark Mode',
      languageLabel: 'Select interface language',
    },
    inspector: {
      partPrefix: 'PART',
      closeAria: 'Close part inspector',
      materialGrade: 'MATERIAL GRADE',
      surfaceFinish: 'SURFACE FINISH',
      dimensions: 'DIMENSIONS',
      engineeringFunction: 'ENGINEERING FUNCTION',
      subComponentsTitle: 'INCLUDED SUB-COMPONENTS',
    },
    dock: {
      showControls: 'SHOW CONTROLS',
      hideHud: 'HIDE HUD',
      mode1: 'MODE 1: PUSH (1-HAND)',
      mode2: 'MODE 2: CONTINUOUS FLOW',
      handOn: '3D HAND: ON',
      handOff: '3D HAND: OFF',
      handAutoOff: '3D HAND: AUTO-OFF',
      handAutoOffTooltip: '3D Hand Guide automatically hides during Exploded Teardown (>0%)',
      handToggleTooltip: 'Toggle sculpted 3D ergonomic hand demonstration',
      explodedTeardown: 'EXPLODED TEARDOWN',
      componentsSuffix: 'COMPONENTS',
      assembledBtn: 'ASSEMBLED [0%]',
      explodedBtn: 'EXPLODED [100%]',
      sliderAria: 'Exploded teardown percentage',
    },
    exhibition: {
      badge: 'INVENTION EXHIBITION · INTERACTIVE 3D CAD',
      projectTitle: 'Water-Saving Single-Hand Mechanical Faucet',
      projectSubtitle: 'Integrated Flat-Base Soap Dish · ~65% Water Conservation',
      inventorRole: 'Inventor & Mechanical Designer',
      thankYou:
        'Sincere gratitude to INAPI (Algerian National Institute of Industrial Property), Université Batna 1 — El Hadj Lakhdar, and Chenikhar Expo for the kind invitation and support to present this invention at the exhibition.',
      inapiName: 'INAPI Algeria',
      batnaName: 'Université Batna 1 — El Hadj Lakhdar',
      chenikharName: 'Chenikhar Expo',
      refCodeLabel: 'Ref: SNI-2026-00007',
      sectorLabel: 'Activity Sector: E',
      exploreFeaturesButton: 'EXPLORE FEATURES',
      startButton: 'START',
      hint: 'Click START for the 3D CAD teardown or EXPLORE FEATURES for the complete product brief',
    },
    featuresView: {
      badge: 'PRODUCT BRIEF · ENGINEERING & PARTNERSHIP',
      title: 'Water-Saving Single-Hand Mechanical Faucet',
      subtitle: 'Complete engineering features, water-conservation benefits, and partnership brief',
      refCodeLabel: 'Ref: SNI-2026-00007',
      sectorLabel: 'Activity Sector: E',
      backButton: 'BACK',
      start3dButton: 'START 3D TEARDOWN',
      returnTo3dButton: 'RETURN TO 3D SIMULATOR',
      stepByStepButton: 'STEP-BY-STEP',
      showAllButton: 'SHOW ALL',
      autoScrollOn: 'AUTO-SCROLL: ON',
      autoScrollOff: 'AUTO-SCROLL: OFF',
      featuresSectionTag: '01 · HYDRAULIC & MECHANICAL ADVANTAGES',
      featuresSectionTitle: 'Product Features & Benefits',
      features: [
        {
          number: '01',
          heroStat: '50–70%',
          heroLabel: 'WATER REDUCTION · INSTANT SHUT-OFF',
          accent: 'cyan',
          metric: '3.5–4.5 L/MIN AERATOR VS 8–15 L/MIN TAPS',
          title: 'Water Conservation',
          description:
            'Closes immediately when the hand is removed; paired with a 3.5–4.5 L/min aerator, it reduces water flow by 50–70% compared to conventional open taps (8–15 L/min).',
        },
        {
          number: '02',
          heroStat: '2-IN-1',
          heroLabel: 'PUSH + CONTINUOUS FLOW MODE',
          accent: 'cyan',
          metric: 'SINGLE-HAND PUSH + SIDE-LEVER LOCK',
          title: 'Dual-Mode Operation in One Unit',
          description:
            'Temporary push actuation for controlled everyday washing and continuous side-lever flow for ablution (Wudu) or filling containers without continuous hand pressure.',
        },
        {
          number: '03',
          heroStat: 'ZERO CONTACT',
          heroLabel: 'WRIST HYGIENE + DRAINING SOAP DISH',
          accent: 'emerald',
          metric: 'BACK-OF-HAND ACTUATION · GRAVITY SPOUT',
          title: 'Hygiene & Integrated Draining Soap Dish',
          description:
            'Operated with the back of the hand or wrist after soaping so soiled hands do not re-contaminate the actuator; integrated flat-base soap dish with a drainage spout prevents standing water and soap mush.',
        },
        {
          number: '04',
          heroStat: 'YEARS',
          heroLabel: 'EASY GASKET ACCESS · SIMPLE INSTALL',
          accent: 'emerald',
          metric: 'QUICK O-RING / WASHER REPLACEMENT',
          title: 'Long Lifespan & Easy Maintenance / Installation',
          description:
            'Built to last for years with virtually no routine maintenance needed in normal use; if rubber seals or gaskets (O-ring or washer) eventually wear out over time, replacement is straightforward and quick, and installation is simple and practical.',
        },
        {
          number: '05',
          heroStat: '0W · 0',
          heroLabel: 'ZERO ELECTRICITY · ZERO BATTERIES',
          accent: 'emerald',
          metric: '100% MECHANICAL · NO SOLENOID CLOGGING',
          title: 'Zero Electricity & Mechanical Reliability',
          description:
            'Purely mechanical operation with no power or batteries—completely unaffected by power outages or solenoid valve clogging from hard water.',
        },
        {
          number: '06',
          heroStat: 'AISI 304',
          heroLabel: 'LEAD-FREE STEEL + EPDM SEALS',
          accent: 'cyan',
          metric: 'HOT & COLD WATER · ZERO PLATING PEEL',
          title: 'Safe & Durable Materials',
          description:
            'Lead-free stainless steel construction and EPDM seals engineered for hot and cold water service without plating peel or corrosion.',
        },
        {
          number: '07',
          heroStat: '142.4 m³/YR',
          heroLabel: '2.09M+ m³/YR AT 5% INSTITUTIONAL ADOPTION',
          accent: 'amber',
          metric: 'MODELING SCENARIOS · NOT LAB MEASUREMENTS',
          title: 'Institutional & Environmental Scenario Impact',
          description:
            'Projected water savings in mosque and institutional scenarios reach an estimated 142.4 m³/year per unit in a 9.0 L to 2.5 L ablution model, and over 2.09 million m³/year at 5% adoption across a 593,532-unit institutional model.',
          isModeling: true,
          modelingNote:
            'Modeling Notice: These projections represent scenario modeling estimates rather than laboratory prototype measurements.',
        },
      ],
      commercialSectionTag: '02 · INDUSTRIALIZATION & INTELLECTUAL PROPERTY',
      commercialSectionTitle: 'Commercial & Partnership Overview',
      positioningHeadline: 'A New Product. A Global Market.',
      positioningSubheadline: 'A Promising Commercial Opportunity',
      positioningTagline: 'Smarter Control. Greater Value.',
      commercialPoints: [
        {
          number: '01',
          title: 'Innovation Overview',
          description:
            'An innovative push-actuated mechanical faucet enabling practical, simple water flow control, closing automatically when the hand is removed, and featuring a continuous-flow side-lever mode.',
        },
        {
          number: '02',
          title: 'Commercial & Investment Opportunity',
          description:
            'Strong potential for study, industrial scaling, and commercialization across local and international markets—suited for homes, hotels, restaurants, mosques, institutions, and public spaces.',
        },
        {
          number: '03',
          title: 'Partner Sought',
          description:
            'An industrial company or investor looking to help fund development and manufacturing, and take charge of production, marketing, and distribution.',
        },
        {
          number: '04',
          title: 'Partnership Terms',
          description:
            'An invention exploitation license under agreed terms, or an industrial and commercial partnership governed by a formal contract protecting each party’s rights.',
        },
      ],
      goalLabel: 'GOAL',
      goalText:
        'Transform this innovation into an industrializable, marketable product while exploring international market expansion.',
      inventorLabel: 'INVENTOR',
      inventorValue: 'Ali Aoussedj — Algeria',
      ipBadge: 'PATENT PENDING · INAPI',
      ipStatus:
        'Patent application filed with INAPI (Institut National Algérien de la Propriété Industrielle).',
    },
    parts: {
      body: {
        name: 'Cast Main Valve Housing',
        shortLabel: 'Valve Body',
        materialGrade: 'AISI 304 / CF8 Investment Cast Stainless',
        finish: 'Micro-Bead Satin Cast + Machined Bore',
        dimensions: '112 × 68 × 94 mm · G 1/2" BSP Inlet',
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
      },
      soap_dish: {
        name: 'Flat-Base Soap Dish & Gravity Drain',
        shortLabel: 'Soap Dish',
        materialGrade: 'AISI 304 Deep-Drawn Stainless Steel',
        finish: 'Anisotropic Brushed Satin (Ra 0.4 µm)',
        dimensions: '132 × 98 × 28 mm · Ø11 mm Drain Spout',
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
      },
      paddle_assembly: {
        name: 'Single-Hand Push Paddle & Linkage',
        shortLabel: 'Push Paddle',
        materialGrade: 'AISI 304 Stamped Plate & Spring-Tempered Rod',
        finish: 'Linear Brushed Satin + Electropolished Wire',
        dimensions: '76 × 64 × 3.0 mm Plate · Ø4.2 mm Z-Rod',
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
      },
      valve_internals: {
        name: 'Coaxial Spring-Loaded Valve Cartridge',
        shortLabel: 'Valve Cartridge',
        materialGrade: 'AISI 304 Machined Steel & Peroxide-Cured EPDM',
        finish: 'CNC Turned Mirror Seat / Matte 70-Shore EPDM',
        dimensions: 'Ø24 × 56 mm Stacked Coaxial Assembly',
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
      },
      side_lever: {
        name: 'Side Override Lever & Fasteners',
        shortLabel: 'Side Lever',
        materialGrade: 'AISI 304 Forged Bar & Grade A4-80 Fasteners',
        finish: 'Tumbled Satin + Precision Cut Threads',
        dimensions: '84 × 11 × 4 mm Lever · M6×38 Hex Bolt',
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
      },
      outlet_nozzle: {
        name: 'Machined Brass Discharge Nozzle',
        shortLabel: 'Brass Nozzle',
        materialGrade: 'C36000 Free-Machining Brass',
        finish: 'Natural CNC Turned Hex Brass',
        dimensions: '19 mm Hex Across Flats × 14 mm Height',
        subComponents: ['Hexagonal Machined Brass Discharge Tip & Aerator Bore'],
        engineeringFunction:
          'Threads onto the bottom -Y port to condition discharge flow into a splash-free, aerated laminar column at 4.2 L/min, reducing water consumption by ~65% compared to standard 12 L/min open taps.',
        highlights: [
          'Laminar flow straightener eliminates basin splatter at 2.4–3.0 bar dynamic pressure.',
          'Hexagonal wrench flats allow rapid descaling and flow-restrictor maintenance.',
        ],
      },
    },
  },

  fr: {
    dir: 'ltr',
    docTitle: 'Eco-Flow Éclaté CAO 3D · Par Ali Aoussedj',
    webgl: {
      tag: 'CONTEXTE WEBGL INDISPONIBLE',
      title: 'La vue CAO 3D nécessite WebGL2',
      description:
        'L’accélération WebGL matérielle ou logicielle n’a pas pu être initialisée. Rechargez la page ou activez WebGL dans les paramètres de votre navigateur.',
    },
    header: {
      sysTag: 'SYS // VANNE-HYDRAULIQUE-01',
      revTag: 'RÉV 2.4 · ÉCLATÉ CAO',
      title: 'ROBINET ÉCO-DÉBIT À PORTE-SAVON INTÉGRÉ',
      credit: 'Par Ali Aoussedj',
      subtitle: 'ACIER INOXYDABLE AISI 304 • COMMANDE À UNE MAIN',
      showTelemetry: 'MESURES',
      hideTelemetry: 'MASQUER',
      flowRate: 'DÉBIT',
      flowUnit: 'L/MIN',
      chamber: 'CHAMBRE',
      barUnit: 'BAR',
      springLoad: 'FORCE RESSORT',
      newtonUnit: 'N',
      teardown: 'DÉMONTAGE',
      savedBadge: '· ~65% ÉCONOMISÉ',
    },
    controls: {
      renderModes: {
        solid: 'RENDU PBR',
        xray: 'COUPE RAYONS X',
        wireframe: 'FILAIRE CAO',
      },
      cameraTooltip: 'Angles de vue caméra',
      presets: {
        iso: 'ISO',
        front: 'FACE',
        side: 'CÔTÉ',
        top: 'DESSUS',
      },
      pins: 'REPÈRES',
      pinsTooltip: 'Afficher ou masquer les repères CAO 3D',
      autoTour: 'VISITE AUTO',
      exploreFeatures: 'EXPLORER LES FONCTIONNALITÉS',
      exploreFeaturesTooltip: 'Ouvrir la présentation complète des fonctionnalités et du partenariat',
      themeToggleDark: 'Passer en Mode Clair',
      themeToggleLight: 'Passer en Mode Sombre',
      languageLabel: 'Choisir la langue de l’interface',
    },
    inspector: {
      partPrefix: 'PIÈCE',
      closeAria: 'Fermer l’inspecteur de pièce',
      materialGrade: 'NUANCE MATÉRIAU',
      surfaceFinish: 'ÉTAT DE SURFACE',
      dimensions: 'DIMENSIONS',
      engineeringFunction: 'FONCTION MÉCANIQUE',
      subComponentsTitle: 'SOUS-COMPOSANTS INCLUS',
    },
    dock: {
      showControls: 'AFFICHER CONTRÔLES',
      hideHud: 'MASQUER HUD',
      mode1: 'MODE 1 : POUSSER (1 MAIN)',
      mode2: 'MODE 2 : DÉBIT CONTINU',
      handOn: 'MAIN 3D : ON',
      handOff: 'MAIN 3D : OFF',
      handAutoOff: 'MAIN 3D : AUTO-OFF',
      handAutoOffTooltip:
        'La main 3D est automatiquement masquée pendant la vue éclatée (>0 %)',
      handToggleTooltip: 'Afficher ou masquer la démonstration ergonomique avec main 3D',
      explodedTeardown: 'VUE ÉCLATÉE',
      componentsSuffix: 'COMPOSANTS',
      assembledBtn: 'ASSEMBLÉ [0%]',
      explodedBtn: 'ÉCLATÉ [100%]',
      sliderAria: 'Pourcentage de vue éclatée',
    },
    exhibition: {
      badge: 'EXPOSITION D’INVENTION · CAO 3D INTERACTIVE',
      projectTitle: 'Robinet Mécanique Économe en Eau à Une Main',
      projectSubtitle: 'Porte-Savon à Base Plate Intégré · ~65 % d’Économie d’Eau',
      inventorRole: 'Inventeur & Concepteur Mécanique',
      thankYou:
        'Sincères remerciements à l’INAPI (Institut National Algérien de la Propriété Industrielle), à l’Université Batna 1 — El Hadj Lakhdar et à Chenikhar Expo pour l’aimable invitation à présenter cette invention lors de l’exposition.',
      inapiName: 'INAPI Algérie',
      batnaName: 'Université Batna 1 — El Hadj Lakhdar',
      chenikharName: 'Chenikhar Expo',
      refCodeLabel: 'Réf. : SNI-2026-00007',
      sectorLabel: "Domaine d'activité : E",
      exploreFeaturesButton: 'EXPLORER LES FONCTIONNALITÉS',
      startButton: 'DÉMARRER',
      hint: 'Cliquez sur DÉMARRER pour l’éclaté CAO 3D ou EXPLORER LES FONCTIONNALITÉS pour le dossier complet',
    },
    featuresView: {
      badge: 'DOSSIER PRODUIT · INGÉNIERIE & PARTENARIAT',
      title: 'Robinet Mécanique Économe en Eau à Une Main',
      subtitle: 'Fonctionnalités mécaniques complètes, avantages hydriques et présentation de partenariat',
      refCodeLabel: 'Réf. : SNI-2026-00007',
      sectorLabel: "Domaine d'activité : E",
      backButton: 'RETOUR',
      start3dButton: 'LANCER LA VUE 3D',
      returnTo3dButton: 'RETOUR AU SIMULATEUR 3D',
      stepByStepButton: 'ÉTAPE PAR ÉTAPE',
      showAllButton: 'TOUT AFFICHER',
      autoScrollOn: 'DÉFILEMENT AUTO : ACTIF',
      autoScrollOff: 'DÉFILEMENT AUTO : INACTIF',
      featuresSectionTag: '01 · ATOUTS HYDRAULIQUES & MÉCANIQUES',
      featuresSectionTitle: 'Fonctionnalités & Avantages du Produit',
      features: [
        {
          number: '01',
          heroStat: '50–70 %',
          heroLabel: 'D’ÉCONOMIE D’EAU · COUPURE IMMÉDIATE',
          accent: 'cyan',
          metric: 'AÉRATEUR 3,5–4,5 L/MIN VS 8–15 L/MIN',
          title: 'Économie d’eau immédiate',
          description:
            'Se ferme immédiatement dès que la main est retirée ; avec un aérateur de 3,5–4,5 L/min, il réduit le débit d’eau de 50 à 70 % par rapport aux robinets classiques ouverts (8–15 L/min).',
        },
        {
          number: '02',
          heroStat: '2-EN-1',
          heroLabel: 'MODE POUSSER + DÉBIT CONTINU',
          accent: 'cyan',
          metric: 'PRESSION TEMPORAIRE + LEVIER LATÉRAL',
          title: 'Double fonctionnement dans un seul appareil',
          description:
            'Actionnement temporaire par pression pour un lavage maîtrisé et débit continu via le levier latéral pour les ablutions (Wudu) ou le remplissage de récipients sans pression continue.',
        },
        {
          number: '03',
          heroStat: 'SANS CONTACT',
          heroLabel: 'HYGIÈNE POIGNET + PORTE-SAVON DRAINANT',
          accent: 'emerald',
          metric: 'DOS DE LA MAIN · BEC D’ÉVACUATION',
          title: 'Hygiène & porte-savon intégré drainant',
          description:
            'Actionné avec le dos de la main ou le poignet après savonnage afin que les mains souillées ne recontaminent pas le mécanisme ; le porte-savon intégré avec bec d’évacuation empêche l’eau stagnante et la fonte du savon.',
        },
        {
          number: '04',
          heroStat: 'DURABLE',
          heroLabel: 'JOINTS ACCESSIBLES · POSE SIMPLE',
          accent: 'emerald',
          metric: 'REMPLACEMENT RAPIDE JOINT TORIQUE / RONDELLE',
          title: 'Longue durée de vie & entretien / montage faciles',
          description:
            'Conçu pour durer des années quasiment sans entretien courant en usage normal ; si les joints en caoutchouc (joint torique ou rondelle) finissent par s’user avec le temps, leur remplacement est simple et rapide, et l’installation est facile et pratique.',
        },
        {
          number: '05',
          heroStat: '0W · 0 PILE',
          heroLabel: 'ZÉRO ÉLECTRICITÉ · ZÉRO BATTERIE',
          accent: 'emerald',
          metric: '100 % MÉCANIQUE · INSENSIBLE AU CALCAIRE',
          title: 'Zéro électricité & fiabilité mécanique',
          description:
            'Fonctionnement purement mécanique sans alimentation électrique ni piles — totalement insensible aux coupures de courant et à l’encrassement des électrovannes par le calcaire.',
        },
        {
          number: '06',
          heroStat: 'AISI 304',
          heroLabel: 'INOX SANS PLOMB + JOINTS EPDM',
          accent: 'cyan',
          metric: 'EAU CHAUDE & FROIDE · SANS ÉCAILLAGE',
          title: 'Matériaux sûrs et durables',
          description:
            'Construction en acier inoxydable sans plomb et joints EPDM conçus pour l’eau chaude et froide, sans écaillage de placage ni corrosion.',
        },
        {
          number: '07',
          heroStat: '142,4 m³/AN',
          heroLabel: '2,09 M+ m³/AN À 5 % D’ADOPTION INSTITUTIONNELLE',
          accent: 'amber',
          metric: 'MODÉLISATION · NON MESURE DE LABORATOIRE',
          title: 'Impact environnemental et institutionnel (Modélisation)',
          description:
            'Les économies d’eau projetées en contexte de mosquées et d’établissements atteignent environ 142,4 m³/an par unité dans un modèle d’ablution de 9,0 L à 2,5 L, et plus de 2,09 millions de m³/an à 5 % d’adoption sur un modèle institutionnel de 593 532 unités.',
          isModeling: true,
          modelingNote:
            'Note de modélisation : Ces projections représentent des scénarios de modélisation et non des mesures de laboratoire sur prototype.',
        },
      ],
      commercialSectionTag: '02 · INDUSTRIALISATION & PROPRIÉTÉ INTELLECTUELLE',
      commercialSectionTitle: 'Aperçu Commercial & Partenariat',
      positioningHeadline: 'A New Product. A Global Market.',
      positioningSubheadline: 'Une opportunité commerciale prometteuse',
      positioningTagline: 'Smarter Control. Greater Value.',
      commercialPoints: [
        {
          number: '01',
          title: 'Présentation de l’innovation',
          description:
            'Un robinet mécanique innovant actionné par pression permettant un contrôle simple et pratique du débit d’eau, se fermant automatiquement au retrait de la main et doté d’un mode continu par levier latéral.',
        },
        {
          number: '02',
          title: 'Opportunité commerciale & d’investissement',
          description:
            'Fort potentiel d’étude, d’industrialisation et de commercialisation sur les marchés locaux et internationaux — adapté aux foyers, hôtels, restaurants, mosquées, établissements et espaces publics.',
        },
        {
          number: '03',
          title: 'Partenaire recherché',
          description:
            'Une entreprise industrielle ou un investisseur souhaitant contribuer au financement du développement et de la fabrication, et prendre en charge la production, le marketing et la distribution.',
        },
        {
          number: '04',
          title: 'Modalités de partenariat',
          description:
            'Une licence d’exploitation de l’invention selon des conditions convenues, ou un partenariat industriel et commercial régi par un contrat formel protégeant les droits de chaque partie.',
        },
      ],
      goalLabel: 'OBJECTIF',
      goalText:
        'Transformer cette innovation en un produit industrialisable et commercialisable tout en explorant l’expansion sur les marchés internationaux.',
      inventorLabel: 'INVENTEUR',
      inventorValue: 'Ali Aoussedj — Algérie',
      ipBadge: 'DEMANDE DE BREVET · INAPI',
      ipStatus:
        'Demande de brevet déposée auprès de l’INAPI (Institut National Algérien de la Propriété Industrielle).',
    },
    parts: {
      body: {
        name: 'Corps principal de vanne moulé',
        shortLabel: 'Corps vanne',
        materialGrade: 'Inox moulé à cire perdue AISI 304 / CF8',
        finish: 'Satiné microbillé + alésage usiné CNC',
        dimensions: '112 × 68 × 94 mm · Entrée G 1/2" BSP',
        subComponents: [
          'Coude d’alimentation murale 90° (filetage mâle G 1/2")',
          'Chambre cylindrique coaxiale (filetage femelle interne)',
          'Bras supérieur en porte-à-faux pour porte-savon',
          'Oreilles latérales de fixation & sortie verticale -Y',
        ],
        engineeringFunction:
          'Constitue le collecteur hydraulique central qui achemine l’eau sous pression via un coude à 90° vers la chambre à ressort horizontale, ne libérant le jet verticalement que lorsque le piston se soulève.',
        highlights: [
          'L’épaulement frontal usiné garantit la concentricité axiale de la cartouche.',
          'Le bras supérieur intégré reprend la charge du porte-savon sans contraindre le filetage.',
        ],
      },
      soap_dish: {
        name: 'Porte-savon à fond plat & drain gravitaire',
        shortLabel: 'Porte-savon',
        materialGrade: 'Acier inoxydable AISI 304 embouti',
        finish: 'Brossé satiné anisotrope (Ra 0,4 µm)',
        dimensions: '132 × 98 × 28 mm · Bec Ø11 mm',
        subComponents: [
          'Cuvette ovale peu profonde à bord roulé',
          'Fond intérieur parfaitement plat anti-bascule',
          'Bec d’évacuation gravitaire avant-gauche (-X, -Y, +Z)',
          'Savon solide ovale posé à plat',
        ],
        engineeringFunction:
          'Se fixe directement au-dessus du bras supérieur pour économiser l’espace mural tout en gardant le savon sec et stable sur un fond plat. L’excès d’eau s’écoule par le bec incliné à l’écart de la tringlerie.',
        highlights: [
          'Le fond intérieur plat empêche le savon humide de glisser ou de basculer.',
          'Le bec cylindrique incliné à 25° dirige l’écoulement directement dans l’évier.',
        ],
      },
      paddle_assembly: {
        name: 'Palette d’appui 1-main & tringlerie',
        shortLabel: 'Palette',
        materialGrade: 'Tôle emboutie AISI 304 & tige ressort trempée',
        finish: 'Satiné brossé linéaire + fil électropoli',
        dimensions: 'Plaque 76 × 64 × 3,0 mm · Tige Z Ø4,2 mm',
        subComponents: [
          'Plaque de poussée rectangulaire arrondie avec encoche',
          'Vis de maintien Phillips M4 & pivot fraisé',
          'Tringle d’actionnement coudée en Z avec manchon',
        ],
        engineeringFunction:
          'Permet une activation hygiénique sans effort d’une seule main avec le poignet, la paume ou le dos de la main. La pression sur la palette fait pivoter la tige en Z pour repousser le piston interne.',
        highlights: [
          'L’actionnement sans contact des doigts limite la contamination croisée et les pertes d’eau.',
          'Le rappel mécanique par ressort coupe l’eau instantanément dès le relâchement.',
        ],
      },
      valve_internals: {
        name: 'Cartouche de vanne coaxiale à ressort',
        shortLabel: 'Cartouche',
        materialGrade: 'Acier usiné AISI 304 & EPDM vulcanisé peroxyde',
        finish: 'Portée miroir tournée CNC / EPDM mat 70 Shore',
        dimensions: 'Ensemble coaxial Ø24 × 56 mm',
        subComponents: [
          'Joint torique EPDM (étanchéité d’alésage)',
          'Rondelle d’étanchéité plate en EPDM',
          'Tige de piston CNC avec collerette d’appui',
          'Ressort de rappel hélicoïdal à 6 spires',
          'Bouchon hexagonal avant avec bossage usiné',
        ],
        engineeringFunction:
          'Cartouche coaxiale à fermeture automatique assurant l’étanchéité positive sous 3,0 bar. À l’actionnement, le ressort hélicoïdal (k = 18,5 N/mm) se comprime et décolle le piston pour délivrer un débit calibré de 4,2 L/min.',
        highlights: [
          'La pression du réseau aide le ressort à garantir une fermeture sans goutte.',
          'Le bouchon hexagonal avant permet une maintenance complète en moins de 60 secondes.',
        ],
      },
      side_lever: {
        name: 'Levier latéral de verrouillage & visserie',
        shortLabel: 'Levier latéral',
        materialGrade: 'Barre forgée AISI 304 & visserie classe A4-80',
        finish: 'Satiné tonnelé + filetage de précision',
        dimensions: 'Levier 84 × 11 × 4 mm · Boulon hex M6×38',
        subComponents: [
          'Barre de levier latéral avec bossage en T',
          'Boulon hexagonal M6 & doubles écrous freins',
        ],
        engineeringFunction:
          'Relie la tringle en Z à la came latérale sur le flanc +X du corps, offrant une démultiplication mécanique et un verrouillage optionnel en débit continu.',
        highlights: [
          'Les doubles écrous M6 empêchent tout desserrage sur plus de 250 000 cycles.',
          'Le bossage en T assure un engagement positif permanent avec le manchon.',
        ],
      },
      outlet_nozzle: {
        name: 'Buse de sortie en laiton usiné',
        shortLabel: 'Buse laiton',
        materialGrade: 'Laiton de décolletage C36000',
        finish: 'Laiton naturel tourné CNC hexagonal',
        dimensions: 'Six pans 19 mm × hauteur 14 mm',
        subComponents: ['Embout hexagonal en laiton usiné & aérateur laminaire'],
        engineeringFunction:
          'Se visse sur l’orifice inférieur -Y pour transformer le jet en une colonne laminaire aérée sans éclaboussures à 4,2 L/min, réduisant la consommation d’eau d’environ 65 %.',
        highlights: [
          'Le redresseur laminaire supprime les éclaboussures entre 2,4 et 3,0 bar.',
          'Les six pans facilitent le détartrage rapide et l’entretien du régulateur de débit.',
        ],
      },
    },
  },

  ar: {
    dir: 'rtl',
    docTitle: 'إيكو فلو تفكيك CAD ثلاثي الأبعاد · بواسطة علي عوسج',
    webgl: {
      tag: 'سياق WEBGL غير متاح',
      title: 'يتطلب العرض ثلاثي الأبعاد دعم WebGL2',
      description:
        'تعذر تهيئة تسريع WebGL عبر العتاد أو البرمجيات. أعد تحميل الصفحة أو فعّل WebGL في إعدادات المتصفح.',
    },
    header: {
      sysTag: 'النظام // صمام-هيدروليكي-01',
      revTag: 'إصدار 2.4 · تفكيك CAD',
      title: 'صنبور توفير المياه بحامل صابون مدمج',
      credit: 'بواسطة علي عوسج',
      subtitle: 'فولاذ مقاوم للصدأ AISI 304 • تشغيل بالضغط بيد واحدة',
      showTelemetry: 'القياسات',
      hideTelemetry: 'إخفاء',
      flowRate: 'معدل التدفق',
      flowUnit: 'لتر/د',
      chamber: 'ضغط الحجرة',
      barUnit: 'بار',
      springLoad: 'حمل النابض',
      newtonUnit: 'نيوتن',
      teardown: 'نسبة التفكيك',
      savedBadge: '· توفير ~65%',
    },
    controls: {
      renderModes: {
        solid: 'مجسم PBR',
        xray: 'مقطع أشعة X',
        wireframe: 'إطار شبكي CAD',
      },
      cameraTooltip: 'زوايا عرض الكاميرا',
      presets: {
        iso: 'أيزومتري',
        front: 'أمامي',
        side: 'جانبي',
        top: 'علوي',
      },
      pins: 'الدبابيس',
      pinsTooltip: 'إظهار أو إخفاء علامات الأجزاء ثلاثية الأبعاد',
      autoTour: 'جولة تلقائية',
      exploreFeatures: 'استكشف الميزات',
      exploreFeaturesTooltip: 'فتح عرض الميزات والفوائد الكاملة للمنتج',
      themeToggleDark: 'التحويل إلى الوضع الفاتح',
      themeToggleLight: 'التحويل إلى الوضع الداكن',
      languageLabel: 'اختيار لغة الواجهة',
    },
    inspector: {
      partPrefix: 'الجزء',
      closeAria: 'إغلاق فاحص القطعة',
      materialGrade: 'درجة المادة',
      surfaceFinish: 'تشطيب السطح',
      dimensions: 'الأبعاد',
      engineeringFunction: 'الوظيفة الهندسية',
      subComponentsTitle: 'المكونات الفرعية المشمولة',
    },
    dock: {
      showControls: 'إظهار عناصر التحكم',
      hideHud: 'إخفاء الواجهة',
      mode1: 'الوضع 1: دفع (يد واحدة)',
      mode2: 'الوضع 2: تدفق مستمر',
      handOn: 'اليد 3D: تشغيل',
      handOff: 'اليد 3D: إيقاف',
      handAutoOff: 'اليد 3D: إيقاف تلقائي',
      handAutoOffTooltip: 'تختفي اليد ثلاثية الأبعاد تلقائياً أثناء العرض المفكك (>0%)',
      handToggleTooltip: 'إظهار أو إخفاء العرض التوضيحي لليد ثلاثية الأبعاد',
      explodedTeardown: 'التفكيك المتفجر',
      componentsSuffix: 'مكوناً',
      assembledBtn: 'مُجمّع [0%]',
      explodedBtn: 'مُفكك [100%]',
      sliderAria: 'نسبة التفكيك المتفجر',
    },
    exhibition: {
      badge: 'معرض الابتكار · محاكاة CAD ثلاثية الأبعاد',
      projectTitle: 'صنبور ميكانيكي موفر للمياه بيد واحدة',
      projectSubtitle: 'حامل صابون مدمج بقاعدة مسطحة · توفير ~65% من المياه',
      inventorRole: 'المخترع والمصمم الميكانيكي',
      thankYou:
        'خالص الشكر والتقدير للمعهد الوطني الجزائري للملكية الصناعية (INAPI)، وجامعة باتنة 1 — الحاج لخضر، ومعارض شنيخار (Chenikhar Expo) على الدعوة الكريمة ودعم عرض هذا الاختراع في المعرض.',
      inapiName: 'INAPI الجزائر',
      batnaName: 'جامعة باتنة 1 — الحاج لخضر',
      chenikharName: 'معارض شنيخار — Chenikhar Expo',
      refCodeLabel: 'المرجع: SNI-2026-00007',
      sectorLabel: 'مجال النشاط: E',
      exploreFeaturesButton: 'استكشف الميزات',
      startButton: 'ابدأ',
      hint: 'اضغط على ابدأ للعرض ثلاثي الأبعاد أو استكشف الميزات لعرض المواصفات والفوائد الكاملة',
    },
    featuresView: {
      badge: 'ملف المنتج · الهندسة والشراكة',
      title: 'صنبور ميكانيكي موفر للمياه بيد واحدة',
      subtitle: 'المزايا الهندسية الكاملة، فوائد توفير المياه، ونظرة عامة على فرص الشراكة',
      refCodeLabel: 'المرجع: SNI-2026-00007',
      sectorLabel: 'مجال النشاط: E',
      backButton: 'رجوع',
      start3dButton: 'ابدأ التفكيك ثلاثي الأبعاد',
      returnTo3dButton: 'العودة إلى المحاكي ثلاثي الأبعاد',
      stepByStepButton: 'خطوة بخطوة',
      showAllButton: 'عرض الكل',
      autoScrollOn: 'التمرير التلقائي: تشغيل',
      autoScrollOff: 'التمرير التلقائي: إيقاف',
      featuresSectionTag: '01 · المزايا الهيدروليكية والميكانيكية',
      featuresSectionTitle: 'ميزات وفوائد المنتج',
      features: [
        {
          number: '01',
          heroStat: '50–70%',
          heroLabel: 'توفير المياه · إغلاق فوري عند رفع اليد',
          accent: 'cyan',
          metric: 'مهوّي 3.5–4.5 لتر/د مقابل 8–15 لتر/د',
          title: 'ترشيد استهلاك المياه',
          description:
            'يغلق فوراً عند إبعاد اليد؛ ومع مهوّي تدفق بمعدل 3.5–4.5 لتر/د، يخفض تدفق المياه بنسبة 50–70% مقارنة بالصنابير المفتوحة التقليدية (8–15 لتر/د).',
        },
        {
          number: '02',
          heroStat: '2 في 1',
          heroLabel: 'دفع مؤقت + تدفق مستمر',
          accent: 'cyan',
          metric: 'تشغيل بيد واحدة + قفل الذراع الجانبي',
          title: 'تشغيل مزدوج في وحدة واحدة',
          description:
            'تشغيل مؤقت بالضغط للغسل المتحكم فيه، وتدفق مستمر عبر الذراع الجانبي للوضوء أو ملء الأوعية دون الحاجة للضغط المستمر باليد.',
        },
        {
          number: '03',
          heroStat: 'دون تلامس',
          heroLabel: 'نظافة المعصم + حامل صابون بمصرف',
          accent: 'emerald',
          metric: 'تشغيل بظهر اليد · أنبوب تصريف بالجاذبية',
          title: 'النظافة وحامل الصابون المدمج ذو التصريف',
          description:
            'يُشغّل بظهر اليد أو المعصم بعد الصابون حتى لا تعيد الأيدي المتسخة تلويث أداة التشغيل؛ كما يمنع حامل الصابون المدمج المزود بأنبوب تصريف تجمع المياه وذوبان الصابون.',
        },
        {
          number: '04',
          heroStat: 'سنوات عمل',
          heroLabel: 'صيانة سريعة للجوانات · تركيب بسيط',
          accent: 'emerald',
          metric: 'استبدال سهل لحلقات O-ring والمانعة',
          title: 'عمر طويل وسهولة الصيانة والتركيب',
          description:
            'مصمم ليدوم لسنوات دون حاجة لصيانة دورية تُذكر في الاستخدام العادي؛ وإذا تلفت الجوانات المطاطية (O-ring أو الحلقة المانعة) مع مرور الوقت، فإن استبدالها سهل وسريع، كما أن التركيب بسيط وعملي.',
        },
        {
          number: '05',
          heroStat: '0 واط · 0 بطارية',
          heroLabel: 'دون كهرباء · اعتمادية ميكانيكية خالصة',
          accent: 'emerald',
          metric: 'لا يتأثر بانقطاع الكهرباء أو التكلس',
          title: 'دون كهرباء واعتمادية ميكانيكية عالية',
          description:
            'تشغيل ميكانيكي خالص دون كهرباء أو بطاريات — لا يتأثر بانقطاع التيار الكهربائي أو انسداد الصمامات الكهرومغناطيسية بسبب المياه العسرة.',
        },
        {
          number: '06',
          heroStat: 'AISI 304',
          heroLabel: 'فولاذ خالٍ من الرصاص + حشوات EPDM',
          accent: 'cyan',
          metric: 'للمياه الساخنة والباردة · دون تقشّر',
          title: 'مواد آمنة ومتينة',
          description:
            'تصنيع من الفولاذ المقاوم للصدأ الخالي من الرصاص مع حشوات مطاط EPDM مصممة للمياه الساخنة والباردة دون تقشّر الطلاء أو التآكل.',
        },
        {
          number: '07',
          heroStat: '142.4 م³/سنة',
          heroLabel: 'أكثر من 2.09 مليون م³/سنة عند اعتماد 5%',
          accent: 'amber',
          metric: 'سيناريوهات نمذجة · ليست قياسات مخبرية',
          title: 'الأثر البيئي والمؤسسي (تقديرات نمذجة)',
          description:
            'تُقدّر وفورات المياه في سيناريوهات المساجد والمؤسسات بنحو 142.4 م³/سنة لكل وحدة في نموذج الوضوء من 9.0 لتر إلى 2.5 لتر، وبأكثر من 2.09 مليون م³/سنة عند نسبة اعتماد 5% عبر نموذج مؤسسي يضم 593,532 وحدة.',
          isModeling: true,
          modelingNote:
            'ملاحظة النمذجة: تمثل هذه الأرقام تقديرات سيناريوهات نمذجة وليست قياسات مخبرية على نموذج أولي.',
        },
      ],
      commercialSectionTag: '02 · التصنيع والملكية الصناعية',
      commercialSectionTitle: 'نظرة عامة على التسويق والشراكة',
      positioningHeadline: 'منتج جديد. سوق عالمي.',
      positioningSubheadline: 'فرصة تجارية واعدة',
      positioningTagline: 'تحكم أذكى. قيمة أكبر.',
      commercialPoints: [
        {
          number: '01',
          title: 'عرض الابتكار',
          description:
            'صنبور ميكانيكي مبتكر يعمل بالضغط يتيح التحكم العملي والبسيط في تدفق المياه، ويغلق تلقائياً عند سحب اليد مع توفر وضع التدفق المستمر بالذراع الجانبي.',
        },
        {
          number: '02',
          title: 'الفرصة التجارية والاستثمارية',
          description:
            'إمكانات قوية للدراسة والتوسع الصناعي والتسويق في الأسواق المحلية والدولية — مناسب للمنازل والفنادق والمطاعم والمساجد والمؤسسات والفضاءات العمومية.',
        },
        {
          number: '03',
          title: 'الشريك المطلوب',
          description:
            'شركة صناعية أو مستثمر يرغب في المساهمة في تمويل التطوير والتصنيع، وتولي مهام الإنتاج والتسويق والتوزيع.',
        },
        {
          number: '04',
          title: 'شروط الشراكة المقترحة',
          description:
            'ترخيص استغلال الاختراع وفق شروط متفق عليها، أو شراكة صناعية وتجارية يحكمها عقد رسمي يحمي حقوق كل طرف.',
        },
      ],
      goalLabel: 'الهدف',
      goalText:
        'تحويل هذا الابتكار إلى منتج قابل للتصنيع والتسويق مع استكشاف فرص التوسع في الأسواق الدولية.',
      inventorLabel: 'المخترع',
      inventorValue: 'علي عوسج — الجزائر',
      ipBadge: 'طلب براءة اختراع · INAPI',
      ipStatus:
        'طلب براءة اختراع مودع لدى المعهد الوطني الجزائري للملكية الصناعية (INAPI).',
    },
    parts: {
      body: {
        name: 'جسم الصمام الرئيسي المصبوب',
        shortLabel: 'جسم الصمام',
        materialGrade: 'فولاذ مقاوم للصدأ مصبوب AISI 304 / CF8',
        finish: 'تشطيب سفع دقيق + تجويف مخروط CNC',
        dimensions: '112 × 68 × 94 مم · مدخل G 1/2" BSP',
        subComponents: [
          'عنق التغذية الجداري الخلفي بزاوية 90° (سن خارجي G 1/2")',
          'حجرة الصمام الأسطوانية المحورية (سن داخلي)',
          'ذراع علوي كابولي لحامل الصابون',
          'أذنا تثبيت جانبيتان ومخرج سفلي رأسي -Y',
        ],
        engineeringFunction:
          'يشكّل المجمّع الهيدروليكي المركزي الذي يوجّه مياه التغذية المضغوطة عبر كوع بزاوية 90° نحو الحجرة الأفقية المزودة بنابض، ولا يسمح بالتدفق العمودي للأسفل إلا عند تحرك المكبس.',
        highlights: [
          'الحافة الأمامية المخروطة بدقة تحافظ على التمركز المحوري لخرطوشة الصمام.',
          'الذراع العلوي المدمج يتحمل وزن حامل الصابون دون إجهاد أسنان الأنبوب.',
        ],
      },
      soap_dish: {
        name: 'حامل صابون مسطح القاعدة مع مصرف جاذبية',
        shortLabel: 'حامل الصابون',
        materialGrade: 'فولاذ مقاوم للصدأ مسحوب بعمق AISI 304',
        finish: 'مصقول ساتان متباين الخواص (Ra 0.4 µm)',
        dimensions: '132 × 98 × 28 مم · أنبوب تصريف Ø11 مم',
        subComponents: [
          'وعاء بيضاوي قليل العمق بحافة ملفوفة',
          'أرضية داخلية مسطحة بالكامل لمنع الانزلاق',
          'فوهة تصريف جانبية مائلة بالجاذبية (-X, -Y, +Z)',
          'قطعة صابون بيضاوية مستقرة على القاعدة المسطحة',
        ],
        engineeringFunction:
          'يركب مباشرة فوق الذراع العلوي لتوفير المساحة الجدارية مع إبقاء الصابون جافاً وثابتاً على أرضية مسطحة تماماً، بينما تتصرف الرطوبة الزائدة عبر الأنبوب المائل بعيداً عن آلية الصمام.',
        highlights: [
          'الأرضية المسطحة تماماً تمنع انزلاق أو ميلان قطعة الصابون الرطبة.',
          'أنبوب التصريف المائل بزاوية 25° يوجه المياه مباشرة نحو الحوض.',
        ],
      },
      paddle_assembly: {
        name: 'لوح الدفع بيد واحدة وقضيب الربط',
        shortLabel: 'لوح الدفع',
        materialGrade: 'صفيحة مختومة AISI 304 وقضيب نابضي مقسى',
        finish: 'ساتان مصقول خطياً + سلك مصقول كهربائياً',
        dimensions: 'لوح 76 × 64 × 3.0 مم · قضيب Z بقطر Ø4.2 مم',
        subComponents: [
          'لوح دفع مستطيل مستدير الحواف مع فتحة خلوص',
          'برغي تثبيت M4 فيليبس ومحور ارتكاز غاطس',
          'قضيب توصيل منحني بشكل Z مع جلبة ارتكاز',
        ],
        engineeringFunction:
          'يتيح تشغيلاً صحياً وسلساً بيد واحدة باستخدام المعصم أو راحة اليد أو ظهرها. يؤدي الضغط على اللوح إلى تدوير قضيب Z ونقل القوة المحورية لفتح مكبس الصمام الداخلي.',
        highlights: [
          'التشغيل بظهر اليد يمنع انتقال العدوى ويقلل هدر المياه أثناء الغسل.',
          'الارتداد الميكانيكي الفوري بالنابض يوقف المياه لحظياً عند رفع اليد.',
        ],
      },
      valve_internals: {
        name: 'خرطوشة الصمام المحورية المزودة بنابض',
        shortLabel: 'خرطوشة الصمام',
        materialGrade: 'فولاذ مخروط AISI 304 ومطاط EPDM معالج بالبيروكسيد',
        finish: 'مقعد مرآتي مخروط CNC / مطاط EPDM مطفأ 70 Shore',
        dimensions: 'مجموعة محورية متراصة Ø24 × 56 مم',
        subComponents: [
          'حلقة إحكام مطاطية EPDM (عزل التجويف الداخلي)',
          'حلقة إحكام مسطحة من مطاط EPDM',
          'ساق مكبس مخروط CNC مع طوق إحكام مركزي',
          'نابض إرجاع حلزوني ضاغط من 6 لفات',
          'غطاء صمام أمامي سداسي مع نتوء مخروط',
        ],
        engineeringFunction:
          'خرطوشة محورية ذاتية الإغلاق تعزل ضغط شبكة المياه (3.0 بار) بإحكام. عند الضغط ينضغط النابض الحلزوني (k = 18.5 N/mm) ويرتفع طوق المكبس عن حلقة EPDM لمعايرة تدفق ثابت يبلغ 4.2 لتر/د.',
        highlights: [
          'يساعد ضغط الخط الهيدروليكي النابض لضمان إغلاق محكم خالٍ من التنقيط.',
          'الغطاء السداسي الأمامي يتيح فحص وصيانة الخرطوشة خلال أقل من 60 ثانية.',
        ],
      },
      side_lever: {
        name: 'ذراع التجاوز الجانبي وأدوات التثبيت',
        shortLabel: 'الذراع الجانبي',
        materialGrade: 'قضيب مطروق AISI 304 ومثبتات فئة A4-80',
        finish: 'ساتان مصقول + أسنان دقيقة القطع',
        dimensions: 'ذراع 84 × 11 × 4 مم · برغي سداسي M6×38',
        subComponents: [
          'ذراع تجاوز جانبي مع نتوء محوري بشكل حرف T',
          'برغي سداسي مسنن M6 مع صامولتي قفل سداسيتين',
        ],
        engineeringFunction:
          'يربط قضيب الدفع المنحني بكامة التشغيل الجانبية على جانب +X من جسم الصمام، موفراً تضخيماً ميكانيكياً للعزم وقفل تجاوز اختيارياً للتدفق المستمر.',
        highlights: [
          'صامولتا القفل المزدوجتان M6 تمنعان الارتخاء عبر أكثر من 250,000 دورة تشغيل.',
          'النتوء المحوري بشكل T يحافظ على تعشيق إيجابي دائم مع جلبة الربط.',
        ],
      },
      outlet_nozzle: {
        name: 'فوهة التصريف النحاسية المخروطة',
        shortLabel: 'الفوهة النحاسية',
        materialGrade: 'نحاس أصفر سهل التشغيل C36000',
        finish: 'نحاس طبيعي مخروط CNC سداسي الأضلاع',
        dimensions: 'سداسي 19 مم × ارتفاع 14 مم',
        subComponents: ['طرف تصريف نحاسي سداسي مخروط مع مهوّي تدفق طبقي'],
        engineeringFunction:
          'تُثبت باللولبة في المنفذ السفلي -Y لتنعيم التدفق إلى عمود مائي مهوّى خالٍ من الرذاذ بمعدل 4.2 لتر/د، مما يخفض استهلاك المياه بنحو 65% مقارنة بالصنابير التقليدية (12 لتر/د).',
        highlights: [
          'مقوم التدفق الطبقي يمنع تناثر المياه في الحوض عند ضغط 2.4–3.0 بار.',
          'الأسطح السداسية تتيح الفك السريع لإزالة الترسبات وصيانة محدد التدفق.',
        ],
      },
    },
  },
};
