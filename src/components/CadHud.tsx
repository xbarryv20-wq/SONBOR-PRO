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
  Moon,
  Play,
  Square,
  Sun,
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
import { CalloutPinsLayer } from './CalloutPinsLayer';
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
  onExploreFeatures: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function CadHud({
  language,
  onLanguageChange,
  explodeTarget,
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
  onExploreFeatures,
  theme,
  onToggleTheme,
}: CadHudProps) {
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const t = TRANSLATIONS[language];
  const isRtl = t.dir === 'rtl';

  const selectedSpec = selectedId
    ? SUB_ASSEMBLIES.find((item) => item.id === selectedId) ?? null
    : null;
  const selectedPartText = selectedSpec ? t.parts[selectedSpec.id] : null;

  const isLight = theme === 'light';

  return (
    <>
      {showCallouts && (
        <CalloutPinsLayer
          language={language}
          theme={theme}
          selectedId={selectedId}
          hoveredId={hoveredId}
          calloutButtonRefs={calloutButtonRefs}
          onSelectPart={(id) => onSelectPart(id)}
          onHoverPart={onHoverPart}
        />
      )}
      <div
        dir={t.dir}
        className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between gap-2 hud-safe-pad"
      >
        {/* =================================================================
            CLEAN GROUPED TOP BAR: LANGUAGE/RENDER, CAMERA/ACTIONS & FEATURES CTA
           ================================================================= */}
        <header className="flex justify-center lg:justify-between items-center w-full min-w-0">
          <div
            className={`pointer-events-auto w-full flex flex-wrap items-center justify-between gap-2.5 backdrop-blur-md px-3.5 py-2 ${
              isLight
                ? 'bg-white/94 border border-slate-300/90 text-slate-900 shadow-[0_8px_28px_rgba(15,23,42,0.08)]'
                : 'bg-[#0a0e14]/90 border border-white/12 text-slate-100 shadow-[0_10px_32px_rgba(0,0,0,0.55)]'
            }`}
          >
            {/* Left Group: Language + Theme + Render Mode */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              <div
                className={`flex items-center border p-0.5 gap-0.5 shrink-0 ${
                  isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#0d131c]/90 border-white/10'
                }`}
                role="group"
                aria-label={t.controls.languageLabel}
              >
                <span className="px-1.5 text-slate-500 flex items-center">
                  <Globe className="w-3.5 h-3.5" />
                </span>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onLanguageChange(opt.code)}
                      className={`px-2 py-1 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? isLight
                            ? 'bg-sky-600 text-white font-semibold'
                            : 'bg-[#38bdf8] text-[#05080c] font-semibold'
                          : isLight
                            ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/80'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                      title={opt.nativeLabel}
                    >
                      {opt.code === 'ar' ? 'عربي' : opt.shortLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                className={`px-2.5 py-1 border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isLight
                    ? 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                    : 'bg-[#0d131c]/90 border-white/10 text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                title={theme === 'dark' ? t.controls.themeToggleDark : t.controls.themeToggleLight}
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-sky-700" />
                )}
              </button>

              <div
                className={`flex items-center border p-0.5 gap-0.5 shrink-0 ${
                  isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#0d131c]/90 border-white/10'
                }`}
              >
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
                      className={`px-2.5 py-1 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? isLight
                            ? 'bg-sky-600 text-white font-semibold'
                            : 'bg-[#38bdf8] text-[#05080c] font-semibold'
                          : isLight
                            ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/80'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center & Right Groups */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              {/* Center Group: Camera Presets + Callouts + Auto Tour */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className={`flex items-center border p-0.5 gap-0.5 shrink-0 ${
                    isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#0d131c]/90 border-white/10'
                  }`}
                >
                  <span
                    className="px-1.5 text-slate-500 flex items-center"
                    title={t.controls.cameraTooltip}
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </span>
                  {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => {
                    const active = activePreset === key && !autoTour;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onSelectPreset(key)}
                        className={`px-2 py-1 font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap border ${
                          active
                            ? isLight
                              ? 'bg-sky-100 text-sky-800 border-sky-400 font-semibold'
                              : 'bg-white/15 text-[#38bdf8] border-[#38bdf8]/50'
                            : isLight
                              ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 border-transparent'
                              : 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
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
                  className={`flex items-center gap-1.5 px-2.5 py-1 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    showCallouts
                      ? isLight
                        ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                        : 'bg-[#0d131c] border-[#38bdf8]/65 text-[#38bdf8]'
                      : isLight
                        ? 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
                        : 'bg-[#0d131c] border-white/10 text-slate-400 hover:text-slate-200'
                  }`}
                  title={t.controls.pinsTooltip}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.controls.pins}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleAutoTour}
                  className={`flex items-center gap-1.5 px-2.5 py-1 border font-mono-tech text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    autoTour
                      ? isLight
                        ? 'bg-amber-100 border-amber-500 text-amber-800 font-semibold'
                        : 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fbbf24] font-semibold'
                      : isLight
                        ? 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400'
                        : 'bg-[#0d131c] border-white/10 text-slate-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {autoTour ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{t.controls.autoTour}</span>
                </button>
              </div>

              {/* Right Action: Features CTA */}
              <button
                type="button"
                onClick={onExploreFeatures}
                title={t.controls.exploreFeaturesTooltip}
                className={`flex items-center gap-1.5 px-3 py-1 border font-mono-tech text-[10.5px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isLight
                    ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-700 shadow-sm'
                    : 'bg-[#0e1b2d] hover:bg-[#162a45] text-[#7dd3fc] hover:text-white border-[#38bdf8]/60 shadow-[0_0_14px_rgba(56,189,248,0.25)]'
                }`}
              >
                <Layers
                  className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-white' : 'text-[#38bdf8]'}`}
                />
                <span>{t.controls.exploreFeatures}</span>
              </button>
            </div>
          </div>
        </header>

        {/* =================================================================
            MIDDLE: PART SPECIFICATION INSPECTOR (WHEN SELECTED)
           ================================================================= */}
        {selectedSpec && selectedPartText && (
          <aside
            className={`pointer-events-auto self-center sm:self-end my-auto w-full sm:max-w-[345px] p-3 sm:p-4 max-h-[30vh] sm:max-h-[54vh] overflow-y-auto border ${
              isLight
                ? 'bg-white/96 text-slate-900 border-slate-300 shadow-[0_14px_36px_rgba(15,23,42,0.12)]'
                : 'bg-[#0a0e14]/94 text-slate-100 border-white/15'
            }`}
          >
            <div
              className={`flex items-start justify-between gap-2 border-b pb-2 ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <div>
                <div
                  className={`flex items-center gap-2 font-mono-tech text-[10px] tracking-wider ${
                    isLight ? 'text-sky-700' : 'text-[#38bdf8]'
                  }`}
                >
                  <span>
                    {t.inspector.partPrefix} {selectedSpec.calloutNumber}
                  </span>
                  <span className="text-slate-400">/</span>
                  <span className={isLight ? 'text-slate-500' : 'text-slate-400'} dir="ltr">
                    {selectedSpec.partId}
                  </span>
                </div>
                <h2
                  className={`text-xs sm:text-sm font-semibold mt-0.5 sm:mt-1 leading-snug ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {selectedPartText.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectPart(null)}
                className={`p-1 transition-colors cursor-pointer ${
                  isLight
                    ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                aria-label={t.inspector.closeAria}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Sub-Assembly Index Strip */}
            <div
              className={`flex items-center gap-1 py-1.5 sm:py-2 border-b ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              {SUB_ASSEMBLIES.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => onSelectPart(part.id)}
                  className={`flex-1 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                    part.id === selectedSpec.id
                      ? isLight
                        ? 'bg-sky-600 text-white border-sky-700 font-bold'
                        : 'bg-[#38bdf8] text-[#05080c] border-[#38bdf8] font-bold'
                      : isLight
                        ? 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'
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
                <dd
                  className={`font-medium text-[11px] sm:text-xs ${
                    isLight ? 'text-slate-800' : 'text-slate-200'
                  }`}
                >
                  {selectedPartText.materialGrade}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                    {t.inspector.surfaceFinish}
                  </dt>
                  <dd
                    className={`text-[10.5px] sm:text-[11px] ${
                      isLight ? 'text-slate-700' : 'text-slate-300'
                    }`}
                  >
                    {selectedPartText.finish}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                    {t.inspector.dimensions}
                  </dt>
                  <dd
                    className={`font-mono-tech text-[10.5px] sm:text-[11px] ${
                      isLight ? 'text-slate-700' : 'text-slate-300'
                    }`}
                  >
                    {selectedPartText.dimensions}
                  </dd>
                </div>
              </div>
            </dl>

            <div
              className={`mt-2.5 sm:mt-3 pt-2 border-t ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1">
                {t.inspector.engineeringFunction}
              </div>
              <p
                className={`text-[11px] sm:text-[12px] leading-relaxed ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                {selectedPartText.engineeringFunction}
              </p>
            </div>

            <div
              className={`mt-2.5 sm:mt-3 pt-2 border-t ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <div className="font-mono-tech text-[9px] tracking-wider text-slate-500 mb-1.5">
                {t.inspector.subComponentsTitle} ({selectedSpec.componentCount})
              </div>
              <ul
                className={`space-y-1 text-[10.5px] sm:text-[11px] ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                {selectedPartText.subComponents.map((sub) => (
                  <li key={sub} className="flex items-start gap-2">
                    <span
                      className={`font-mono-tech text-[10px] mt-0.5 ${
                        isLight ? 'text-sky-600' : 'text-[#38bdf8]'
                      }`}
                    >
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
            className={`flex items-center gap-1.5 px-3 py-1 border border-b-0 font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider transition-colors cursor-pointer ${
              isLight
                ? 'bg-white/94 border-slate-300 text-slate-600 hover:text-slate-900'
                : 'bg-[#0a0e14]/90 border-white/12 text-slate-400 hover:text-white'
            }`}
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
            <div
              className={`w-full p-2.5 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 sm:gap-4 border ${
                isLight
                  ? 'bg-white/94 backdrop-blur-md border-slate-300 text-slate-900 shadow-[0_12px_36px_rgba(15,23,42,0.1)]'
                  : 'bg-[#0a0e14]/92 backdrop-blur-md border-white/12 text-slate-100 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
              }`}
            >
              {/* 3-Button Mode & 3D Hand Guide Control Group */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectOperatingMode(operatingMode === 'mode1' ? 'idle' : 'mode1')
                  }
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 border font-mono-tech text-[9.5px] sm:text-[11px] font-semibold tracking-wider transition-all cursor-pointer truncate ${
                    operatingMode === 'mode1'
                      ? isLight
                        ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                        : 'bg-[#38bdf8] text-[#05080c] border-[#bae6fd] shadow-[0_0_14px_rgba(56,189,248,0.4)]'
                      : isLight
                        ? 'bg-slate-100 text-slate-800 border-sky-300 hover:border-sky-500 hover:bg-sky-50'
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
                      ? isLight
                        ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                        : 'bg-[#f59e0b] text-[#05080c] border-[#fde68a] shadow-[0_0_14px_rgba(245,158,11,0.4)]'
                      : isLight
                        ? 'bg-slate-100 text-slate-800 border-slate-300 hover:border-amber-500 hover:bg-amber-50'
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
                        ? isLight
                          ? 'bg-slate-100 text-slate-500 border-slate-300'
                          : 'bg-[#0f1722] text-slate-400 border-white/20'
                        : isLight
                          ? 'bg-sky-50 text-sky-800 border-sky-400 font-semibold'
                          : 'bg-[#0ea5e9]/20 text-[#7dd3fc] border-[#38bdf8]/70 font-semibold'
                      : isLight
                        ? 'bg-white text-slate-600 border-slate-300 hover:text-slate-900 hover:border-slate-400'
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
              <div
                className={`hidden lg:block w-px h-9 shrink-0 ${
                  isLight ? 'bg-slate-200' : 'bg-white/10'
                }`}
              />

              {/* Full-Width Exploded Teardown Scrubber */}
              <div className="flex-1 flex flex-col gap-1 sm:gap-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider">
                  <div
                    className={`flex items-center gap-1.5 sm:gap-2 ${
                      isLight ? 'text-slate-700' : 'text-slate-300'
                    }`}
                  >
                    <Layers
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${
                        isLight ? 'text-sky-600' : 'text-[#38bdf8]'
                      }`}
                    />
                    <span className="truncate">{t.dock.explodedTeardown}</span>
                    <span className={`font-bold ${isLight ? 'text-sky-700' : 'text-[#38bdf8]'}`}>
                      {Math.round(explodeTarget * 100)}%
                    </span>
                  </div>
                  <span
                    className={`whitespace-nowrap ${
                      isLight ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {TOTAL_COMPONENT_COUNT} {t.dock.componentsSuffix}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => onExplodeChange(0)}
                    className={`px-1.5 sm:px-2 py-1 border font-mono-tech text-[9px] sm:text-[10px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      explodeTarget < 0.02
                        ? isLight
                          ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                          : 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                        : isLight
                          ? 'border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-400'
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
                        ? isLight
                          ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                          : 'bg-white/15 border-[#38bdf8]/60 text-[#38bdf8]'
                        : isLight
                          ? 'border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-400'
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
