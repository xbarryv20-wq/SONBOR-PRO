import { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, Globe, Layers, Play, User } from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface ExhibitionIntroOverlayProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onStart: () => void;
  onExploreFeatures: () => void;
}

const PORTRAIT_SRC = '/assets/aistudio/gemini_google_com_20261206-003944_image_a17a29ad.png';
const INAPI_LOGO_SRC = '/assets/aistudio/image_91e33bb4.png';
const BATNA_LOGO_SRC = '/assets/aistudio/image_ea808ac6.png';
const CHENIKHAR_LOGO_SRC = '/assets/aistudio/image_f3020a45.png';

export function ExhibitionIntroOverlay({
  language,
  onLanguageChange,
  onStart,
  onExploreFeatures,
}: ExhibitionIntroOverlayProps) {
  const t = TRANSLATIONS[language];
  const isRtl = t.dir === 'rtl';
  const fullCredit = t.header.credit;

  const [typedCount, setTypedCount] = useState(0);
  const [portraitRevealed, setPortraitRevealed] = useState(false);
  const [fadingCycle, setFadingCycle] = useState(false);

  // Looping character-by-character typewriter + synchronized portrait unmask on completion
  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    const runCycle = () => {
      if (cancelled) return;
      setFadingCycle(false);
      setPortraitRevealed(false);
      setTypedCount(0);

      const chars = Array.from(fullCredit);
      const initialDelay = 280;
      const charInterval = 90;

      chars.forEach((_, idx) => {
        const timer = window.setTimeout(() => {
          if (cancelled) return;
          const nextCount = idx + 1;
          setTypedCount(nextCount);
          if (nextCount === chars.length) {
            // Synchronized portrait reveal at the exact moment "Ali Aoussedj" / "علي عوسج" completes
            setPortraitRevealed(true);
          }
        }, initialDelay + (idx + 1) * charInterval);
        timeouts.push(timer);
      });

      const finishTime = initialDelay + chars.length * charInterval;
      const fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setFadingCycle(true);
      }, finishTime + 4200);
      timeouts.push(fadeTimer);

      const restartTimer = window.setTimeout(() => {
        if (cancelled) return;
        runCycle();
      }, finishTime + 4850);
      timeouts.push(restartTimer);
    };

    runCycle();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [fullCredit]);

  const typedText = Array.from(fullCredit).slice(0, typedCount).join('');

  return (
    <div
      dir={t.dir}
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#06090e]/74 hud-safe-pad"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exhibition-title"
    >
      <div className="cad-card-breathe relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-[#0a0e14]/96 border border-[#38bdf8]/40 p-4 sm:p-6 lg:p-7">
        {/* Continuous vertical CAD scanline sweep */}
        <div
          aria-hidden="true"
          className="cad-scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#38bdf8]/12 to-transparent"
        />

        {/* Corner CAD registration brackets */}
        <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#38bdf8]" />
        <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#38bdf8]" />
        <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#38bdf8]" />
        <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#38bdf8]" />

        {/* Top Bar: Exhibition Tag + Language Switcher */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] text-[#38bdf8]">
            {t.exhibition.badge}
          </span>

          <div
            className="flex items-center bg-[#0d131c] border border-white/15 p-0.5 gap-0.5"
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
        </div>

        {/* Hero Row: Invention Title + Typewriter Inventor Credit + Synchronized Portrait */}
        <div className="relative z-10 mt-4 sm:mt-5 flex flex-col sm:flex-row items-center sm:items-stretch justify-between gap-4 sm:gap-6">
          <div className="flex-1 flex flex-col justify-center text-center sm:text-start min-w-0">
            <h1
              id="exhibition-title"
              className="text-base sm:text-xl font-bold text-slate-100 leading-snug"
            >
              {t.exhibition.projectTitle}
            </h1>
            <p className="font-mono-tech text-[10.5px] sm:text-xs text-slate-400 mt-1">
              {t.exhibition.projectSubtitle}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono-tech text-[10.5px]">
              <span className="px-2 py-0.5 bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8] font-bold">
                {t.exhibition.refCodeLabel}
              </span>
              <span className="px-2 py-0.5 bg-[#f59e0b]/15 border border-[#f59e0b]/40 text-[#fbbf24] font-bold">
                {t.exhibition.sectorLabel}
              </span>
            </div>

            {/* Large Typewriter Credit Block */}
            <div className="mt-4 sm:mt-5 py-2.5 px-3.5 bg-[#0e1520]/90 border border-[#38bdf8]/35">
              <div className="relative min-h-[2.4rem] sm:min-h-[2.9rem] flex items-center justify-center sm:justify-start">
                {/* Invisible full-length reserve text so box width/height stays rock-steady */}
                <span
                  aria-hidden="true"
                  className="invisible text-xl sm:text-3xl font-extrabold tracking-tight select-none"
                >
                  {fullCredit}
                </span>

                <div
                  className={`absolute inset-0 flex items-center justify-center sm:justify-start transition-opacity duration-500 ${
                    fadingCycle ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <span className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                    <span className="bg-gradient-to-r from-[#e0f2fe] via-[#38bdf8] to-[#7dd3fc] bg-clip-text text-transparent">
                      {typedText}
                    </span>
                    <span
                      aria-hidden="true"
                      className="cad-cursor inline-block w-[2.5px] h-[1.05em] bg-[#38bdf8] align-middle mx-1"
                    />
                  </span>
                </div>
              </div>

              <div
                className={`mt-1 font-mono-tech text-[10px] sm:text-[11px] tracking-wider text-[#7dd3fc]/90 transition-all duration-500 ${
                  portraitRevealed && !fadingCycle
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-40 translate-y-0.5'
                }`}
              >
                {t.exhibition.inventorRole}
              </div>
            </div>
          </div>

          {/* Synchronized Portrait Frame (Hidden during typing -> Unmasks when typing completes) */}
          <div className="shrink-0 flex flex-col items-center justify-center">
            <div
              className={`relative w-28 h-34 sm:w-36 sm:h-44 overflow-hidden border transition-all duration-700 bg-[#0b1018] ${
                portraitRevealed && !fadingCycle
                  ? 'border-[#38bdf8]/80 shadow-[0_0_24px_rgba(56,189,248,0.28)]'
                  : 'border-white/15 shadow-none'
              }`}
            >
              {/* Standby CAD silhouette frame visible before portrait reveals */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 flex flex-col items-center justify-center gap-2 transition-opacity duration-500 ${
                  portraitRevealed && !fadingCycle ? 'opacity-0' : 'opacity-100'
                }`}
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px)',
                  backgroundSize: '14px 14px',
                }}
              >
                <div className="w-11 h-11 rounded-full border border-[#38bdf8]/30 bg-[#0f1724] flex items-center justify-center text-[#38bdf8]/45">
                  <User className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[8.5px] tracking-widest text-slate-500">
                  ID // CAD
                </span>
              </div>

              {/* Inventor Portrait (unmasked smoothly at the exact moment credit finishes typing) */}
              <img
                src={PORTRAIT_SRC}
                alt={fullCredit}
                className="relative z-10 w-full h-full object-cover object-top"
                style={{
                  opacity: portraitRevealed && !fadingCycle ? 1 : 0,
                  clipPath:
                    portraitRevealed && !fadingCycle
                      ? 'inset(0% 0% 0% 0%)'
                      : 'inset(0% 0% 100% 0%)',
                  transform:
                    portraitRevealed && !fadingCycle ? 'scale(1)' : 'scale(1.06)',
                  transition:
                    'clip-path 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease, transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              {/* Subtle bottom nameplate inside portrait frame */}
              <div
                className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#05080c]/90 via-[#05080c]/55 to-transparent px-2 py-1.5 text-center transition-opacity duration-500 ${
                  portraitRevealed && !fadingCycle ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="font-mono-tech text-[9px] font-semibold text-[#bae6fd] block truncate">
                  {fullCredit}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Logos + Formal Exhibition Thank-You */}
        <div className="relative z-10 mt-4 sm:mt-5 pt-4 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {/* INAPI Badge */}
            <div className="flex items-center gap-3 bg-[#f8fafc] border border-white/30 px-3 py-2 shadow-sm rounded-sm">
              <img
                src={INAPI_LOGO_SRC}
                alt={t.exhibition.inapiName}
                className="h-9 sm:h-10 w-auto max-w-[110px] object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight">
                  {t.exhibition.inapiName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 truncate">
                  Propriété Industrielle
                </div>
              </div>
            </div>

            {/* Université Batna 1 Badge */}
            <div className="flex items-center gap-3 bg-[#f8fafc] border border-white/30 px-3 py-2 shadow-sm rounded-sm">
              <img
                src={BATNA_LOGO_SRC}
                alt={t.exhibition.batnaName}
                className="h-9 sm:h-10 w-9 sm:w-10 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight truncate">
                  {t.exhibition.batnaName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 truncate">
                  جامعة باتنة 1 — الحاج لخضر
                </div>
              </div>
            </div>

            {/* Chenikhar Expo Badge */}
            <div className="flex items-center gap-3 bg-[#f8fafc] border border-white/30 px-3 py-2 shadow-sm rounded-sm">
              <img
                src={CHENIKHAR_LOGO_SRC}
                alt="Chenikhar Expo"
                className="h-9 sm:h-10 w-9 sm:w-10 object-contain shrink-0 rounded"
              />
              <div className="min-w-0">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight truncate">
                  {t.exhibition.chenikharName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 truncate">
                  FOIRES & SALONS
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-slate-300 text-center sm:text-start">
            {t.exhibition.thankYou}
          </p>
        </div>

        {/* Bottom Actions: EXPLORE FEATURES + START */}
        <div className="relative z-10 mt-4 sm:mt-5 pt-3.5 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono-tech text-[10px] text-slate-400 text-center md:text-start">
            {t.exhibition.hint}
          </p>

          <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExploreFeatures}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0e1726] hover:bg-[#152338] text-[#7dd3fc] hover:text-white border border-[#38bdf8]/55 font-mono-tech text-xs sm:text-[13px] font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Layers className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>{t.exhibition.exploreFeaturesButton}</span>
            </button>

            <button
              type="button"
              onClick={onStart}
              className="flex items-center justify-center gap-2.5 px-7 py-2.5 bg-[#38bdf8] hover:bg-[#7dd3fc] active:scale-[0.99] text-[#05080c] border border-[#bae6fd] shadow-[0_0_22px_rgba(56,189,248,0.45)] font-mono-tech text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>{t.exhibition.startButton}</span>
              {isRtl ? (
                <ArrowLeft className="w-4 h-4 shrink-0" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
