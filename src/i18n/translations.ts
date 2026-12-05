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
    startButton: string;
    hint: string;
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
        'Sincere gratitude to INAPI (Algerian National Institute of Industrial Property) and Université Batna 1 — El Hadj Lakhdar for the kind invitation to present this invention at the exhibition.',
      inapiName: 'INAPI Algeria',
      batnaName: 'Université Batna 1 — El Hadj Lakhdar',
      startButton: 'START',
      hint: 'Click START to explore the interactive 3D CAD teardown & hydraulic simulation',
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
        'Sincères remerciements à l’INAPI (Institut National Algérien de la Propriété Industrielle) et à l’Université Batna 1 — El Hadj Lakhdar pour l’aimable invitation à présenter cette invention lors de l’exposition.',
      inapiName: 'INAPI Algérie',
      batnaName: 'Université Batna 1 — El Hadj Lakhdar',
      startButton: 'DÉMARRER',
      hint: 'Cliquez sur DÉMARRER pour explorer l’éclaté CAO 3D et la simulation hydraulique',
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
        'خالص الشكر والتقدير للمعهد الوطني الجزائري للملكية الصناعية (INAPI) وجامعة باتنة 1 — الحاج لخضر على الدعوة الكريمة لعرض هذا الاختراع في المعرض.',
      inapiName: 'INAPI الجزائر',
      batnaName: 'جامعة باتنة 1 — الحاج لخضر',
      startButton: 'ابدأ',
      hint: 'اضغط على ابدأ لاستكشاف التفكيك ثلاثي الأبعاد والمحاكاة الهيدروليكية',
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
