import { ArrowLeft, ArrowRight, Box, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from '../i18n/translations';

interface FeaturesBenefitsViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBackTo3d: () => void;
}

export function FeaturesBenefitsView({
  language,
  onLanguageChange,
  onBackTo3d,
}: FeaturesBenefitsViewProps) {
  const t = TRANSLATIONS[language];
  const fv = t.featuresView;
  const isRtl = t.dir === 'rtl';

  return (
    <div
      dir={t.dir}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#080b10] text-slate-100 select-text"
    >
      {/* Top Sticky Bar with 3-Language Switcher & 3D Simulator Return */}
      <header className="sticky top-0 z-20 bg-[#0a0e14]/95 backdrop-blur-md border-b border-white/12">
        <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackTo3d}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111722] hover:bg-[#162030] border border-[#38bdf8]/45 hover:border-[#38bdf8] text-[#7dd3fc] hover:text-white font-mono-tech text-[10.5px] sm:text-[11px] font-semibold tracking-wider transition-colors cursor-pointer shrink-0"
            >
              {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
              <Box className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>{fv.backTo3d}</span>
            </button>
            <span
              dir="ltr"
              className="hidden sm:inline font-mono-tech text-[10px] tracking-[0.14em] text-slate-400 truncate"
            >
              {fv.sysTag}
            </span>
          </div>

          {/* 3-Language Switcher (EN / FR / AR) */}
          <div
            className="flex items-center bg-[#0d131c] border border-white/15 p-0.5 gap-0.5 shrink-0"
            role="group"
            aria-label={fv.languageLabel}
          >
            <span className="px-1.5 text-slate-400 flex items-center">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  className={`px-2.5 py-1 font-mono-tech text-[10.5px] sm:text-[11px] tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#38bdf8] text-[#05080c] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {opt.code === 'ar' ? 'عربي' : opt.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8 space-y-7">
        {/* Hero Overview */}
        <section className="bg-[#0d121a] border border-white/12 p-5 sm:p-7">
          <div className="inline-block px-2.5 py-1 bg-[#38bdf8]/12 border border-[#38bdf8]/40 font-mono-tech text-[10px] tracking-[0.14em] text-[#7dd3fc] mb-3">
            {fv.badge}
          </div>
          <h1 className="text-xl sm:text-3xl font-bold text-white leading-tight">
            {fv.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {fv.subtitle}
          </p>

          {/* Key Highlights Grid */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {fv.highlights.map((item) => (
              <div
                key={item.label}
                className="bg-[#090d12] border border-white/10 px-3 py-2.5"
              >
                <div className="font-mono-tech text-base sm:text-lg font-bold text-[#38bdf8]">
                  {item.value}
                </div>
                <div className="font-mono-tech text-[9.5px] tracking-wider text-slate-400 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features & Benefits Section */}
        <section className="space-y-4">
          <div>
            <p className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#38bdf8]">
              {fv.sectionTag}
            </p>
            <h2 className="mt-1 text-lg sm:text-2xl font-bold text-white">
              {fv.sectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fv.features.map((feat) => {
              const accentBorder =
                feat.accent === 'emerald'
                  ? 'border-emerald-500/35'
                  : feat.accent === 'amber'
                    ? 'border-amber-500/40'
                    : 'border-[#38bdf8]/35';
              const accentStat =
                feat.accent === 'emerald'
                  ? 'text-emerald-400'
                  : feat.accent === 'amber'
                    ? 'text-amber-400'
                    : 'text-[#38bdf8]';

              return (
                <article
                  key={feat.number}
                  className={`bg-[#0b1017] border ${accentBorder} p-4 sm:p-5 flex flex-col justify-between gap-3 ${
                    feat.isModeling ? 'md:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
                      <div>
                        <span className="font-mono-tech text-[10px] tracking-wider text-slate-500">
                          {feat.number} // {feat.metric}
                        </span>
                        <h3 className="mt-1 text-base sm:text-lg font-semibold text-white leading-snug">
                          {feat.title}
                        </h3>
                      </div>
                      <div className="text-end shrink-0">
                        <div className={`font-mono-tech text-lg sm:text-xl font-bold ${accentStat}`}>
                          {feat.heroStat}
                        </div>
                        <div className="font-mono-tech text-[9px] tracking-wider text-slate-400 max-w-[140px]">
                          {feat.heroLabel}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>

                  {feat.modelingNote && (
                    <div className="bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-xs text-amber-200 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat.modelingNote}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Inventor & IP Footer */}
        <footer className="bg-[#0b1017] border border-white/12 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] tracking-wider text-slate-400">
              {fv.inventorLabel}
            </div>
            <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
              {fv.inventorValue}
            </div>
          </div>

          <div className="flex items-start sm:items-center gap-2.5 bg-[#090d12] border border-emerald-500/35 px-3.5 py-2.5 max-w-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <div className="font-mono-tech text-[10px] font-semibold tracking-wider text-emerald-400">
                {fv.ipBadge}
              </div>
              <div className="text-xs text-slate-300 mt-0.5">{fv.ipStatus}</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
