import React from 'react';
import { useI18n } from '../i18n/I18nContext';

interface GenderSliderProps {
  value: number;
  onChange: (val: number) => void;
}

export const GenderSlider: React.FC<GenderSliderProps> = ({ value, onChange }) => {
  const { t } = useI18n();
  return (
    <div className="space-y-3">
      <h3 className="text-[18px] font-bold text-[#F5F8FA] leading-snug">
        {t.gender.strengthQuestion}
      </h3>

      <div className="text-[28px] font-bold text-[#F5F8FA] leading-none tabular-nums">
        {value}%
      </div>

      <div className="pt-1">
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={t.gender.strengthQuestion}
          className="imme-slider"
          style={
            {
              '--slider-accent': '#00E5A0',
              background: `linear-gradient(90deg, #F5F8FA ${value}%, #254047 ${value}%)`,
            } as React.CSSProperties
          }
        />
        <div className="flex justify-between items-center text-[11px] text-[#94A8AE] mt-2">
          <span>{t.gender.notAtAll}</span>
          <span>{t.gender.completely}</span>
        </div>
      </div>
    </div>
  );
};
