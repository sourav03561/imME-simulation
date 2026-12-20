import React from 'react';

interface MirrorComparisonBarProps {
  leftValue: number;
  rightValue: number;
  max?: number;
  leftColor?: string;
  rightColor?: string;
  heightClass?: string;
  trackBgClass?: string;
}

/**
 * Center-outward side-by-side bar comparing i (left) vs m (right) on a 0–max scale.
 */
export const MirrorComparisonBar: React.FC<MirrorComparisonBarProps> = ({
  leftValue,
  rightValue,
  max = 9,
  leftColor = '#80B9E9',
  rightColor = 'rgb(var(--imme-accent))',
  heightClass = 'h-3',
  trackBgClass = 'bg-imme-card',
}) => {
  const leftPct = Math.max(0, Math.min(100, (leftValue / max) * 100));
  const rightPct = Math.max(0, Math.min(100, (rightValue / max) * 100));

  return (
    <div
      className={`w-full flex items-center ${heightClass} rounded-full ${trackBgClass} border border-imme-border overflow-hidden`}
    >
      <div className="w-1/2 h-full flex justify-end">
        <div
          className="h-full transition-all duration-150 rounded-l-full"
          style={{ width: `${leftPct}%`, backgroundColor: leftColor }}
        />
      </div>
      <div className="w-[2px] h-full bg-imme-border shrink-0" />
      <div className="w-1/2 h-full flex justify-start">
        <div
          className="h-full transition-all duration-150 rounded-r-full"
          style={{ width: `${rightPct}%`, backgroundColor: rightColor }}
        />
      </div>
    </div>
  );
};
