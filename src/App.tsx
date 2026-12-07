import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import {
  CAMERA_PRESETS,
  CameraPresetKey,
  RenderMode,
  SUB_ASSEMBLIES,
  SubAssemblyId,
} from './data/assemblyData';
import { StudioStage } from './components/StudioStage';
import { FaucetAssembly } from './components/FaucetAssembly';
import { CameraGoal, CameraRig } from './components/CameraRig';
import { CadHud } from './components/CadHud';
import { OperatingMode } from './components/CadHandGuide';
import { ExhibitionIntroOverlay } from './components/ExhibitionIntroOverlay';
import { FeaturesFullscreenView } from './components/FeaturesFullscreenView';
import { Language, TRANSLATIONS } from './i18n/translations';

const LANG_STORAGE_KEY = 'eco-flow-lang';
const THEME_STORAGE_KEY = 'eco-flow-theme';
const FEATURES_ROUTE = '/explore-features';

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'dark';
}

function isFeaturesRouteActive(): boolean {
  if (typeof window === 'undefined') return false;
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return (
    normalizedPath === FEATURES_ROUTE ||
    window.location.hash === `#${FEATURES_ROUTE}`
  );
}

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'en';
}

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export default function App() {
  const webglInfo = useMemo(() => detectSoftwareWebGL(), []);

  const [explodeTarget, setExplodeTarget] = useState<number>(0);
  const [liveExplode, setLiveExplode] = useState<number>(0);
  const [liveActuation, setLiveActuation] = useState<number>(0);

  const [operatingMode, setOperatingMode] = useState<OperatingMode>('idle');
  const [showHandGuide, setShowHandGuide] = useState<boolean>(true);
  const [renderMode, setRenderMode] = useState<RenderMode>('solid');
  const [activePreset, setActivePreset] = useState<CameraPresetKey | null>('iso');
  const [autoTour, setAutoTour] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<SubAssemblyId | null>(null);
  const [hoveredId, setHoveredId] = useState<SubAssemblyId | null>(null);
  const [showCallouts, setShowCallouts] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [showFeatures, setShowFeatures] = useState<boolean>(() => isFeaturesRouteActive());
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Sync client-side /explore-features route on browser Back / Forward navigation
  useEffect(() => {
    const syncRoute = () => {
      setShowFeatures(isFeaturesRouteActive());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    document.title = t.docTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.docTitle);
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write restrictions
    }
  }, [language, t.dir, t.docTitle]);

  const calloutButtonRefs = useRef<Record<SubAssemblyId, HTMLButtonElement | null>>({
    body: null,
    soap_dish: null,
    paddle_assembly: null,
    valve_internals: null,
    side_lever: null,
    outlet_nozzle: null,
  });

  const [cameraGoal, setCameraGoal] = useState<CameraGoal | null>(() => ({
    position: CAMERA_PRESETS.iso.position,
    target: CAMERA_PRESETS.iso.target,
    nonce: 0,
  }));

  const assemblyAnimationActiveRef = useRef<boolean>(false);

  const handleSelectPreset = useCallback((presetKey: CameraPresetKey) => {
    assemblyAnimationActiveRef.current = false;
    const preset = CAMERA_PRESETS[presetKey];
    setAutoTour(false);
    setActivePreset(presetKey);
    setCameraGoal((prev) => ({
      position: preset.position,
      target: preset.target,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }, []);

  const handleSelectPart = useCallback(
    (id: SubAssemblyId | null) => {
      assemblyAnimationActiveRef.current = false;
      setSelectedId(id);
      if (!id) return;
      const spec = SUB_ASSEMBLIES.find((s) => s.id === id);
      if (!spec) return;

      setAutoTour(false);
      setActivePreset(null);

      // Focus camera smoothly on part's current exploded position
      const ex = spec.explodeOffset[0] * explodeTarget;
      const ey = spec.explodeOffset[1] * explodeTarget;
      const ez = spec.explodeOffset[2] * explodeTarget;

      setCameraGoal((prev) => ({
        position: [
          spec.focusCameraOffset[0] + ex,
          spec.focusCameraOffset[1] + 0.25 + ey,
          spec.focusCameraOffset[2] + ez,
        ],
        target: [
          spec.focusTargetOffset[0] + ex,
          spec.focusTargetOffset[1] + 0.25 + ey,
          spec.focusTargetOffset[2] + ez,
        ],
        nonce: (prev?.nonce ?? 0) + 1,
      }));
    },
    [explodeTarget],
  );

  const handleUserInteract = useCallback(() => {
    assemblyAnimationActiveRef.current = false;
    setActivePreset(null);
  }, []);

  const navigateToFeatures = useCallback(() => {
    assemblyAnimationActiveRef.current = false;
    setAutoTour(false);
    setShowFeatures(true);
    if (typeof window !== 'undefined' && !isFeaturesRouteActive()) {
      window.history.pushState({ route: FEATURES_ROUTE }, '', FEATURES_ROUTE);
    }
  }, []);

  const navigateHome = useCallback(() => {
    setShowFeatures(false);
    if (typeof window !== 'undefined' && isFeaturesRouteActive()) {
      window.history.pushState({ route: '/' }, '', '/');
    }
  }, []);

  const handleStartExhibition = useCallback(() => {
    setShowFeatures(false);
    if (typeof window !== 'undefined' && isFeaturesRouteActive()) {
      window.history.pushState({ route: '/' }, '', '/');
    }
    if (hasStarted) {
      return;
    }
    setHasStarted(true);
    setActivePreset('iso');
    setExplodeTarget(1.0);
    assemblyAnimationActiveRef.current = true;
    setCameraGoal((prev) => ({
      position: CAMERA_PRESETS.iso.position,
      target: CAMERA_PRESETS.iso.target,
      nonce: (prev?.nonce ?? 0) + 1,
    }));

    let startTime: number | null = null;
    const duration = 2000;
    const animateAssembly = (timestamp: number) => {
      if (!assemblyAnimationActiveRef.current) return;
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = 1.0 * (1 - easeProgress);
      setExplodeTarget(currentVal);

      if (progress < 1 && assemblyAnimationActiveRef.current) {
        requestAnimationFrame(animateAssembly);
      } else {
        assemblyAnimationActiveRef.current = false;
      }
    };
    requestAnimationFrame(animateAssembly);
  }, [hasStarted]);

  const handleLiveMetrics = useCallback((actuation: number, explode: number) => {
    setLiveActuation(actuation);
    setLiveExplode(explode);
  }, []);

  // Auto-Tour state sequencer: cycles through flow actuation, X-ray cutaway, and full teardown
  useEffect(() => {
    if (!autoTour) return;

    let step = 0;
    const applyStep = (idx: number) => {
      switch (idx % 4) {
        case 0:
          setRenderMode('solid');
          setExplodeTarget(0);
          setOperatingMode('mode1');
          setCameraGoal((prev) => ({
            position: [2.85, 1.45, 3.35],
            target: [0, -0.15, 0.05],
            nonce: (prev?.nonce ?? 0) + 1,
            isAutoTourStop: true,
          }));
          break;
        case 1:
          setRenderMode('xray');
          setExplodeTarget(0);
          setOperatingMode('mode2');
          setCameraGoal((prev) => ({
            position: [2.5, 0.65, 2.75],
            target: [0, 0.1, 0.1],
            nonce: (prev?.nonce ?? 0) + 1,
            isAutoTourStop: true,
          }));
          break;
        case 2:
          setRenderMode('solid');
          setOperatingMode('idle');
          setExplodeTarget(1);
          setCameraGoal((prev) => ({
            position: [3.9, 2.1, 4.4],
            target: [0.35, 0.1, 0.65],
            nonce: (prev?.nonce ?? 0) + 1,
            isAutoTourStop: true,
          }));
          break;
        case 3:
          setRenderMode('solid');
          setOperatingMode('idle');
          setExplodeTarget(0);
          setCameraGoal((prev) => ({
            position: CAMERA_PRESETS.iso.position,
            target: CAMERA_PRESETS.iso.target,
            nonce: (prev?.nonce ?? 0) + 1,
            isAutoTourStop: true,
          }));
          break;
      }
    };

    applyStep(step);
    const timer = window.setInterval(() => {
      step += 1;
      applyStep(step);
    }, 5800);

    return () => window.clearInterval(timer);
  }, [autoTour]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (showFeatures) {
          navigateHome();
        }
        setSelectedId(null);
        return;
      }
      if (!hasStarted || showFeatures) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setAutoTour(false);
        setOperatingMode((m) => {
          const next = m === 'mode1' ? 'idle' : 'mode1';
          if (next === 'mode1') {
            setExplodeTarget(0);
            setShowHandGuide(true);
          }
          return next;
        });
      } else if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        const spec = SUB_ASSEMBLIES[idx];
        if (spec) handleSelectPart(spec.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectPart, hasStarted, navigateHome, showFeatures]);

  return (
    <main
      className={`relative w-screen h-screen overflow-hidden ${
        theme === 'light' ? 'bg-[#eef3f8]' : 'bg-[#0b0d10]'
      }`}
    >
      {!webglInfo.supported || contextLost ? (
        <div dir={t.dir} className="flex h-full w-full items-center justify-center p-6">
          <div
            className={`max-w-md p-6 text-center border ${
              theme === 'light'
                ? 'bg-white border-slate-300 shadow-xl text-slate-900'
                : 'bg-[#0a0e14] border-white/15 text-white'
            }`}
          >
            <p
              className={`font-mono-tech text-xs tracking-wider ${
                theme === 'light' ? 'text-sky-700' : 'text-[#38bdf8]'
              }`}
            >
              {t.webgl.tag}
            </p>
            <h2
              className={`mt-2 text-lg font-semibold ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}
            >
              {t.webgl.title}
            </h2>
            <p
              className={`mt-2 text-sm ${
                theme === 'light' ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {t.webgl.description}
            </p>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0">
          <Canvas
            shadows={!webglInfo.isSoftwareGl}
            dpr={webglInfo.isSoftwareGl ? 1 : [1, 2]}
            style={{ background: theme === 'light' ? '#eef3f8' : '#0b0d10' }}
            camera={{ position: [3.25, 1.85, 3.65], fov: 38, near: 0.1, far: 60 }}
            gl={{
              antialias: !webglInfo.isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.1,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener('webglcontextlost', (event) => {
                event.preventDefault();
                setContextLost(true);
              });
              canvas.addEventListener('webglcontextrestored', () => {
                setContextLost(false);
              });
            }}
            onPointerMissed={() => {
              setSelectedId(null);
            }}
          >
            <StudioStage isSoftwareGl={webglInfo.isSoftwareGl} theme={theme} />
            <FaucetAssembly
              explodeTarget={explodeTarget}
              operatingMode={operatingMode}
              showHandGuide={showHandGuide}
              renderMode={renderMode}
              selectedId={selectedId}
              hoveredId={hoveredId}
              showCallouts={hasStarted && showCallouts}
              calloutButtonRefs={calloutButtonRefs}
              onSelectPart={(id) => handleSelectPart(id)}
              onHoverPart={setHoveredId}
              onLiveMetrics={handleLiveMetrics}
            />
            <CameraRig
              cameraGoal={cameraGoal}
              autoTour={autoTour}
              ambientIntroOrbit={!hasStarted}
              onUserInteract={handleUserInteract}
              isSoftwareGl={webglInfo.isSoftwareGl}
            />
          </Canvas>
        </div>
      )}

      {!hasStarted && !showFeatures ? (
        <ExhibitionIntroOverlay
          language={language}
          theme={theme}
          onLanguageChange={setLanguage}
          onToggleTheme={toggleTheme}
          onStart={handleStartExhibition}
          onExploreFeatures={navigateToFeatures}
        />
      ) : hasStarted && !showFeatures ? (
        <CadHud
          language={language}
          theme={theme}
          onLanguageChange={setLanguage}
          onToggleTheme={toggleTheme}
          explodeTarget={explodeTarget}
          liveExplode={liveExplode}
          liveActuation={liveActuation}
          operatingMode={operatingMode}
          showHandGuide={showHandGuide}
          renderMode={renderMode}
          activePreset={activePreset}
          autoTour={autoTour}
          selectedId={selectedId}
          hoveredId={hoveredId}
          showCallouts={showCallouts}
          calloutButtonRefs={calloutButtonRefs}
          onExplodeChange={(val) => {
            assemblyAnimationActiveRef.current = false;
            setAutoTour(false);
            setExplodeTarget(val);
          }}
          onSelectOperatingMode={(mode) => {
            assemblyAnimationActiveRef.current = false;
            setAutoTour(false);
            setExplodeTarget(0);
            if (mode === 'mode1') {
              setShowHandGuide(true);
            }
            setOperatingMode(mode);
          }}
          onToggleHandGuide={() => {
            assemblyAnimationActiveRef.current = false;
            setShowHandGuide((v) => !v);
          }}
          onRenderModeChange={(mode) => {
            assemblyAnimationActiveRef.current = false;
            setAutoTour(false);
            setRenderMode(mode);
          }}
          onSelectPreset={handleSelectPreset}
          onToggleAutoTour={() => setAutoTour((v) => !v)}
          onSelectPart={handleSelectPart}
          onHoverPart={setHoveredId}
          onToggleCallouts={() => setShowCallouts((v) => !v)}
          onExploreFeatures={navigateToFeatures}
        />
      ) : null}

      <FeaturesFullscreenView
        language={language}
        open={showFeatures}
        hasStarted={hasStarted}
        theme={theme}
        onLanguageChange={setLanguage}
        onToggleTheme={toggleTheme}
        onBack={navigateHome}
        onStart3d={handleStartExhibition}
      />
    </main>
  );
}
