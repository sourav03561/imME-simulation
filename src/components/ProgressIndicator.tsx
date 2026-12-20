import React from 'react';

interface ProgressIndicatorProps {
  percentage: number;
  label?: string;
  sublabel?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  percentage,
  label = 'Completion',
  sublabel,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  return (
    <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] font-medium text-imme-text">{label}</span>
        <span className="text-[13px] font-semibold text-imme-accent">{clamped}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-imme-bg overflow-hidden border border-imme-border/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-imme-accent2 to-imme-accent transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <p className="text-[12px] text-imme-text2 mt-2">{sublabel}</p>}
    </div>
  );
};
