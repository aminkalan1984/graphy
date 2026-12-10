import React from 'react';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import { GUIDED_TOUR_STOPS } from '../utils/urlState';

interface GuidedTourOverlayProps {
  stepIndex: number | null;
  onChangeStep: (nextIndex: number) => void;
  onJumpToFeature: (sectionId: string, articleId?: string) => void;
  onClose: () => void;
}

export const GuidedTourOverlay: React.FC<GuidedTourOverlayProps> = ({
  stepIndex,
  onChangeStep,
  onJumpToFeature,
  onClose,
}) => {
  if (stepIndex === null || stepIndex < 0 || stepIndex >= GUIDED_TOUR_STOPS.length) {
    return null;
  }

  const current = GUIDED_TOUR_STOPS[stepIndex];
  const total = GUIDED_TOUR_STOPS.length;

  return (
    <aside
      dir="rtl"
      role="dialog"
      aria-label="تور راهنمای ۱۰ شاخص کلیدی بازار ایران (پاییز ۱۴۰۵)"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-md border border-cyan-300/45 bg-[#050924]/95 p-4 text-white shadow-2xl backdrop-blur-xl sm:right-6 sm:left-auto"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
        <div className="flex items-center gap-2 text-xs text-cyan-300">
          <Compass className="h-4 w-4" />
          <span>تور راهنمای تعاملی</span>
          <span className="font-mono text-white/75 tabular-nums">
            {stepIndex + 1} / {total}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="خروج از تور راهنما"
          className="cursor-pointer border border-white/20 p-1 text-white/70 hover:border-white hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mt-2.5 h-1 w-full overflow-hidden bg-white/15">
        <div
          style={{ width: `${((stepIndex + 1) / total) * 100}%` }}
          className="h-full bg-cyan-300 transition-all duration-300"
        />
      </div>

      <div className="mt-3">
        <div className="text-[11px] font-medium text-cyan-200">{current.badge}</div>
        <h3 className="mt-1 text-sm font-semibold text-white">{current.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-white/80">{current.summary}</p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => onChangeStep(stepIndex - 1)}
            className="flex cursor-pointer items-center gap-1 border border-white/25 px-2.5 py-1 text-xs text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>قبلی</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIndex + 1 >= total) {
                onClose();
              } else {
                onChangeStep(stepIndex + 1);
              }
            }}
            className="flex cursor-pointer items-center gap-1 bg-white px-3 py-1 text-xs font-medium text-[#051daa] transition hover:bg-white/90"
          >
            <span>{stepIndex + 1 >= total ? 'پایان تور' : 'بعدی'}</span>
            {stepIndex + 1 < total && <ArrowLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onJumpToFeature(current.sectionId, current.articleId)}
          className="cursor-pointer text-xs text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:text-white"
        >
          مشاهده در بخش ←
        </button>
      </div>
    </aside>
  );
};
