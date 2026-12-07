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

export interface FeatureItem {
  number: string;
  heroStat: string;
  heroLabel: string;
  accent: 'cyan' | 'emerald' | 'amber';
  metric: string;
  title: string;
  description: string;
  isModeling?: boolean;
  modelingNote?: string;
}

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  qrWidget: {
    scanBadge: string;
    languagesHint: string;
    openBtn: string;
    enlargeTitle: string;
    modalTag: string;
    modalTitle: string;
    modalSubtitle: string;
    modalTargetLang: string;
    modalOpenFeatures: string;
    modalCopyUrl: string;
    modalCopied: string;
    modalClose: string;
  };
  featuresView: {
    sysTag: string;
    badge: string;
    title: string;
    subtitle: string;
    backTo3d: string;
    languageLabel: string;
    highlights: Array<{
      value: string;
      label: string;
    }>;
    sectionTag: string;
    sectionTitle: string;
    features: FeatureItem[];
    inventorLabel: string;
    inventorValue: string;
    ipBadge: string;
    ipStatus: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    dir: 'ltr',
    qrWidget: {
      scanBadge: 'SCAN FEATURES',
      languagesHint: 'EN · FR · عربي',
      openBtn: 'OPEN',
      enlargeTitle: 'Scan QR or tap to enlarge / open Features & Benefits in EN, FR & AR',
      modalTag: 'QR · TRILINGUAL PRODUCT BRIEF',
      modalTitle: 'Scan for Features & Benefits',
      modalSubtitle:
        'Point any smartphone camera at this QR code to open the complete Water Conservation & Engineering Features in English, French, or Arabic.',
      modalTargetLang: 'DEFAULT SCAN LANGUAGE',
      modalOpenFeatures: 'OPEN FEATURES & BENEFITS',
      modalCopyUrl: 'COPY LINK',
      modalCopied: 'COPIED',
      modalClose: 'Close QR modal',
    },
    featuresView: {
      sysTag: 'ECO-FLOW // HYDRAULIC-VALVE-01',
      badge: 'FEATURES & BENEFITS · EN / FR / AR',
      title: 'Water-Saving Single-Hand Mechanical Faucet',
      subtitle:
        'AISI 304 brushed stainless steel hydraulic faucet with integrated flat-base draining soap dish and dual-mode actuation.',
      backTo3d: '3D SIMULATOR',
      languageLabel: 'Select language',
      highlights: [
        { value: '50–70%', label: 'WATER SAVINGS' },
        { value: '3.5–4.5 L/min', label: 'AERATED FLOW' },
        { value: '0W · 0', label: 'ZERO ELECTRICITY' },
        { value: 'AISI 304', label: 'LEAD-FREE STEEL' },
      ],
      sectionTag: '01 · HYDRAULIC & MECHANICAL ADVANTAGES',
      sectionTitle: 'Features & Benefits',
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
      inventorLabel: 'INVENTOR',
      inventorValue: 'Ali Aoussedj — Algeria',
      ipBadge: 'PATENT PENDING · INAPI',
      ipStatus:
        'Patent application filed with INAPI (Institut National Algérien de la Propriété Industrielle).',
    },
  },

  fr: {
    dir: 'ltr',
    qrWidget: {
      scanBadge: 'SCANNER ATOUTS',
      languagesHint: 'EN · FR · عربي',
      openBtn: 'OUVRIR',
      enlargeTitle: 'Scanner le QR ou toucher pour agrandir / ouvrir en EN, FR et AR',
      modalTag: 'QR · FICHE PRODUIT TRILINGUE',
      modalTitle: 'Scanner pour les Fonctionnalités & Avantages',
      modalSubtitle:
        'Scannez ce QR code avec n’importe quel smartphone pour consulter toutes les fonctionnalités et économies d’eau en Français, Anglais ou Arabe.',
      modalTargetLang: 'LANGUE PAR DÉFAUT DU SCAN',
      modalOpenFeatures: 'VOIR FONCTIONNALITÉS & AVANTAGES',
      modalCopyUrl: 'COPIER LE LIEN',
      modalCopied: 'COPIÉ',
      modalClose: 'Fermer la fenêtre QR',
    },
    featuresView: {
      sysTag: 'ECO-FLOW // VANNE-HYDRAULIQUE-01',
      badge: 'FONCTIONNALITÉS & AVANTAGES · EN / FR / AR',
      title: 'Robinet Mécanique Économe en Eau à Une Main',
      subtitle:
        'Robinet hydraulique en acier inoxydable brossé AISI 304 avec porte-savon drainant à base plate et double mode d’actionnement.',
      backTo3d: 'SIMULATEUR 3D',
      languageLabel: 'Choisir la langue',
      highlights: [
        { value: '50–70 %', label: 'ÉCONOMIE D’EAU' },
        { value: '3,5–4,5 L/min', label: 'DÉBIT AÉRÉ' },
        { value: '0W · 0', label: 'ZÉRO ÉLECTRICITÉ' },
        { value: 'AISI 304', label: 'INOX SANS PLOMB' },
      ],
      sectionTag: '01 · ATOUTS HYDRAULIQUES & MÉCANIQUES',
      sectionTitle: 'Fonctionnalités & Avantages',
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
      inventorLabel: 'INVENTEUR',
      inventorValue: 'Ali Aoussedj — Algérie',
      ipBadge: 'DEMANDE DE BREVET · INAPI',
      ipStatus:
        'Demande de brevet déposée auprès de l’INAPI (Institut National Algérien de la Propriété Industrielle).',
    },
  },

  ar: {
    dir: 'rtl',
    qrWidget: {
      scanBadge: 'امسح الميزات',
      languagesHint: 'EN · FR · عربي',
      openBtn: 'فتح',
      enlargeTitle: 'امسح الرمز أو اضغط للتكبير / فتح الميزات والفوائد بثلاث لغات',
      modalTag: 'QR · بطاقة المنتج بثلاث لغات',
      modalTitle: 'امسح لعرض الميزات والفوائد',
      modalSubtitle:
        'وجّه كاميرا أي هاتف نحو رمز الاستجابة السريعة لفتح جميع ميزات توفير المياه والتفاصيل الهندسية بالعربية أو الفرنسية أو الإنجليزية.',
      modalTargetLang: 'اللغة الافتراضية عند المسح',
      modalOpenFeatures: 'فتح الميزات والفوائد',
      modalCopyUrl: 'نسخ الرابط',
      modalCopied: 'تم النسخ',
      modalClose: 'إغلاق نافذة الرمز',
    },
    featuresView: {
      sysTag: 'إيكو فلو // صمام-هيدروليكي-01',
      badge: 'الميزات والفوائد · EN / FR / AR',
      title: 'صنبور ميكانيكي موفر للمياه بيد واحدة',
      subtitle:
        'صنبور هيدروليكي من الفولاذ المقاوم للصدأ AISI 304 مع حامل صابون مدمج بقاعدة مسطحة ونظام تشغيل مزدوج.',
      backTo3d: 'المحاكي 3D',
      languageLabel: 'اختيار اللغة',
      highlights: [
        { value: '50–70%', label: 'توفير المياه' },
        { value: '3.5–4.5 ل/د', label: 'تدفق مهوّى' },
        { value: '0 واط · 0', label: 'دون كهرباء' },
        { value: 'AISI 304', label: 'فولاذ خالٍ من الرصاص' },
      ],
      sectionTag: '01 · المزايا الهيدروليكية والميكانيكية',
      sectionTitle: 'الميزات والفوائد',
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
      inventorLabel: 'المخترع',
      inventorValue: 'علي عوسج — الجزائر',
      ipBadge: 'طلب براءة اختراع · INAPI',
      ipStatus: 'طلب براءة اختراع مودع لدى المعهد الوطني الجزائري للملكية الصناعية (INAPI).',
    },
  },
};
