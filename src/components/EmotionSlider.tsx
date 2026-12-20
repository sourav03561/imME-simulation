import React from 'react';
import { useI18n } from '../i18n/I18nContext';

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
  const isUnanswered = value === null;
  const displayVal = value ?? 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[12px] text-[#94A8AE] leading-snug">
          {subtitle ?? t.faceBank.intensityLabel}
        </span>
        <span
          className="text-[26px] font-bold leading-none tabular-nums shrink-0"
          style={{ color: isUnanswered ? '#647C85' : color }}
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
              ? '#091B20'
              : `linear-gradient(90deg, ${color} ${(displayVal / 9) * 100}%, #091B20 ${
                  (displayVal / 9) * 100
                }%)`,
            border: '1px solid #254047',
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
                  : 'text-[#94A8AE] hover:bg-[#091B20]'
              }`}
              style={active ? { backgroundColor: color } : undefined}
            >
              {num}
            </button>
          );
        })}
      </div>

      {isUnanswered && (
        <p className="text-[11px] text-[#647C85] mt-1.5">
          {unansweredHint ?? t.faceBank.unansweredHint}
        </p>
      )}
    </div>
  );
};
