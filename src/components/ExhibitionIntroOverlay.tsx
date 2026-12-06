import { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, Globe, Layers, Play, User, Sun, Moon } from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface ExhibitionIntroOverlayProps {
  language: Language;
  theme: 'dark' | 'light';
  onLanguageChange: (lang: Language) => void;
  onToggleTheme: () => void;
  onStart: () => void;
  onExploreFeatures: () => void;
}

const PORTRAIT_SRC = '/assets/aistudio/gemini_google_com_20261206-003944_image_a17a29ad.png';
const INAPI_LOGO_SRC = '/assets/aistudio/image_91e33bb4.png';
const BATNA_LOGO_SRC = '/assets/aistudio/image_ea808ac6.png';
const CHENIKHAR_LOGO_SRC = '/assets/aistudio/image_f3020a45.png';

export function ExhibitionIntroOverlay({
  language,
  theme,
  onLanguageChange,
  onToggleTheme,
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

  const isLight = theme === 'light';

  return (
    <div
      dir={t.dir}
      className={`fixed inset-0 z-30 flex items-center justify-center hud-safe-pad ${
        isLight ? 'bg-slate-900/25 backdrop-blur-[2px]' : 'bg-[#06090e]/74'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exhibition-title"
    >
      <div
        className={`cad-card-breathe relative w-full max-w-3xl max-h-[92dvh] flex flex-col overflow-hidden border ${
          isLight
            ? 'bg-white/98 text-slate-900 border-sky-500/50 shadow-[0_24px_60px_rgba(15,23,42,0.14)]'
            : 'bg-[#0a0e14]/96 text-white border-[#38bdf8]/40 shadow-[0_10px_32px_rgba(0,0,0,0.55)]'
        }`}
      >
        {/* Continuous vertical CAD scanline sweep */}
        <div
          aria-hidden="true"
          className={`cad-scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent to-transparent ${
            isLight ? 'via-sky-500/8' : 'via-[#38bdf8]/12'
          }`}
        />

        {/* Corner CAD registration brackets */}
        <span
          className={`pointer-events-none absolute top-0 left-0 z-20 w-3 h-3 border-t-2 border-l-2 ${
            isLight ? 'border-sky-600' : 'border-[#38bdf8]'
          }`}
        />
        <span
          className={`pointer-events-none absolute top-0 right-0 z-20 w-3 h-3 border-t-2 border-r-2 ${
            isLight ? 'border-sky-600' : 'border-[#38bdf8]'
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-0 left-0 z-20 w-3 h-3 border-b-2 border-l-2 ${
            isLight ? 'border-sky-600' : 'border-[#38bdf8]'
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-0 right-0 z-20 w-3 h-3 border-b-2 border-r-2 ${
            isLight ? 'border-sky-600' : 'border-[#38bdf8]'
          }`}
        />

        <div className="relative z-10 overflow-y-auto p-4 sm:p-6 lg:p-7">
        {/* Top Bar: Exhibition Tag + Theme & Language Switcher */}
        <div
          className={`relative z-10 flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <span
            className={`font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] ${
              isLight ? 'text-sky-700' : 'text-[#38bdf8]'
            }`}
          >
            {t.exhibition.badge}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className={`px-2.5 py-1 border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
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
              className={`flex items-center border p-0.5 gap-0.5 ${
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
          </div>
        </div>

        {/* Hero Row: Invention Title + Typewriter Inventor Credit + Synchronized Portrait */}
        <div className="relative z-10 mt-4 sm:mt-5 flex flex-col sm:flex-row items-center sm:items-stretch justify-between gap-4 sm:gap-6">
          <div className="flex-1 flex flex-col justify-center text-center sm:text-start min-w-0">
            <h1
              id="exhibition-title"
              className={`text-base sm:text-xl font-bold leading-snug ${
                isLight ? 'text-slate-900' : 'text-slate-100'
              }`}
            >
              {t.exhibition.projectTitle}
            </h1>
            <p
              className={`font-mono-tech text-[10.5px] sm:text-xs mt-1 ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {t.exhibition.projectSubtitle}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono-tech text-[10.5px]">
              <span
                className={`px-2 py-0.5 border font-bold ${
                  isLight
                    ? 'bg-sky-50 border-sky-300 text-sky-800'
                    : 'bg-[#38bdf8]/15 border-[#38bdf8]/40 text-[#38bdf8]'
                }`}
              >
                {t.exhibition.refCodeLabel}
              </span>
              <span
                className={`px-2 py-0.5 border font-bold ${
                  isLight
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-[#f59e0b]/15 border-[#f59e0b]/40 text-[#fbbf24]'
                }`}
              >
                {t.exhibition.sectorLabel}
              </span>
            </div>

            {/* Large Typewriter Credit Block */}
            <div
              className={`mt-4 sm:mt-5 py-2.5 px-3.5 border ${
                isLight
                  ? 'bg-sky-50/75 border-sky-200'
                  : 'bg-[#0e1520]/90 border-[#38bdf8]/35'
              }`}
            >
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
                  <span className="text-xl sm:text-3xl font-extrabold tracking-tight">
                    <span
                      className={`bg-clip-text text-transparent ${
                        isLight
                          ? 'bg-gradient-to-r from-slate-900 via-sky-700 to-sky-600'
                          : 'bg-gradient-to-r from-[#e0f2fe] via-[#38bdf8] to-[#7dd3fc]'
                      }`}
                    >
                      {typedText}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`cad-cursor inline-block w-[2.5px] h-[1.05em] align-middle mx-1 ${
                        isLight ? 'bg-sky-600' : 'bg-[#38bdf8]'
                      }`}
                    />
                  </span>
                </div>
              </div>

              <div
                className={`mt-1 font-mono-tech text-[10px] sm:text-[11px] tracking-wider transition-all duration-500 ${
                  isLight ? 'text-sky-700' : 'text-[#7dd3fc]/90'
                } ${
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
              className={`relative w-28 h-34 sm:w-36 sm:h-44 overflow-hidden border transition-all duration-700 ${
                isLight ? 'bg-slate-100' : 'bg-[#0b1018]'
              } ${
                portraitRevealed && !fadingCycle
                  ? isLight
                    ? 'border-sky-600 shadow-[0_8px_24px_rgba(2,132,199,0.22)]'
                    : 'border-[#38bdf8]/80 shadow-[0_0_24px_rgba(56,189,248,0.28)]'
                  : isLight
                    ? 'border-slate-300 shadow-none'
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
                  backgroundImage: isLight
                    ? 'linear-gradient(to right, rgba(2,132,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.08) 1px, transparent 1px)'
                    : 'linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px)',
                  backgroundSize: '14px 14px',
                }}
              >
                <div
                  className={`w-11 h-11 rounded-full border flex items-center justify-center ${
                    isLight
                      ? 'border-sky-300 bg-white text-sky-600/70'
                      : 'border-[#38bdf8]/30 bg-[#0f1724] text-[#38bdf8]/45'
                  }`}
                >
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
                className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/90 via-slate-900/55 to-transparent px-2 py-1.5 text-center transition-opacity duration-500 ${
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
        <div
          className={`static overflow-visible mt-4 sm:mt-5 pt-4 border-t ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <div className="static flex flex-col sm:grid sm:grid-cols-3 gap-3 mb-4 overflow-visible">
            {/* INAPI Badge */}
            <div
              className={`static overflow-visible flex items-center gap-3 px-3 py-2.5 rounded-sm border ${
                isLight
                  ? 'bg-slate-50 border-slate-200 shadow-xs'
                  : 'bg-[#f8fafc] border-white/30 shadow-sm'
              }`}
            >
              <img
                src={INAPI_LOGO_SRC}
                alt={t.exhibition.inapiName}
                className="h-9 sm:h-10 w-auto max-w-[104px] object-contain shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight break-words">
                  {t.exhibition.inapiName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 break-words">
                  Propriété Industrielle
                </div>
              </div>
            </div>

            {/* Université Batna 1 Badge */}
            <div
              className={`static overflow-visible flex items-center gap-3 px-3 py-2.5 rounded-sm border ${
                isLight
                  ? 'bg-slate-50 border-slate-200 shadow-xs'
                  : 'bg-[#f8fafc] border-white/30 shadow-sm'
              }`}
            >
              <img
                src={BATNA_LOGO_SRC}
                alt={t.exhibition.batnaName}
                className="h-9 sm:h-10 w-9 sm:w-10 object-contain shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight break-words">
                  {t.exhibition.batnaName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 break-words">
                  جامعة باتنة 1 — الحاج لخضر
                </div>
              </div>
            </div>

            {/* Chenikhar Expo Badge */}
            <div
              className={`static overflow-visible flex items-center gap-3 px-3 py-2.5 rounded-sm border ${
                isLight
                  ? 'bg-slate-50 border-slate-200 shadow-xs'
                  : 'bg-[#f8fafc] border-white/30 shadow-sm'
              }`}
            >
              <div className="shrink-0 p-1 bg-white rounded border border-slate-200/80 flex items-center justify-center">
                <img
                  src={CHENIKHAR_LOGO_SRC}
                  alt="Chenikhar Expo"
                  className="h-8 w-8 sm:h-9 sm:w-9 object-contain block"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] sm:text-xs font-bold text-slate-900 leading-tight break-words">
                  {t.exhibition.chenikharName}
                </div>
                <div className="text-[9px] text-slate-600 leading-tight mt-0.5 break-words">
                  FOIRES & SALONS
                </div>
              </div>
            </div>
          </div>

          <p
            className={`static text-xs sm:text-[13px] leading-relaxed text-center sm:text-start ${
              isLight ? 'text-slate-700' : 'text-slate-300'
            }`}
          >
            {t.exhibition.thankYou}
          </p>
        </div>

        {/* Bottom Actions: EXPLORE FEATURES + START */}
        <div
          className={`static mt-4 sm:mt-5 pt-3.5 border-t flex flex-col md:flex-row items-center justify-between gap-3 ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <p
            className={`font-mono-tech text-[10px] text-center md:text-start ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            {t.exhibition.hint}
          </p>

          <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExploreFeatures}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 border font-mono-tech text-xs sm:text-[13px] font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isLight
                  ? 'bg-sky-50 hover:bg-sky-100 text-sky-800 border-sky-300 hover:border-sky-500'
                  : 'bg-[#0e1726] hover:bg-[#152338] text-[#7dd3fc] hover:text-white border-[#38bdf8]/55'
              }`}
            >
              <Layers className={`w-4 h-4 shrink-0 ${isLight ? 'text-sky-600' : 'text-[#38bdf8]'}`} />
              <span>{t.exhibition.exploreFeaturesButton}</span>
            </button>

            <button
              type="button"
              onClick={onStart}
              className={`flex items-center justify-center gap-2.5 px-7 py-2.5 active:scale-[0.99] border font-mono-tech text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isLight
                  ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-700 shadow-[0_8px_20px_rgba(2,132,199,0.28)]'
                  : 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#05080c] border-[#bae6fd] shadow-[0_0_22px_rgba(56,189,248,0.45)]'
              }`}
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
    </div>
  );
}
