import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { getReadableAccent, useTheme } from '../data/themes';

interface EmotionSliderProps {
  label: string;
  value: number | null;
  color: string;
  onChange: (val: number) => void;
  subtitle?: string;
  unansweredHint?: string;
}

const MARKERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const EmotionSlider: React.FC<EmotionSliderProps> = ({
  label,
  value,
  color,
  onChange,
  subtitle,
  unansweredHint,
}) => {
  const { t } = useI18n();
  const { isLight } = useTheme();
  const readableColor = getReadableAccent(color, isLight);
  const isUnanswered = value === null;
  const displayVal = value ?? 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[12px] text-imme-text2 leading-snug">
          {subtitle ?? t.faceBank.intensityLabel}
        </span>
        <span
          className="text-[26px] font-bold leading-none tabular-nums shrink-0"
          style={{ color: isUnanswered ? 'rgb(var(--imme-muted))' : readableColor }}
        >
          {isUnanswered ? '—' : value}
        </span>
      </div>

      {/* Interactive Slider */}
      <input
        type="range"
        min={0}
        max={9}
        step={1}
        value={displayVal}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} intensity rating from 0 to 9`}
        className="imme-slider"
        style={
          {
            '--slider-accent': color,
            background: isUnanswered
              ? 'rgb(var(--imme-secondary))'
              : `linear-gradient(90deg, ${color} ${(displayVal / 9) * 100}%, rgb(var(--imme-secondary)) ${
                  (displayVal / 9) * 100
                }%)`,
            border: '1px solid rgb(var(--imme-border))',
          } as React.CSSProperties
        }
      />

      {/* All 10 numerical markers (0-9) clickable for precision on mobile */}
      <div className="grid grid-cols-10 gap-0.5 mt-2">
        {MARKERS.map((num) => {
          const active = value === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`h-8 rounded-[8px] text-[12px] font-semibold transition flex items-center justify-center ${
                active
                  ? 'text-[#050D12] shadow-sm'
                  : 'text-imme-text2 hover:bg-imme-secondary'
              }`}
              style={active ? { backgroundColor: color } : undefined}
            >
              {num}
            </button>
          );
        })}
      </div>

      {isUnanswered && (
        <p className="text-[11px] text-imme-muted mt-1.5">
          {unansweredHint ?? t.faceBank.unansweredHint}
        </p>
      )}
    </div>
  );
};
