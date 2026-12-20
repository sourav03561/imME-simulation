import React from 'react';
import { formatDuration } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

export interface DonutSegment {
  label: string;
  value: number; // minutes
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  centerLabel?: string;
  centerValue?: string;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  segments,
  centerLabel = 'Total',
  centerValue,
}) => {
  const { language } = useI18n();
  const total = segments.reduce((acc, s) => acc + s.value, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-[132px] h-[132px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 148 148" className="w-full h-full -rotate-90">
          <circle
            cx="74"
            cy="74"
            r={radius}
            fill="none"
            stroke="rgb(var(--imme-secondary))"
            strokeWidth="18"
          />
          {total > 0 &&
            segments.map((seg) => {
              if (seg.value <= 0) return null;
              const fraction = seg.value / total;
              const dashLength = fraction * circumference;
              const dashOffset = -cumulativeOffset;
              cumulativeOffset += dashLength;
              return (
                <circle
                  key={seg.label}
                  cx="74"
                  cy="74"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="18"
                  strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                />
              );
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
          <span className="text-[10px] uppercase tracking-wider text-imme-text2">
            {centerLabel}
          </span>
          <span className="text-[16px] font-bold text-imme-text mt-0.5 whitespace-nowrap">
            {centerValue ?? formatDuration(total, language)}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="w-full flex-1 min-w-0 space-y-2.5">
        {segments.map((seg) => {
          const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
          return (
            <div key={seg.label} className="flex items-center justify-between gap-2 text-[12px]">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-imme-text font-medium truncate">{seg.label}</span>
              </div>
              <div className="text-right tabular-nums whitespace-nowrap shrink-0">
                <span className="text-imme-text font-semibold">
                  {formatDuration(seg.value, language)}
                </span>
                <span className="text-imme-text2 ml-1 text-[11px]">({pct}%)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
