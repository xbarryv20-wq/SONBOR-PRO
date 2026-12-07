import { MutableRefObject, useMemo, useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Droplets,
  ExternalLink,
  Eye,
  Hand,
  Layers,
  Lock,
  Play,
  QrCode,
  Square,
  X,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  CameraPresetKey,
  RenderMode,
  SUB_ASSEMBLIES,
  SubAssemblyId,
  TOTAL_COMPONENT_COUNT,
} from '../data/assemblyData';
import { OperatingMode } from './CadHandGuide';
import { QrCodeSvg } from './QrCodeSvg';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface CadHudProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenFeatures: () => void;
  explodeTarget: number;
  liveExplode: number;
  liveActuation: number;
  operatingMode: OperatingMode;
  showHandGuide: boolean;
  renderMode: RenderMode;
  activePreset: CameraPresetKey | null;
  autoTour: boolean;
  selectedId: SubAssemblyId | null;
  hoveredId: SubAssemblyId | null;
  showCallouts: boolean;
  calloutButtonRefs: MutableRefObject<Record<SubAssemblyId, HTMLButtonElement | null>>;
  onExplodeChange: (value: number) => void;
  onSelectOperatingMode: (mode: OperatingMode) => void;
  onToggleHandGuide: () => void;
  onRenderModeChange: (mode: RenderMode) => void;
  onSelectPreset: (preset: CameraPresetKey) => void;
  onToggleAutoTour: () => void;
  onSelectPart: (id: SubAssemblyId | null) => void;
  onHoverPart: (id: SubAssemblyId | null) => void;
  onToggleCallouts: () => void;
}

