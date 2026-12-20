import React from 'react';

interface PercentageSliderProps {
  label: string;
  description?: string;
  value: number;
  accentColor?: string;
  onChange: (val: number) => void;
}

export const PercentageSlider: React.FC<PercentageSliderProps> = ({
  label,
  description,
  value,
  accentColor = 'rgb(var(--imme-accent))',
  onChange,
}) => {
  return (
    <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-[16px] font-semibold text-imme-text">{label}</h3>
          {description && (
            <p className="text-[12px] text-imme-text2 mt-0.5">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className="text-[26px] font-bold leading-none tabular-nums"
            style={{ color: accentColor }}
          >
            {value}%
          </span>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} percentage slider`}
        className="imme-slider"
        style={
          {
            '--slider-accent': accentColor,
            background: `linear-gradient(90deg, ${accentColor} ${value}%, rgb(var(--imme-secondary)) ${value}%)`,
            border: '1px solid rgb(var(--imme-border))',
          } as React.CSSProperties
        }
      />

      <div className="flex items-center justify-between mt-3 gap-1.5 min-w-0">
        <div className="flex items-center gap-1 flex-1 min-w-0">
          {[0, 25, 50, 75, 100].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              className={`h-7 px-2 rounded-[8px] text-[11px] font-medium border transition whitespace-nowrap ${
                value === preset
                  ? 'border-imme-accent bg-imme-accent/15 text-imme-accent'
                  : 'border-imme-border bg-imme-secondary text-imme-text2'
              }`}
            >
              {preset}%
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onChange(Math.max(0, value - 5))}
            aria-label={`Decrease ${label}`}
            className="w-7 h-7 rounded-[8px] bg-imme-secondary border border-imme-border text-imme-text text-[13px] font-semibold flex items-center justify-center"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => onChange(Math.min(100, value + 5))}
            aria-label={`Increase ${label}`}
            className="w-7 h-7 rounded-[8px] bg-imme-secondary border border-imme-border text-imme-text text-[13px] font-semibold flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};
