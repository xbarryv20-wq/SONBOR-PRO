import { MutableRefObject, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Droplets,
  Eye,
  Globe,
  Hand,
  Layers,
  Lock,
  Play,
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
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface CadHudProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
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
  const [mobileMetricsOpen, setMobileMetricsOpen] = useState(false);

  const t = TRANSLATIONS[language];
  const isRtl = t.dir === 'rtl';

  const selectedSpec = selectedId
    ? SUB_ASSEMBLIES.find((item) => item.id === selectedId) ?? null
    : null;
  const selectedPartText = selectedSpec ? t.parts[selectedSpec.id] : null;

  // Derived hydraulic telemetry
  const effectiveFlow = liveActuation * Math.max(0, 1 - liveExplode * 1.35);
  const flowLpm = (effectiveFlow * 4.2).toFixed(1);
  const chamberBar = (3.0 - effectiveFlow * 0.6).toFixed(1);
  const springLoadN = (18.5 + liveActuation * 8.3).toFixed(1);
  const teardownPct = Math.round(liveExplode * 100);

  return (
    <>
      {/* Projected 3D CAD Callout Pins Layer (always LTR coordinates for 3D->2D projection accuracy) */}
      <div dir="ltr" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {SUB_ASSEMBLIES.map((spec) => {
          const isSelected = selectedId === spec.id;
          const isHovered = hoveredId === spec.id;
          const partText = t.parts[spec.id];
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
              dir={t.dir}
              type="button"
              onClick={() => onSelectPart(spec.id)}
              onMouseEnter={() => onHoverPart(spec.id)}
              onMouseLeave={() => onHoverPart(null)}
              className={`group absolute top-0 left-0 flex items-center gap-1 sm:gap-1.5 px-1 sm:px-1.5 py-0.5 border font-mono-tech text-[9px] sm:text-[10px] tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0ea5e9] text-[#05080c] border-[#bae6fd] shadow-[0_0_12px_rgba(56,189,248,0.65)]'
                  : isHovered
                    ? 'bg-[#0b1118]/95 text-[#38bdf8] border-[#38bdf8]'
                    : 'bg-[#0a0e14]/90 text-slate-200 border-white/25 hover:border-[#38bdf8] hover:text-[#38bdf8]'
              }`}
              title={partText.name}
            >
              <span className="font-bold">{spec.calloutNumber}</span>
              <span
                className={`hidden md:inline text-[9px] uppercase ${
                  isSelected
                    ? 'text-[#05080c] font-semibold'
                    : 'text-slate-400 group-hover:text-[#7dd3fc]'
                }`}
              >
                {partText.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div
        dir={t.dir}
        className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between gap-2 hud-safe-pad"
      >
        {/* =================================================================
            TOP BAR: SYSTEM HEADER + VIEW, LANGUAGE & RENDER CONTROLS
           ================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-2 sm:gap-3 min-w-0">
          {/* System Header */}
          <header className="pointer-events-auto bg-[#0a0e14]/90 border border-white/12 px-3 py-2 sm:px-4 sm:py-3 w-full lg:max-w-xl">
            <div className="flex items-center justify-between gap-2 sm:gap-4 border-b border-white/10 pb-1.5 sm:pb-2 mb-1.5 sm:mb-2">
              <span className="font-mono-tech text-[9.5px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[#38bdf8] truncate">
                {t.header.sysTag}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono-tech text-[9px] sm:text-[10px] tracking-wider text-slate-400 hidden sm:inline">
                  {t.header.revTag}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMetricsOpen((v) => !v)}
                  className="sm:hidden flex items-center gap-1 px-1.5 py-0.5 border border-white/15 bg-white/5 font-mono-tech text-[9px] text-slate-300 cursor-pointer"
                >
                  {mobileMetricsOpen ? t.header.hideTelemetry : t.header.showTelemetry}
                  {mobileMetricsOpen ? (
                    <ChevronUp className="w-2.5 h-2.5" />
                  ) : (
                    <ChevronDown className="w-2.5 h-2.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <h1 className="text-xs sm:text-base font-bold tracking-wide text-slate-100 leading-tight">
                {t.header.title}
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 border border-[#38bdf8]/65 bg-[#0ea5e9]/20 font-mono-tech text-xs sm:text-sm font-bold tracking-wider text-[#bae6fd] whitespace-nowrap shadow-[0_0_12px_rgba(56,189,248,0.18)]">
                {t.header.credit}
              </span>
            </div>
            <p className="font-mono-tech text-[9.5px] sm:text-[11px] tracking-wider text-slate-400 mt-0.5 truncate">
              {t.header.subtitle}
            </p>

            {/* Live Telemetry Bar (always visible on sm+, toggleable on mobile phones) */}
            <div
              className={`${
                mobileMetricsOpen ? 'grid' : 'hidden sm:grid'
              } mt-2 sm:mt-2.5 pt-2 border-t border-white/10 grid-cols-2 sm:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono-tech text-[10px] sm:text-[11px]`}
            >
              <div>
                <span className="text-slate-500 block text-[8.5px] sm:text-[9px] tracking-wider">
                  {t.header.flowRate}
                </span>
                <span
                  className={effectiveFlow > 0.05 ? 'text-[#38bdf8] font-semibold' : 'text-slate-200'}
                >
                  {flowLpm} {t.header.flowUnit}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[8.5px] sm:text-[9px] tracking-wider">
                  {t.header.chamber}
                </span>
                <span className="text-slate-200">
                  {chamberBar} {t.header.barUnit}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[8.5px] sm:text-[9px] tracking-wider">
                  {t.header.springLoad}
                </span>
                <span
                  className={liveActuation > 0.1 ? 'text-[#f59e0b] font-semibold' : 'text-slate-200'}
                >
                  {springLoadN} {t.header.newtonUnit}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[8.5px] sm:text-[9px] tracking-wider">
                  {t.header.teardown}
                </span>
                <span className="text-slate-200">
                  {teardownPct}%{' '}
                  <span className="text-[#38bdf8] text-[9px] sm:text-[10px]">
                    {t.header.savedBadge}
                  </span>
                </span>
              </div>
            </div>
          </header>

          {/* View, Language & Render Controls */}
          <div className="pointer-events-auto flex flex-col items-start lg:items-end gap-1.5 sm:gap-2 max-w-full min-w-0">
            {/* Row 1: Language Switcher + Render Modes (horizontally scrollable on narrow mobile) */}
            <div className="flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto no-scrollbar pb-0.5">
              <div
                className="flex items-center bg-[#0a0e14]/90 border border-white/12 p-0.5 sm:p-1 gap-0.5 sm:gap-1 shrink-0"
                role="group"
                aria-label={t.controls.languageLabel}
                title={t.controls.languageLabel}
              >
                <span className="px-1 sm:px-1.5 text-slate-500 flex items-center">
                  <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onLanguageChange(opt.code)}
                      className={`px-1.5 sm:px-2 py-1 font-mono-tech text-[9.5px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#38bdf8] text-[#05080c] font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                      title={opt.nativeLabel}
                    >
                      {opt.code === 'ar' ? 'عربي' : opt.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center bg-[#0a0e14]/90 border border-white/12 p-0.5 sm:p-1 gap-0.5 sm:gap-1 shrink-0">
                {(
                  [
                    { id: 'solid', label: t.controls.renderModes.solid },
                    { id: 'xray', label: t.controls.renderModes.xray },
                    { id: 'wireframe', label: t.controls.renderModes.wireframe },
                  ] as const
                ).map((mode) => {
                  const active = renderMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => onRenderModeChange(mode.id)}
                      className={`px-2 sm:px-2.5 py-1 sm:py-1.5 font-mono-tech text-[9.5px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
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
            </div>

            {/* Row 2: Camera Presets + Callouts + Auto-Tour (horizontally scrollable on narrow mobile) */}
            <div className="flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto no-scrollbar">
              <div className="flex items-center bg-[#0a0e14]/90 border border-white/12 p-0.5 sm:p-1 gap-0.5 sm:gap-1 shrink-0">
                <span
                  className="px-1 sm:px-1.5 text-slate-500 flex items-center"
                  title={t.controls.cameraTooltip}
                >
                  <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => {
                  const active = activePreset === key && !autoTour;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onSelectPreset(key)}
                      className={`px-1.5 sm:px-2 py-1 font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white/15 text-[#38bdf8] border border-[#38bdf8]/50'
                          : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {t.controls.presets[key]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onToggleCallouts}
                className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 border font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showCallouts
                    ? 'bg-[#0a0e14]/90 border-[#38bdf8]/60 text-[#38bdf8]'
                    : 'bg-[#0a0e14]/90 border-white/12 text-slate-400 hover:text-slate-200'
                }`}
                title={t.controls.pinsTooltip}
              >
                <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {t.controls.pins}
              </button>

              <button
                type="button"
                onClick={onToggleAutoTour}
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 border font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  autoTour
                    ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fbbf24] font-semibold'
                    : 'bg-[#0a0e14]/90 border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                }`}
              >
                {autoTour ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {t.controls.autoTour}
              </button>
            </div>
          </div>
        </div>

        {/* =================================================================
            MIDDLE: PART SPECIFICATION INSPECTOR (WHEN SELECTED)
           ================================================================= */}
        {selectedSpec && selectedPartText && (
          <aside className="pointer-events-auto self-center sm:self-end my-auto w-full sm:max-w-[345px] bg-[#0a0e14]/94 border border-white/15 p-3 sm:p-4 max-h-[30vh] sm:max-h-[54vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#38bdf8]">
                  <span>
                    {t.inspector.partPrefix} {selectedSpec.calloutNumber}
                  </span>
                  <span className="text-slate-600">/</span>
                  <span className="text-slate-400" dir="ltr">
                    {selectedSpec.partId}
                  </span>
                </div>
                <h2 className="text-xs sm:text-sm font-semibold text-white mt-0.5 sm:mt-1 leading-snug">
                  {selectedPartText.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectPart(null)}
                className="p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={t.inspector.closeAria}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Sub-Assembly Index Strip */}
            <div className="flex items-center gap-1 py-1.5 sm:py-2 border-b border-white/10">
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
                  title={t.parts[part.id].name}
                >
                  {part.calloutNumber}
                </button>
              ))}
            </div>

            <dl className="mt-2.5 sm:mt-3 space-y-2 text-xs">
              <div>
                <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                  {t.inspector.materialGrade}
                </dt>
                <dd className="text-slate-200 font-medium text-[11px] sm:text-xs">
                  {selectedPartText.materialGrade}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                    {t.inspector.surfaceFinish}
                  </dt>
                  <dd className="text-slate-300 text-[10.5px] sm:text-[11px]">
                    {selectedPartText.finish}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                    {t.inspector.dimensions}
                  </dt>
                  <dd className="font-mono-tech text-slate-300 text-[10.5px] sm:text-[11px]">
                    {selectedPartText.dimensions}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-2.5 sm:mt-3 pt-2 border-t border-white/10">
              <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1">
                {t.inspector.engineeringFunction}
              </div>
              <p className="text-[11px] sm:text-[12px] leading-relaxed text-slate-300">
                {selectedPartText.engineeringFunction}
              </p>
            </div>

            <div className="mt-2.5 sm:mt-3 pt-2 border-t border-white/10">
              <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1.5">
                {t.inspector.subComponentsTitle} ({selectedSpec.componentCount})
              </div>
              <ul className="space-y-1 text-[10.5px] sm:text-[11px] text-slate-300">
                {selectedPartText.subComponents.map((sub) => (
                  <li key={sub} className="flex items-start gap-2">
                    <span className="font-mono-tech text-[#38bdf8] text-[10px] mt-0.5">
                      {isRtl ? '‹' : '›'}
                    </span>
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
            className="flex items-center gap-1.5 px-3 py-1 bg-[#0a0e14]/90 border border-b-0 border-white/12 font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> {t.dock.showControls}
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> {t.dock.hideHud}
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="w-full bg-[#0a0e14]/92 border border-white/12 p-2.5 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 sm:gap-4">
              {/* 3-Button Mode & 3D Hand Guide Control Group */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectOperatingMode(operatingMode === 'mode1' ? 'idle' : 'mode1')
                  }
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 border font-mono-tech text-[9.5px] sm:text-[11px] font-semibold tracking-wider transition-all cursor-pointer truncate ${
                    operatingMode === 'mode1'
                      ? 'bg-[#38bdf8] text-[#05080c] border-[#bae6fd] shadow-[0_0_14px_rgba(56,189,248,0.4)]'
                      : 'bg-[#111722] text-slate-200 border-[#38bdf8]/40 hover:border-[#38bdf8] hover:bg-[#162030]'
                  }`}
                >
                  <Droplets className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">{t.dock.mode1}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectOperatingMode(operatingMode === 'mode2' ? 'idle' : 'mode2')
                  }
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 border font-mono-tech text-[9.5px] sm:text-[11px] font-semibold tracking-wider transition-all cursor-pointer truncate ${
                    operatingMode === 'mode2'
                      ? 'bg-[#f59e0b] text-[#05080c] border-[#fde68a] shadow-[0_0_14px_rgba(245,158,11,0.4)]'
                      : 'bg-[#111722] text-slate-200 border-white/20 hover:border-[#f59e0b]/70 hover:text-white'
                  }`}
                >
                  <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">{t.dock.mode2}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleHandGuide}
                  title={
                    explodeTarget > 0.005 ? t.dock.handAutoOffTooltip : t.dock.handToggleTooltip
                  }
                  className={`col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:py-2 border font-mono-tech text-[9.5px] sm:text-[11px] tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    showHandGuide
                      ? explodeTarget > 0.005
                        ? 'bg-[#0f1722] text-slate-400 border-white/20'
                        : 'bg-[#0ea5e9]/20 text-[#7dd3fc] border-[#38bdf8]/70 font-semibold'
                      : 'bg-[#0a0e14] text-slate-400 border-white/15 hover:text-slate-200 hover:border-white/30'
                  }`}
                >
                  <Hand className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>
                    {showHandGuide
                      ? explodeTarget > 0.005
                        ? t.dock.handAutoOff
                        : t.dock.handOn
                      : t.dock.handOff}
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-px h-9 bg-white/10 shrink-0" />

              {/* Full-Width Exploded Teardown Scrubber */}
              <div className="flex-1 flex flex-col gap-1 sm:gap-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-slate-300">
                    <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#38bdf8] shrink-0" />
                    <span className="truncate">{t.dock.explodedTeardown}</span>
                    <span className="text-[#38bdf8] font-bold">
                      {Math.round(explodeTarget * 100)}%
                    </span>
                  </div>
                  <span className="text-slate-400 whitespace-nowrap">
                    {TOTAL_COMPONENT_COUNT} {t.dock.componentsSuffix}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => onExplodeChange(0)}
                    className={`px-1.5 sm:px-2 py-1 border font-mono-tech text-[9px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      explodeTarget < 0.02
                        ? 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                        : 'border-white/12 text-slate-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {t.dock.assembledBtn}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round(explodeTarget * 100)}
                    onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
                    aria-label={t.dock.sliderAria}
                    className="cad-slider flex-1 min-w-0"
                  />

                  <button
                    type="button"
                    onClick={() => onExplodeChange(1)}
                    className={`px-1.5 sm:px-2 py-1 border font-mono-tech text-[9px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      explodeTarget > 0.98
                        ? 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                        : 'border-white/12 text-slate-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {t.dock.explodedBtn}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