export function CadHud({
  language,
  onLanguageChange,
  onOpenFeatures,
  explodeTarget,
  liveExplode,
  liveActuation,
  operatingMode,
  showHandGuide,
  renderMode,
  activePreset,
  autoTour,
  selectedId,
  hoveredId,
  showCallouts,
  calloutButtonRefs,
  onExplodeChange,
  onSelectOperatingMode,
  onToggleHandGuide,
  onRenderModeChange,
  onSelectPreset,
  onToggleAutoTour,
  onSelectPart,
  onHoverPart,
  onToggleCallouts,
}: CadHudProps) {
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const t = TRANSLATIONS[language];

  const featuresQrUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return `https://sonbor-pro.vercel.app/?view=features&lang=${language}`;
    }
    return `${window.location.origin}/?view=features&lang=${language}`;
  }, [language]);

  const handleCopyQrUrl = async () => {
    try {
      await navigator.clipboard.writeText(featuresQrUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const selectedSpec = selectedId
    ? SUB_ASSEMBLIES.find((item) => item.id === selectedId) ?? null
    : null;

  // Derived hydraulic telemetry
  const effectiveFlow = liveActuation * Math.max(0, 1 - liveExplode * 1.35);
  const flowLpm = (effectiveFlow * 4.2).toFixed(1);
  const chamberBar = (3.0 - effectiveFlow * 0.6).toFixed(1);
  const springLoadN = (18.5 + liveActuation * 8.3).toFixed(1);
  const teardownPct = Math.round(liveExplode * 100);

  return (
    <>
      {/* Projected 3D CAD Callout Pins Layer */}
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {SUB_ASSEMBLIES.map((spec) => {
          const isSelected = selectedId === spec.id;
          const isHovered = hoveredId === spec.id;
          return (
            <button
              key={spec.id}
              ref={(el) => {
                if (el && !calloutButtonRefs.current[spec.id]) {
                  el.style.opacity = '0';
                  el.style.pointerEvents = 'none';
                  el.style.transform = 'translate3d(-9999px, -9999px, 0)';
                }
                calloutButtonRefs.current[spec.id] = el;
              }}
              type="button"
              onClick={() => onSelectPart(spec.id)}
              onMouseEnter={() => onHoverPart(spec.id)}
              onMouseLeave={() => onHoverPart(null)}
              className={`group absolute top-0 left-0 flex items-center gap-1.5 px-1.5 py-0.5 border font-mono-tech text-[10px] tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0ea5e9] text-[#05080c] border-[#bae6fd] shadow-[0_0_12px_rgba(56,189,248,0.65)]'
                  : isHovered
                    ? 'bg-[#0b1118]/95 text-[#38bdf8] border-[#38bdf8]'
                    : 'bg-[#0a0e14]/90 text-slate-200 border-white/25 hover:border-[#38bdf8] hover:text-[#38bdf8]'
              }`}
              title={spec.name}
            >
              <span className="font-bold">{spec.calloutNumber}</span>
              <span
                className={`hidden sm:inline text-[9px] uppercase ${
                  isSelected
                    ? 'text-[#05080c] font-semibold'
                    : 'text-slate-400 group-hover:text-[#7dd3fc]'
                }`}
              >
                {spec.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-3 sm:p-5">
      {/* =================================================================
          TOP BAR: TOP-LEFT QR CODE + SYSTEM HEADER (LEFT) + CONTROLS (RIGHT)
         ================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
        {/* Top-Left Cluster: Scannable QR Code + System Header */}
        <div className="pointer-events-auto flex items-stretch gap-2.5 max-w-2xl">
          {/* Top-Left QR Code Card for Trilingual Features & Benefits */}
          <div className="bg-[#0a0e14]/92 border border-[#38bdf8]/40 p-2 flex flex-col items-center justify-between gap-1.5 shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              title={t.qrWidget.enlargeTitle}
              aria-label={t.qrWidget.enlargeTitle}
              className="bg-white p-1 rounded-[2px] hover:ring-2 hover:ring-[#38bdf8] transition-all cursor-pointer"
            >
              <QrCodeSvg
                value={featuresQrUrl}
                className="w-14 h-14 sm:w-[72px] sm:h-[72px]"
                title={t.qrWidget.scanBadge}
              />
            </button>

            <div className="text-center leading-tight">
              <div className="font-mono-tech text-[8.5px] font-semibold tracking-wider text-[#38bdf8]">
                {t.qrWidget.scanBadge}
              </div>
              <div className="font-mono-tech text-[8px] text-slate-300 mt-0.5">
                {t.qrWidget.languagesHint}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFeatures}
              className="w-full flex items-center justify-center gap-1 px-1.5 py-1 bg-[#111926] hover:bg-[#172538] border border-[#38bdf8]/45 text-[#7dd3fc] hover:text-white font-mono-tech text-[8.5px] font-semibold tracking-wider transition-colors cursor-pointer"
            >
              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
              <span>{t.qrWidget.openBtn}</span>
            </button>
          </div>

          {/* System Header */}
          <header className="bg-[#0a0e14]/90 border border-white/12 px-3.5 py-2.5 sm:px-4 sm:py-3 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 mb-2">
              <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#38bdf8] truncate">
                SYS // HYDRAULIC-VALVE-01
              </span>
              <span className="font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider text-slate-400 shrink-0">
                REV 2.4 · CAD TEARDOWN
              </span>
            </div>

            <h1 className="text-xs sm:text-base font-bold tracking-wide text-slate-100 leading-tight">
              ECO-FLOW SOAP-INTEGRATED FAUCET
            </h1>
            <p className="font-mono-tech text-[9.5px] sm:text-[11px] tracking-wider text-slate-400 mt-0.5">
              AISI 304 STAINLESS STEEL • SINGLE-HAND PUSH ACTUATION
            </p>

            {/* Live Telemetry Bar */}
            <div className="mt-2.5 pt-2 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono-tech text-[10.5px] sm:text-[11px]">
              <div>
                <span className="text-slate-500 block text-[9px] tracking-wider">FLOW RATE</span>
                <span className={effectiveFlow > 0.05 ? 'text-[#38bdf8] font-semibold' : 'text-slate-200'}>
                  {flowLpm} L/MIN
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] tracking-wider">CHAMBER</span>
                <span className="text-slate-200">{chamberBar} BAR</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] tracking-wider">SPRING LOAD</span>
                <span className={liveActuation > 0.1 ? 'text-[#f59e0b] font-semibold' : 'text-slate-200'}>
                  {springLoadN} N
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] tracking-wider">TEARDOWN</span>
                <span className="text-slate-200">
                  {teardownPct}% <span className="text-[#38bdf8] text-[10px]">· ~65% SAVED</span>
                </span>
              </div>
            </div>
          </header>
        </div>

        {/* Top-Right View & Render Controls */}
        <div className="pointer-events-auto flex flex-col items-start lg:items-end gap-2">
          {/* Render Modes */}
          <div className="flex flex-wrap items-center bg-[#0a0e14]/90 border border-white/12 p-1 gap-1">
            {(
              [
                { id: 'solid', label: 'SOLID PBR' },
                { id: 'xray', label: 'X-RAY CUTAWAY' },
                { id: 'wireframe', label: 'CAD WIREFRAME' },
              ] as const
            ).map((mode) => {
              const active = renderMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onRenderModeChange(mode.id)}
                  className={`px-2.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#38bdf8] text-[#05080c] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {/* Camera Presets + Callouts + Auto-Tour */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-[#0a0e14]/90 border border-white/12 p-1 gap-1">
              <span className="px-1.5 text-slate-500 flex items-center" title="Camera Viewpoints">
                <Camera className="w-3.5 h-3.5" />
              </span>
              {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => {
                const preset = CAMERA_PRESETS[key];
                const active = activePreset === key && !autoTour;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectPreset(key)}
                    className={`px-2 py-1 font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white/15 text-[#38bdf8] border border-[#38bdf8]/50'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleCallouts}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                showCallouts
                  ? 'bg-[#0a0e14]/90 border-[#38bdf8]/60 text-[#38bdf8]'
                  : 'bg-[#0a0e14]/90 border-white/12 text-slate-400 hover:text-slate-200'
              }`}
              title="Toggle 3D CAD Callout Pins"
            >
              <Eye className="w-3.5 h-3.5" />
              PINS
            </button>

            <button
              type="button"
              onClick={onToggleAutoTour}
              className={`flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                autoTour
                  ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fbbf24] font-semibold'
                  : 'bg-[#0a0e14]/90 border-white/12 text-slate-300 hover:text-white hover:border-white/30'
              }`}
            >
              {autoTour ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              AUTO-TOUR
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================
          MIDDLE RIGHT: PART SPECIFICATION INSPECTOR (WHEN SELECTED)
         ================================================================= */}
      {selectedSpec && (
        <aside className="pointer-events-auto self-end my-auto w-full max-w-[335px] bg-[#0a0e14]/92 border border-white/15 p-4 max-h-[54vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2.5">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#38bdf8]">
                <span>PART {selectedSpec.calloutNumber}</span>
                <span className="text-slate-600">/</span>
                <span className="text-slate-400">{selectedSpec.partId}</span>
              </div>
              <h2 className="text-sm font-semibold text-white mt-1 leading-snug">
                {selectedSpec.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectPart(null)}
              className="p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close part inspector"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Sub-Assembly Index Strip */}
          <div className="flex items-center gap-1 py-2 border-b border-white/10">
            {SUB_ASSEMBLIES.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => onSelectPart(part.id)}
                className={`flex-1 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                  part.id === selectedSpec.id
                    ? 'bg-[#38bdf8] text-[#05080c] border-[#38bdf8] font-bold'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
                title={part.name}
              >
                {part.calloutNumber}
              </button>
            ))}
          </div>

          <dl className="mt-3 space-y-2 text-xs">
            <div>
              <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                MATERIAL GRADE
              </dt>
              <dd className="text-slate-200 font-medium">{selectedSpec.materialGrade}</dd>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                  SURFACE FINISH
                </dt>
                <dd className="text-slate-300 text-[11px]">{selectedSpec.finish}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                  DIMENSIONS
                </dt>
                <dd className="font-mono-tech text-slate-300 text-[11px]">
                  {selectedSpec.dimensions}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-3 pt-2.5 border-t border-white/10">
            <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1">
              ENGINEERING FUNCTION
            </div>
            <p className="text-[12px] leading-relaxed text-slate-300">
              {selectedSpec.engineeringFunction}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/10">
            <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1.5">
              INCLUDED SUB-COMPONENTS ({selectedSpec.componentCount})
            </div>
            <ul className="space-y-1 text-[11px] text-slate-300">
              {selectedSpec.subComponents.map((sub) => (
                <li key={sub} className="flex items-start gap-2">
                  <span className="font-mono-tech text-[#38bdf8] text-[10px] mt-0.5">›</span>
                  <span>{sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}

      {/* =================================================================
          BOTTOM CONTROL DOCK: PUSH VALVE + EXPLODED TEARDOWN SCRUBBER
         ================================================================= */}
      <div className="pointer-events-auto mx-auto w-full max-w-5xl flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#0a0e14]/90 border border-b-0 border-white/12 font-mono-tech text-[10px] tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" /> SHOW CONTROLS
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" /> HIDE HUD
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-[#0a0e14]/92 border border-white/12 p-3 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-3 sm:gap-4">
            {/* 3-Button Mode & 3D Hand Guide Control Group */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onSelectOperatingMode(operatingMode === 'mode1' ? 'idle' : 'mode1')
                }
                className={`flex items-center justify-center gap-1.5 px-3 py-2 border font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  operatingMode === 'mode1'
                    ? 'bg-[#38bdf8] text-[#05080c] border-[#bae6fd] shadow-[0_0_14px_rgba(56,189,248,0.4)]'
                    : 'bg-[#111722] text-slate-200 border-[#38bdf8]/40 hover:border-[#38bdf8] hover:bg-[#162030]'
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>MODE 1: PUSH (1-HAND)</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onSelectOperatingMode(operatingMode === 'mode2' ? 'idle' : 'mode2')
                }
                className={`flex items-center justify-center gap-1.5 px-3 py-2 border font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  operatingMode === 'mode2'
                    ? 'bg-[#f59e0b] text-[#05080c] border-[#fde68a] shadow-[0_0_14px_rgba(245,158,11,0.4)]'
                    : 'bg-[#111722] text-slate-200 border-white/20 hover:border-[#f59e0b]/70 hover:text-white'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>MODE 2: CONTINUOUS FLOW</span>
              </button>

              <button
                type="button"
                onClick={onToggleHandGuide}
                title={
                  explodeTarget > 0.005
                    ? '3D Hand Guide automatically hides during Exploded Teardown (>0%)'
                    : 'Toggle translucent 3D ergonomic hand demonstration'
                }
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 border font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  showHandGuide
                    ? explodeTarget > 0.005
                      ? 'bg-[#0f1722] text-slate-400 border-white/20'
                      : 'bg-[#0ea5e9]/20 text-[#7dd3fc] border-[#38bdf8]/70 font-semibold'
                    : 'bg-[#0a0e14] text-slate-400 border-white/15 hover:text-slate-200 hover:border-white/30'
                }`}
              >
                <Hand className="w-3.5 h-3.5" />
                <span>
                  {showHandGuide
                    ? explodeTarget > 0.005
                      ? '3D HAND: AUTO-OFF'
                      : '3D HAND: ON'
                    : '3D HAND: OFF'}
                </span>
              </button>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-9 bg-white/10 shrink-0" />

            {/* Full-Width Exploded Teardown Scrubber */}
            <div className="flex-1 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] tracking-wider">
                <div className="flex items-center gap-2 text-slate-300">
                  <Layers className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>EXPLODED TEARDOWN</span>
                  <span className="text-[#38bdf8] font-bold">
                    {Math.round(explodeTarget * 100)}%
                  </span>
                </div>
                <span className="text-slate-400">{TOTAL_COMPONENT_COUNT} COMPONENTS</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onExplodeChange(0)}
                  className={`px-2 py-1 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    explodeTarget < 0.02
                      ? 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                      : 'border-white/12 text-slate-400 hover:text-white hover:border-white/25'
                  }`}
                >
                  ASSEMBLED [0%]
                </button>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(explodeTarget * 100)}
                  onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
                  aria-label="Exploded teardown percentage"
                  className="cad-slider flex-1"
                />

                <button
                  type="button"
                  onClick={() => onExplodeChange(1)}
                  className={`px-2 py-1 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    explodeTarget > 0.98
                      ? 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                      : 'border-white/12 text-slate-400 hover:text-white hover:border-white/25'
                  }`}
                >
                  EXPLODED [100%]
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>

      {/* =================================================================
          ENLARGED TRILINGUAL QR SCAN MODAL
         ================================================================= */}
      {qrModalOpen && (
        <div
          dir={t.dir}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#0a0e14] border border-[#38bdf8]/45 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#38bdf8]">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{t.qrWidget.modalTag}</span>
                </div>
                <h2 className="mt-1 text-base sm:text-lg font-bold text-white">
                  {t.qrWidget.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                aria-label={t.qrWidget.modalClose}
                className="p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.qrWidget.modalSubtitle}
            </p>

            {/* Target Language Switcher */}
            <div className="mt-4">
              <div className="font-mono-tech text-[9.5px] tracking-wider text-slate-400 mb-1.5">
                {t.qrWidget.modalTargetLang}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onLanguageChange(opt.code)}
                      className={`py-1.5 px-2 border font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#38bdf8] text-[#05080c] border-[#bae6fd] font-bold'
                          : 'bg-[#111722] text-slate-300 border-white/15 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {opt.code === 'ar' ? 'عربي (AR)' : `${opt.shortLabel} · ${opt.nativeLabel}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Large High-Contrast Scannable QR Code */}
            <div className="mt-4 flex flex-col items-center justify-center bg-[#06090e] border border-white/10 p-4">
              <div className="bg-white p-3 rounded-[3px] shadow-lg">
                <QrCodeSvg
                  value={featuresQrUrl}
                  className="w-44 h-44 sm:w-52 sm:h-52"
                  title={t.qrWidget.modalTitle}
                />
              </div>
              <div
                dir="ltr"
                className="mt-2.5 font-mono-tech text-[10px] text-slate-400 break-all text-center max-w-full"
              >
                {featuresQrUrl}
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => {
                  setQrModalOpen(false);
                  onOpenFeatures();
                }}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#05080c] font-mono-tech text-[11px] font-bold tracking-wider transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.qrWidget.modalOpenFeatures}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyQrUrl}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#111722] hover:bg-[#162030] border border-white/20 text-slate-200 font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">{t.qrWidget.modalCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.qrWidget.modalCopyUrl}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
