import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Droplets,
  Globe,
  Info,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
  Sun,
  Moon,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface FeaturesFullscreenViewProps {
  language: Language;
  open: boolean;
  hasStarted?: boolean;
  theme: 'dark' | 'light';
  onLanguageChange: (lang: Language) => void;
  onToggleTheme: () => void;
  onBack: () => void;
  onStart3d: () => void;
}

const FEATURE_ICONS = [Droplets, Wrench, Sparkles, Clock, ShieldCheck, CheckCircle2, Info];
const REVEAL_STEP_MS = 420;
const SPOTLIGHT_STEP_MS = 4200;

export function FeaturesFullscreenView({
  language,
  open,
  hasStarted = false,
  theme,
  onLanguageChange,
  onToggleTheme,
  onBack,
  onStart3d,
}: FeaturesFullscreenViewProps) {
  const t = TRANSLATIONS[language];
  const isRtl = t.dir === 'rtl';
  const fv = t.featuresView;

  // 7 feature cards + 1 positioning banner + 4 commercial cards + 1 inventor/IP takeaway card = 13 sequential items
  const featureCount = fv.features.length;
  const commercialCount = fv.commercialPoints.length;
  const totalItems = featureCount + 1 + commercialCount + 1;

  const [viewMode, setViewMode] = useState<'step' | 'all'>('step');
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [spotlightRunning, setSpotlightRunning] = useState<boolean>(true);
  const [autoScroll, setAutoScroll] = useState<boolean>(true);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const userScrolledRef = useRef<boolean>(false);
  const scrollAnimRafRef = useRef<number | null>(null);
  const prevStepRef = useRef<number>(0);

  const cancelScrollAnim = () => {
    if (scrollAnimRafRef.current !== null) {
      cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = null;
    }
  };

  const smoothScrollContainerTo = (targetTop: number, duration = 680) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    cancelScrollAnim();
    const startTop = container.scrollTop;
    const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
    const clampedTarget = Math.max(0, Math.min(maxTop, targetTop));
    const delta = clampedTarget - startTop;
    if (Math.abs(delta) < 2) return;

    let startTime: number | null = null;
    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const tNorm = Math.min(1, (ts - startTime) / duration);
      const eased =
        tNorm < 0.5 ? 4 * tNorm * tNorm * tNorm : 1 - Math.pow(-2 * tNorm + 2, 3) / 2;
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = startTop + delta * eased;
      }
      if (tNorm < 1) {
        scrollAnimRafRef.current = requestAnimationFrame(step);
      } else {
        scrollAnimRafRef.current = null;
      }
    };
    scrollAnimRafRef.current = requestAnimationFrame(step);
  };

  // Initialize sequential one-by-one presentation whenever opened
  useEffect(() => {
    if (!open) {
      cancelScrollAnim();
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    userScrolledRef.current = false;
    prevStepRef.current = 0;
    setAutoScroll(true);

    const frameId = requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    });

    if (prefersReducedMotion) {
      setViewMode('all');
      setRevealedCount(totalItems);
      setActiveStep(0);
      setSpotlightRunning(false);
      setAutoScroll(false);
      return () => {
        cancelAnimationFrame(frameId);
        cancelScrollAnim();
      };
    }

    setViewMode('step');
    setRevealedCount(1);
    setActiveStep(0);
    setSpotlightRunning(true);

    return () => {
      cancelAnimationFrame(frameId);
      cancelScrollAnim();
    };
  }, [open, totalItems]);

  // Smooth sequential reveal timer (one item every 420ms)
  useEffect(() => {
    if (!open || viewMode !== 'step' || revealedCount >= totalItems) return;

    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(totalItems, prev + 1));
    }, REVEAL_STEP_MS);

    return () => window.clearTimeout(timer);
  }, [open, viewMode, revealedCount, totalItems]);

  // Calm reading spotlight stepper (advances every 4.2s across items)
  useEffect(() => {
    if (!open || viewMode !== 'step' || !spotlightRunning) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        const next = prev + 1;
        if (next >= totalItems) return 0;
        return next;
      });
    }, SPOTLIGHT_STEP_MS);

    return () => window.clearInterval(timer);
  }, [open, viewMode, spotlightRunning, totalItems]);

  // Smoothly auto-scroll container only when activeStep actually advances (never fighting initial 420ms reveals)
  useEffect(() => {
    if (!open || viewMode !== 'step' || !autoScroll || userScrolledRef.current) {
      prevStepRef.current = activeStep;
      return;
    }
    if (activeStep === prevStepRef.current) return;
    prevStepRef.current = activeStep;

    const container = scrollContainerRef.current;
    if (!container) return;

    if (activeStep === 0) {
      smoothScrollContainerTo(0, 720);
      return;
    }

    const el = itemRefs.current[activeStep];
    if (!el) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const targetTop =
      container.scrollTop +
      (elRect.top - containerRect.top) -
      (container.clientHeight / 2 - elRect.height / 2);

    smoothScrollContainerTo(targetTop, 700);
  }, [open, viewMode, autoScroll, activeStep]);

  if (!open) return null;

  const handleSelectStepMode = () => {
    cancelScrollAnim();
    userScrolledRef.current = false;
    prevStepRef.current = 0;
    setAutoScroll(true);
    smoothScrollContainerTo(0, 500);
    setViewMode('step');
    setRevealedCount(1);
    setActiveStep(0);
    setSpotlightRunning(true);
  };

  const handleSelectShowAll = () => {
    cancelScrollAnim();
    setViewMode('all');
    setRevealedCount(totalItems);
    setAutoScroll(false);
    setSpotlightRunning(false);
  };

  const handleUserManualScroll = () => {
    cancelScrollAnim();
    userScrolledRef.current = true;
    setAutoScroll(false);
    if (spotlightRunning) {
      setSpotlightRunning(false);
    }
  };

  const handleToggleAutoScroll = () => {
    setAutoScroll((prev) => {
      const next = !prev;
      if (next) {
        userScrolledRef.current = false;
      } else {
        cancelScrollAnim();
      }
      return next;
    });
  };

  const handleCardClick = (stepIdx: number) => {
    cancelScrollAnim();
    setSpotlightRunning(false);
    setActiveStep(stepIdx);
  };

  const isRevealed = (stepIdx: number) => viewMode === 'all' || stepIdx < revealedCount;
  const isSpotlighted = (stepIdx: number) =>
    viewMode === 'step' && spotlightRunning && activeStep === stepIdx && isRevealed(stepIdx);

  const getRevealStyle = (stepIdx: number) => {
    const visible = isRevealed(stepIdx);
    const glideY = visible ? '0px' : '14px';
    return {
      opacity: visible ? 1 : 0,
      transform: `translate3d(0px, ${glideY}, 0px)`,
      willChange: visible ? 'auto' : 'opacity, transform',
      transitionProperty: 'opacity, transform, border-color, box-shadow, background-color',
      transitionDuration: '680ms, 680ms, 260ms, 260ms, 260ms',
      transitionTimingFunction:
        'cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36, 1), ease, ease, ease',
    };
  };

  const positioningStepIdx = featureCount;
  const inventorStepIdx = featureCount + 1 + commercialCount;
  const currentStepDisplay = String(Math.min(activeStep + 1, totalItems)).padStart(2, '0');
  const totalStepsDisplay = String(totalItems).padStart(2, '0');
  const primaryActionLabel = hasStarted ? fv.returnTo3dButton : fv.start3dButton;

  const isLight = theme === 'light';

  return (
    <div
      dir={t.dir}
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden ${
        isLight ? 'bg-[#f4f7fb] text-slate-900' : 'bg-[#070a0f] text-slate-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="features-fullscreen-title"
    >
      {/* Subtle full-screen technical blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight ? 'opacity-45' : 'opacity-35'
        }`}
        style={{
          backgroundImage: isLight
            ? 'linear-gradient(to right, rgba(2,132,199,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.06) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* =================================================================
          STICKY TOP HEADER BAR: BACK + TITLE + STEP/SHOW ALL + THEME + LANGUAGE + START 3D
         ================================================================= */}
      <header
        className={`relative z-10 shrink-0 border-b px-4 py-3 sm:px-6 lg:px-8 ${
          isLight
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-xs'
            : 'bg-[#0a0e14]/96 border-white/12 shadow-[0_10px_32px_rgba(0,0,0,0.55)]'
        }`}
      >
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className={`flex items-center gap-1.5 px-3 py-2 border font-mono-tech text-[11px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900 hover:border-sky-500 hover:bg-slate-200/70'
                  : 'bg-[#0e141f] border-white/18 text-slate-200 hover:border-[#38bdf8]/70 hover:text-white'
              }`}
            >
              {isRtl ? (
                <ArrowRight className={`w-3.5 h-3.5 ${isLight ? 'text-sky-600' : 'text-[#38bdf8]'}`} />
              ) : (
                <ArrowLeft className={`w-3.5 h-3.5 ${isLight ? 'text-sky-600' : 'text-[#38bdf8]'}`} />
              )}
              <span>{fv.backButton}</span>
            </button>

            <div className="min-w-0">
              <div
                className={`font-mono-tech text-[10px] tracking-[0.12em] truncate font-semibold ${
                  isLight ? 'text-sky-700' : 'text-[#38bdf8]'
                }`}
              >
                {fv.badge}
              </div>
              <h1
                id="features-fullscreen-title"
                className={`text-sm sm:text-base lg:text-lg font-bold truncate ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
              >
                {fv.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* STEP-BY-STEP / SHOW ALL Segmented Toggle */}
            <div
              className={`flex items-center border p-0.5 gap-0.5 shrink-0 ${
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#0d131c] border-white/15'
              }`}
              role="group"
              aria-label={`${fv.stepByStepButton} / ${fv.showAllButton}`}
            >
              <button
                type="button"
                onClick={handleSelectStepMode}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'step'
                    ? isLight
                      ? 'bg-sky-600 text-white font-bold'
                      : 'bg-[#38bdf8] text-[#05080c] font-bold'
                    : isLight
                      ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/80'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>{fv.stepByStepButton}</span>
                {viewMode === 'step' && (
                  <span className="opacity-85">
                    {currentStepDisplay}/{totalStepsDisplay}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handleSelectShowAll}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'all'
                    ? isLight
                      ? 'bg-sky-600 text-white font-bold'
                      : 'bg-[#38bdf8] text-[#05080c] font-bold'
                    : isLight
                      ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/80'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Layers className="w-3 h-3 shrink-0" />
                <span>{fv.showAllButton}</span>
              </button>
            </div>

            {/* AUTO-SCROLL: ON / OFF Toggle */}
            <button
              type="button"
              onClick={handleToggleAutoScroll}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                autoScroll
                  ? isLight
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold'
                    : 'bg-[#10b981]/20 text-[#34d399] border-[#10b981]/50 font-semibold'
                  : isLight
                    ? 'text-slate-600 hover:text-slate-900 bg-slate-100 border-slate-300'
                    : 'text-slate-400 hover:text-white bg-[#0d131c] border-white/15'
              }`}
              title={autoScroll ? fv.autoScrollOn : fv.autoScrollOff}
            >
              <span>{autoScroll ? fv.autoScrollOn : fv.autoScrollOff}</span>
            </button>

            {/* Theme Toggle & Language Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              className={`px-2.5 py-1.5 border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                  : 'bg-[#0d131c] border-white/15 text-slate-300 hover:text-white hover:bg-white/5'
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
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-[#0d131c] border-white/15'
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
                    className={`px-2 py-1.5 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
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
              onClick={onStart3d}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 border font-mono-tech text-[11px] sm:text-xs font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isLight
                  ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-700 shadow-sm'
                  : 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#05080c] border-[#bae6fd] shadow-[0_0_18px_rgba(56,189,248,0.35)]'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================
          SMOOTH SCROLLING FULL-SCREEN CONTENT BODY
         ================================================================= */}
      <div
        ref={scrollContainerRef}
        onWheel={handleUserManualScroll}
        onTouchStart={handleUserManualScroll}
        className="relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-8 pb-8">
          {/* Intro Telemetry Banner + Big Takeaway Strip */}
          <div
            className={`relative border px-4 py-4 sm:px-6 sm:py-5 ${
              isLight
                ? 'border-sky-300 bg-white shadow-sm'
                : 'border-[#38bdf8]/35 bg-[#0b1018]/95'
            }`}
          >
            <span
              className={`pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l ${
                isLight ? 'border-sky-600' : 'border-[#38bdf8]'
              }`}
            />
            <span
              className={`pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r ${
                isLight ? 'border-sky-600' : 'border-[#38bdf8]'
              }`}
            />
            <span
              className={`pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l ${
                isLight ? 'border-sky-600' : 'border-[#38bdf8]'
              }`}
            />
            <span
              className={`pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r ${
                isLight ? 'border-sky-600' : 'border-[#38bdf8]'
              }`}
            />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <p
                  className={`text-xs sm:text-sm leading-relaxed max-w-3xl ${
                    isLight ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {fv.subtitle}
                </p>
                <div
                  className={`mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono-tech text-[11px] ${
                    isLight ? 'text-sky-800' : 'text-[#7dd3fc]'
                  }`}
                >
                  <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    {fv.inventorValue}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={`px-2 py-0.5 border font-bold ${
                      isLight
                        ? 'bg-sky-50 border-sky-300 text-sky-800'
                        : 'bg-[#38bdf8]/15 border-[#38bdf8]/40 text-[#38bdf8]'
                    }`}
                  >
                    {fv.refCodeLabel}
                  </span>
                  <span
                    className={`px-2 py-0.5 border font-bold ${
                      isLight
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'bg-[#f59e0b]/15 border-[#f59e0b]/40 text-[#fbbf24]'
                    }`}
                  >
                    {fv.sectorLabel}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{fv.ipBadge}</span>
                </div>
              </div>

              <div
                className={`flex items-center gap-2 shrink-0 font-mono-tech text-[11px] border px-3.5 py-2 self-start lg:self-auto ${
                  isLight
                    ? 'text-amber-900 border-amber-300 bg-amber-50 font-semibold'
                    : 'text-[#fde68a] border-[#f59e0b]/40 bg-[#14110b]'
                }`}
              >
                <Award
                  className={`w-4 h-4 shrink-0 ${isLight ? 'text-amber-600' : 'text-[#fbbf24]'}`}
                />
                <span>{fv.ipBadge}</span>
              </div>
            </div>
          </div>

          {/* ===============================================================
              SECTION 1: PRODUCT FEATURES & BENEFITS (ITEMS 1–7, ONE BY ONE)
             =============================================================== */}
          <section aria-labelledby="features-section-heading">
            <div
              className={`border-b pb-2.5 mb-4 flex flex-wrap items-baseline justify-between gap-2 ${
                isLight ? 'border-slate-200' : 'border-white/12'
              }`}
            >
              <div>
                <span
                  className={`font-mono-tech text-[10px] tracking-[0.14em] block font-semibold ${
                    isLight ? 'text-sky-700' : 'text-[#38bdf8]'
                  }`}
                >
                  {fv.featuresSectionTag}
                </span>
                <h2
                  id="features-section-heading"
                  className={`text-base sm:text-xl font-bold mt-0.5 ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {fv.featuresSectionTitle}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {fv.features.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                const isModeling = Boolean(item.isModeling);
                const focused = isSpotlighted(idx);
                const manuallyFocused = viewMode === 'step' && !spotlightRunning && activeStep === idx;

                const accentColor = isLight
                  ? item.accent === 'amber'
                    ? {
                        statText: 'text-amber-700',
                        labelText: 'text-amber-800',
                        iconBox: 'border-amber-300 bg-amber-50 text-amber-700',
                        pill: 'border-amber-300 bg-amber-50 text-amber-800',
                        borderFocus:
                          'border-amber-500 bg-amber-50/40 shadow-[0_12px_28px_rgba(217,119,6,0.12)]',
                        borderBase:
                          'border-amber-200 bg-white shadow-xs hover:border-amber-400',
                        progressBar: 'bg-amber-600',
                      }
                    : item.accent === 'emerald'
                      ? {
                          statText: 'text-emerald-700',
                          labelText: 'text-emerald-800',
                          iconBox: 'border-emerald-300 bg-emerald-50 text-emerald-700',
                          pill: 'border-emerald-300 bg-emerald-50 text-emerald-800',
                          borderFocus:
                            'border-emerald-500 bg-emerald-50/40 shadow-[0_12px_28px_rgba(5,150,105,0.12)]',
                          borderBase:
                            'border-slate-200 bg-white shadow-xs hover:border-emerald-400',
                          progressBar: 'bg-emerald-600',
                        }
                      : {
                          statText: 'text-sky-700',
                          labelText: 'text-sky-800',
                          iconBox: 'border-sky-300 bg-sky-50 text-sky-700',
                          pill: 'border-sky-300 bg-sky-50 text-sky-800',
                          borderFocus:
                            'border-sky-600 bg-sky-50/45 shadow-[0_12px_28px_rgba(2,132,199,0.12)]',
                          borderBase: 'border-slate-200 bg-white shadow-xs hover:border-sky-400',
                          progressBar: 'bg-sky-600',
                        }
                  : item.accent === 'amber'
                    ? {
                        statText: 'text-[#fbbf24]',
                        labelText: 'text-[#fde68a]',
                        iconBox: 'border-[#f59e0b]/55 bg-[#f59e0b]/15 text-[#fbbf24]',
                        pill: 'border-[#f59e0b]/45 bg-[#f59e0b]/10 text-[#fde68a]',
                        borderFocus:
                          'border-[#f59e0b] bg-[#1a150b] shadow-[0_0_24px_rgba(245,158,11,0.2)]',
                        borderBase:
                          'border-[#f59e0b]/45 bg-[#14110b]/95 hover:border-[#f59e0b]/80',
                        progressBar: 'bg-[#f59e0b]',
                      }
                    : item.accent === 'emerald'
                      ? {
                          statText: 'text-[#34d399]',
                          labelText: 'text-[#a7f3d0]',
                          iconBox: 'border-[#10b981]/50 bg-[#10b981]/15 text-[#34d399]',
                          pill: 'border-[#10b981]/35 bg-[#10b981]/10 text-[#a7f3d0]',
                          borderFocus:
                            'border-[#34d399] bg-[#0c1a18] shadow-[0_0_24px_rgba(52,211,153,0.18)]',
                          borderBase:
                            'border-white/14 bg-[#0b1018]/95 hover:border-[#34d399]/60',
                          progressBar: 'bg-[#34d399]',
                        }
                      : {
                          statText: 'text-[#38bdf8]',
                          labelText: 'text-[#bae6fd]',
                          iconBox: 'border-[#38bdf8]/50 bg-[#0ea5e9]/15 text-[#38bdf8]',
                          pill: 'border-[#38bdf8]/35 bg-[#0ea5e9]/10 text-[#bae6fd]',
                          borderFocus:
                            'border-[#38bdf8] bg-[#0f1a29] shadow-[0_0_24px_rgba(56,189,248,0.2)]',
                          borderBase:
                            'border-white/14 bg-[#0b1018]/95 hover:border-[#38bdf8]/60',
                          progressBar: 'bg-[#38bdf8]',
                        };

                return (
                  <article
                    key={item.number}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onClick={() => handleCardClick(idx)}
                    style={getRevealStyle(idx)}
                    className={`relative overflow-hidden p-4 sm:p-5 border cursor-pointer ${
                      isModeling ? 'md:col-span-2' : ''
                    } ${
                      focused || manuallyFocused ? accentColor.borderFocus : accentColor.borderBase
                    }`}
                  >
                    {/* Header Row: Icon + Number + Technical Metric Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`p-1.5 border ${accentColor.iconBox}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className={`font-mono-tech text-xs font-bold tracking-wider ${accentColor.statText}`}>
                          {item.number}
                        </span>
                      </div>

                      <span
                        className={`px-2 py-0.5 border font-mono-tech text-[9.5px] sm:text-[10px] tracking-wider ${accentColor.pill}`}
                      >
                        {item.metric}
                      </span>
                    </div>

                    {/* Prominent Key Takeaway Callout */}
                    <div
                      className={`mb-2.5 pb-2.5 border-b ${
                        isLight ? 'border-slate-200' : 'border-white/10'
                      }`}
                    >
                      <div
                        className={`font-mono-tech text-xl sm:text-2xl font-extrabold tracking-tight leading-none ${accentColor.statText}`}
                      >
                        {item.heroStat}
                      </div>
                      <div
                        className={`mt-1 font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wider ${accentColor.labelText}`}
                      >
                        {item.heroLabel}
                      </div>
                    </div>

                    <h3
                      className={`text-sm sm:text-base font-bold leading-snug ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13.5px] leading-relaxed ${
                        isLight ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {item.description}
                    </p>

                    {item.modelingNote && (
                      <div
                        className={`mt-3 pt-2.5 border-t flex items-start gap-2 text-[11.5px] ${
                          isLight
                            ? 'border-amber-200 text-amber-900'
                            : 'border-[#f59e0b]/25 text-[#fde68a]/95'
                        }`}
                      >
                        <Info
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isLight ? 'text-amber-600' : 'text-[#f59e0b]'
                          }`}
                        />
                        <span>{item.modelingNote}</span>
                      </div>
                    )}

                    {/* Calm 4.2s progress bar on actively spotlighted item */}
                    {focused && (
                      <div
                        key={`feature-step-bar-${idx}`}
                        aria-hidden="true"
                        style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                        className={`feature-step-progress absolute inset-x-0 bottom-0 h-[2px] ${accentColor.progressBar}`}
                      />
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* ===============================================================
              SECTION 2: COMMERCIAL & PARTNERSHIP OVERVIEW (ITEM 8)
             =============================================================== */}
          <section aria-labelledby="commercial-section-heading">
            <div
              className={`border-b pb-2.5 mb-4 flex flex-wrap items-baseline justify-between gap-2 ${
                isLight ? 'border-slate-200' : 'border-white/12'
              }`}
            >
              <div>
                <span
                  className={`font-mono-tech text-[10px] tracking-[0.14em] block font-semibold ${
                    isLight ? 'text-amber-700' : 'text-[#f59e0b]'
                  }`}
                >
                  {fv.commercialSectionTag}
                </span>
                <h2
                  id="commercial-section-heading"
                  className={`text-base sm:text-xl font-bold mt-0.5 flex items-center gap-2 ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  <Briefcase
                    className={`w-4 h-4 shrink-0 ${isLight ? 'text-amber-600' : 'text-[#f59e0b]'}`}
                  />
                  <span>{fv.commercialSectionTitle}</span>
                </h2>
              </div>
              <span
                className={`px-2 py-0.5 border font-mono-tech text-[10px] font-semibold ${
                  isLight
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-[#f59e0b]/45 bg-[#f59e0b]/15 text-[#fde68a]'
                }`}
              >
                {fv.ipBadge}
              </span>
            </div>

            {/* Positioning Banner */}
            <div
              ref={(el) => {
                itemRefs.current[positioningStepIdx] = el;
              }}
              onClick={() => handleCardClick(positioningStepIdx)}
              style={getRevealStyle(positioningStepIdx)}
              className={`relative overflow-hidden p-4 sm:p-5 border cursor-pointer mb-4 ${
                isLight
                  ? isSpotlighted(positioningStepIdx)
                    ? 'border-amber-500 bg-gradient-to-r from-amber-50 via-white to-sky-50 shadow-[0_12px_28px_rgba(217,119,6,0.14)]'
                    : 'border-amber-300 bg-gradient-to-r from-amber-50/70 via-white to-sky-50/70 shadow-xs hover:border-amber-400'
                  : isSpotlighted(positioningStepIdx)
                    ? 'border-[#fbbf24] bg-gradient-to-r from-[#1c160b] via-[#131926] to-[#0d1420] shadow-[0_0_24px_rgba(245,158,11,0.22)]'
                    : 'border-[#f59e0b]/40 bg-gradient-to-r from-[#14110b] via-[#10151f] to-[#0b1018] hover:border-[#f59e0b]/70'
              }`}
            >
              <div
                className={`text-lg sm:text-2xl font-extrabold tracking-wide ${
                  isLight ? 'text-amber-700' : 'text-[#fbbf24]'
                }`}
              >
                {fv.positioningHeadline}
              </div>
              <div
                className={`text-xs sm:text-sm font-medium mt-1 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {fv.positioningSubheadline}
              </div>
              <div
                className={`font-mono-tech text-xs sm:text-sm font-bold tracking-wider mt-1.5 ${
                  isLight ? 'text-sky-700' : 'text-[#7dd3fc]'
                }`}
              >
                {fv.positioningTagline}
              </div>

              {isSpotlighted(positioningStepIdx) && (
                <div
                  key={`feature-step-bar-${positioningStepIdx}`}
                  aria-hidden="true"
                  style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                  className={`feature-step-progress absolute inset-x-0 bottom-0 h-[2px] ${
                    isLight ? 'bg-amber-600' : 'bg-[#fbbf24]'
                  }`}
                />
              )}
            </div>

            {/* Commercial & Partnership Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {fv.commercialPoints.map((pt, idx) => {
                const stepIdx = featureCount + 1 + idx;
                const focused = isSpotlighted(stepIdx);
                const manuallyFocused =
                  viewMode === 'step' && !spotlightRunning && activeStep === stepIdx;

                return (
                  <div
                    key={pt.number}
                    ref={(el) => {
                      itemRefs.current[stepIdx] = el;
                    }}
                    onClick={() => handleCardClick(stepIdx)}
                    style={getRevealStyle(stepIdx)}
                    className={`relative overflow-hidden p-4 sm:p-5 border cursor-pointer ${
                      isLight
                        ? focused || manuallyFocused
                          ? 'border-amber-500 bg-amber-50/40 shadow-[0_12px_28px_rgba(217,119,6,0.12)]'
                          : 'border-slate-200 bg-white shadow-xs hover:border-amber-400'
                        : focused || manuallyFocused
                          ? 'border-[#f59e0b] bg-[#16130d] shadow-[0_0_22px_rgba(245,158,11,0.18)]'
                          : 'border-white/14 bg-[#0b1018]/95 hover:border-[#f59e0b]/55'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <span
                        className={`px-2 py-0.5 border font-mono-tech text-[10.5px] font-bold ${
                          isLight
                            ? 'border-amber-300 bg-amber-50 text-amber-800'
                            : 'border-[#f59e0b]/45 bg-[#f59e0b]/15 text-[#fbbf24]'
                        }`}
                      >
                        {pt.number}
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-bold ${
                          isLight ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {pt.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs sm:text-[13.5px] leading-relaxed ${
                        isLight ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {pt.description}
                    </p>

                    {focused && (
                      <div
                        key={`feature-step-bar-${stepIdx}`}
                        aria-hidden="true"
                        style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                        className={`feature-step-progress absolute inset-x-0 bottom-0 h-[2px] ${
                          isLight ? 'bg-amber-600' : 'bg-[#f59e0b]'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Goal + Inventor (Ali Aoussedj — Algeria) & INAPI Patent Filing Card */}
            <div
              ref={(el) => {
                itemRefs.current[inventorStepIdx] = el;
              }}
              onClick={() => handleCardClick(inventorStepIdx)}
              style={getRevealStyle(inventorStepIdx)}
              className={`relative overflow-hidden mt-4 p-4 sm:p-5 border cursor-pointer space-y-3 ${
                isLight
                  ? isSpotlighted(inventorStepIdx)
                    ? 'border-sky-600 bg-sky-50/45 shadow-[0_12px_28px_rgba(2,132,199,0.14)]'
                    : 'border-sky-300 bg-white shadow-xs hover:border-sky-500'
                  : isSpotlighted(inventorStepIdx)
                    ? 'border-[#38bdf8] bg-[#0f1a29] shadow-[0_0_24px_rgba(56,189,248,0.22)]'
                    : 'border-[#38bdf8]/40 bg-[#0b121c] hover:border-[#38bdf8]/75'
              }`}
            >
              <div>
                <span
                  className={`font-mono-tech text-[10px] font-bold tracking-wider block ${
                    isLight ? 'text-sky-700' : 'text-[#38bdf8]'
                  }`}
                >
                  {fv.goalLabel}
                </span>
                <p
                  className={`text-xs sm:text-sm leading-relaxed mt-1 ${
                    isLight ? 'text-slate-700' : 'text-slate-100'
                  }`}
                >
                  {fv.goalText}
                </p>
              </div>

              <div
                className={`pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                  isLight ? 'border-slate-200' : 'border-white/12'
                }`}
              >
                <div>
                  <span className="font-mono-tech text-[9.5px] tracking-wider text-slate-500 block">
                    {fv.inventorLabel}
                  </span>
                  <span
                    className={`text-base sm:text-lg font-extrabold ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {fv.inventorValue}
                  </span>
                </div>
                <div
                  className={`px-3 py-1.5 border text-xs sm:text-[13px] font-semibold ${
                    isLight
                      ? 'border-sky-300 bg-sky-50 text-sky-800'
                      : 'border-[#38bdf8]/40 bg-[#0ea5e9]/10 text-[#bae6fd]'
                  }`}
                >
                  {fv.ipStatus}
                </div>
              </div>

              {isSpotlighted(inventorStepIdx) && (
                <div
                  key={`feature-step-bar-${inventorStepIdx}`}
                  aria-hidden="true"
                  style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                  className={`feature-step-progress absolute inset-x-0 bottom-0 h-[2px] ${
                    isLight ? 'bg-sky-600' : 'bg-[#38bdf8]'
                  }`}
                />
              )}
            </div>
          </section>
        </div>
      </div>

      {/* =================================================================
          BOTTOM ACTION BAR: BACK & START 3D TEARDOWN
         ================================================================= */}
      <footer
        className={`relative z-10 shrink-0 border-t px-4 py-3 sm:px-6 lg:px-8 ${
          isLight ? 'border-slate-200 bg-white/96' : 'border-white/12 bg-[#0a0e14]/96'
        }`}
      >
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 border font-mono-tech text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              isLight
                ? 'border-slate-300 bg-slate-100 hover:border-sky-500 hover:bg-slate-200/70 text-slate-700 hover:text-slate-900'
                : 'border-white/18 bg-[#0e141f] hover:border-[#38bdf8]/70 hover:text-white text-slate-200'
            }`}
          >
            {isRtl ? (
              <ArrowRight className={`w-4 h-4 ${isLight ? 'text-sky-600' : 'text-[#38bdf8]'}`} />
            ) : (
              <ArrowLeft className={`w-4 h-4 ${isLight ? 'text-sky-600' : 'text-[#38bdf8]'}`} />
            )}
            <span>{fv.backButton}</span>
          </button>

          <button
            type="button"
            onClick={onStart3d}
            className={`flex items-center justify-center gap-2.5 px-7 py-2.5 border font-mono-tech text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
              isLight
                ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-700 shadow-[0_8px_20px_rgba(2,132,199,0.28)]'
                : 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#05080c] border-[#bae6fd] shadow-[0_0_20px_rgba(56,189,248,0.4)]'
            }`}
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>{primaryActionLabel}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 shrink-0" />
            ) : (
              <ArrowRight className="w-4 h-4 shrink-0" />
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
