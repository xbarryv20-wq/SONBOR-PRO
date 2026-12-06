import { MutableRefObject } from 'react';
import { SUB_ASSEMBLIES, SubAssemblyId } from '../data/assemblyData';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface CalloutPinsLayerProps {
  language: Language;
  theme?: 'dark' | 'light';
  selectedId: SubAssemblyId | null;
  hoveredId: SubAssemblyId | null;
  calloutButtonRefs: MutableRefObject<Record<SubAssemblyId, HTMLButtonElement | null>>;
  onSelectPart: (id: SubAssemblyId) => void;
  onHoverPart: (id: SubAssemblyId | null) => void;
}

export function CalloutPinsLayer({
  language,
  theme = 'dark',
  selectedId,
  hoveredId,
  calloutButtonRefs,
  onSelectPart,
  onHoverPart,
}: CalloutPinsLayerProps) {
  const t = TRANSLATIONS[language];
  const isLight = theme === 'light';

  return (
    /* Always LTR coordinate wrapper for 3D->2D projection accuracy */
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
                ? isLight
                  ? 'bg-sky-600 text-white border-sky-700 shadow-md'
                  : 'bg-[#0ea5e9] text-[#05080c] border-[#bae6fd] shadow-[0_0_12px_rgba(56,189,248,0.65)]'
                : isHovered
                  ? isLight
                    ? 'bg-sky-50 text-sky-700 border-sky-500 shadow-sm'
                    : 'bg-[#0b1118]/95 text-[#38bdf8] border-[#38bdf8]'
                  : isLight
                    ? 'bg-white/95 text-slate-800 border-slate-300 shadow-sm hover:border-sky-500 hover:text-sky-700'
                    : 'bg-[#0a0e14]/90 text-slate-200 border-white/25 hover:border-[#38bdf8] hover:text-[#38bdf8]'
            }`}
            title={partText.name}
          >
            <span className="font-bold">{spec.calloutNumber}</span>
            <span
              className={`hidden md:inline text-[9px] uppercase ${
                isSelected
                  ? isLight
                    ? 'text-white font-semibold'
                    : 'text-[#05080c] font-semibold'
                  : isLight
                    ? 'text-slate-600 group-hover:text-sky-700'
                    : 'text-slate-400 group-hover:text-[#7dd3fc]'
              }`}
            >
              {partText.shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
