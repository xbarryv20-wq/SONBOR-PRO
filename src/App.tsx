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
import { FeaturesBenefitsView } from './components/FeaturesBenefitsView';
import { Language } from './i18n/translations';

const LANG_STORAGE_KEY = 'eco-flow-lang';

function isFeaturesViewActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return (
    params.get('view') === 'features' ||
    path === '/explore-features' ||
    window.location.hash === '#features'
  );
}

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'en' || paramLang === 'fr' || paramLang === 'ar') {
      return paramLang;
    }
  }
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
  const [showFeatures, setShowFeatures] = useState<boolean>(() => isFeaturesViewActive());
  const [language, setLanguage] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage restrictions
    }
  }, [language]);

  useEffect(() => {
    const syncRoute = () => {
      setShowFeatures(isFeaturesViewActive());
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get('lang');
      if (paramLang === 'en' || paramLang === 'fr' || paramLang === 'ar') {
        setLanguage(paramLang);
      }
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleOpenFeatures = useCallback(() => {
    setAutoTour(false);
    setShowFeatures(true);
    if (typeof window !== 'undefined') {
      const url = `/?view=features&lang=${language}`;
      window.history.pushState({ view: 'features', lang: language }, '', url);
    }
  }, [language]);

  const handleBackTo3d = useCallback(() => {
    setShowFeatures(false);
    if (typeof window !== 'undefined' && isFeaturesViewActive()) {
      window.history.pushState({ view: '3d' }, '', '/');
    }
  }, []);

  const handleLanguageChange = useCallback(
    (nextLang: Language) => {
      setLanguage(nextLang);
      if (typeof window !== 'undefined' && showFeatures) {
        window.history.replaceState(
          { view: 'features', lang: nextLang },
          '',
          `/?view=features&lang=${nextLang}`,
        );
      }
    },
    [showFeatures],
  );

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

  const handleSelectPreset = useCallback((presetKey: CameraPresetKey) => {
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
    setAutoTour(false);
    setActivePreset(null);
  }, []);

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
      } else if (e.code === 'Escape') {
        if (showFeatures) {
          handleBackTo3d();
          return;
        }
        setSelectedId(null);
      } else if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        const spec = SUB_ASSEMBLIES[idx];
        if (spec) handleSelectPart(spec.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackTo3d, handleSelectPart, showFeatures]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0b0d10]">
      {!webglInfo.supported || contextLost ? (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="max-w-md border border-white/15 bg-[#0a0e14] p-6 text-center">
            <p className="font-mono-tech text-xs tracking-wider text-[#38bdf8]">
              WEBGL CONTEXT UNAVAILABLE
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              3D CAD Viewport Requires WebGL2
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Hardware or software WebGL acceleration could not be initialized. Reload the page or
              enable WebGL in your browser settings.
            </p>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0">
          <Canvas
            shadows={!webglInfo.isSoftwareGl}
            dpr={webglInfo.isSoftwareGl ? 1 : [1, 2]}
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
            <StudioStage isSoftwareGl={webglInfo.isSoftwareGl} />
            <FaucetAssembly
              explodeTarget={explodeTarget}
              operatingMode={operatingMode}
              showHandGuide={showHandGuide}
              renderMode={renderMode}
              selectedId={selectedId}
              hoveredId={hoveredId}
              showCallouts={showCallouts}
              calloutButtonRefs={calloutButtonRefs}
              onSelectPart={(id) => handleSelectPart(id)}
              onHoverPart={setHoveredId}
              onLiveMetrics={handleLiveMetrics}
            />
            <CameraRig
              cameraGoal={cameraGoal}
              autoTour={autoTour}
              onUserInteract={handleUserInteract}
              isSoftwareGl={webglInfo.isSoftwareGl}
            />
          </Canvas>
        </div>
      )}

      {!showFeatures && (
        <CadHud
          language={language}
          onLanguageChange={handleLanguageChange}
          onOpenFeatures={handleOpenFeatures}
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
            setAutoTour(false);
            setExplodeTarget(val);
          }}
          onSelectOperatingMode={(mode) => {
            setAutoTour(false);
            setExplodeTarget(0);
            if (mode === 'mode1') {
              setShowHandGuide(true);
            }
            setOperatingMode(mode);
          }}
          onToggleHandGuide={() => setShowHandGuide((v) => !v)}
          onRenderModeChange={(mode) => {
            setAutoTour(false);
            setRenderMode(mode);
          }}
          onSelectPreset={handleSelectPreset}
          onToggleAutoTour={() => setAutoTour((v) => !v)}
          onSelectPart={handleSelectPart}
          onHoverPart={setHoveredId}
          onToggleCallouts={() => setShowCallouts((v) => !v)}
        />
      )}

      {showFeatures && (
        <FeaturesBenefitsView
          language={language}
          onLanguageChange={handleLanguageChange}
          onBackTo3d={handleBackTo3d}
        />
      )}
    </main>
  );
}
